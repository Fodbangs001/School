import { Router, Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import pool from '../config/database';
import { getAuth, signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { app } from '../config/firebase';

const router = Router();
const auth = getAuth(app);

// Extend session type
declare module 'express-session' {
    interface SessionData {
        user: {
            id: number;
            email: string;
            role: string;
            referenceId?: string;
            firstName?: string;
            lastName?: string;
            class?: string;
            stream?: string;
            firebaseUid?: string;
        };
    }
}

// Admin Login - Hybrid Firebase + MySQL
router.post('/admin/login', async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ error: 'Email and password are required' });
        }

        console.log('🔐 Admin login attempt:', email);

        // STRATEGY 1: Try Firebase Authentication (works from anywhere!)
        try {
            console.log('🔥 Attempting Firebase authentication...');
            const userCredential = await signInWithEmailAndPassword(auth, email, password);
            const firebaseUser = userCredential.user;

            console.log('✅ Firebase authentication successful!');

            req.session.user = {
                id: 1,
                email: firebaseUser.email || email,
                role: 'admin',
                firebaseUid: firebaseUser.uid
            };

            // Try to sync with MySQL (optional)
            try {
                const [users]: any = await pool.execute(
                    'SELECT * FROM users WHERE email = ? AND role = ?',
                    [email.toLowerCase(), 'admin']
                );

                if (users.length > 0) {
                    req.session.user.id = users[0].id;
                    await pool.execute('UPDATE users SET last_login = NOW() WHERE id = ?', [users[0].id]);
                    console.log('📊 Synced with MySQL database');
                }
            } catch (dbError) {
                console.log('⚠️  MySQL unavailable (using Firebase only)');
            }

            return res.json({
                success: true,
                message: 'Logged in successfully',
                authMethod: 'firebase'
            });

        } catch (firebaseError: any) {
            console.log('⚠️  Firebase auth failed, trying MySQL...');

            // STRATEGY 2: Fallback to MySQL authentication
            try {
                const [users]: any = await pool.execute(
                    'SELECT * FROM users WHERE email = ? AND role = ?',
                    [email.toLowerCase(), 'admin']
                );

                if (users.length === 0) {
                    // No user found - try bypass for demo
                    if (email.toLowerCase() === 'admin@kissymunicipal.edu.sl' && password === 'Admin@123') {
                        console.log('✅ Demo mode login');
                        req.session.user = {
                            id: 1,
                            email: email.toLowerCase(),
                            role: 'admin'
                        };
                        return res.json({ success: true, message: 'Logged in (demo mode)', authMethod: 'demo' });
                    }
                    return res.status(401).json({ error: 'Admin account not found' });
                }

                const user = users[0];

                if (!user.is_active) {
                    return res.status(401).json({ error: 'Account is deactivated' });
                }

                const validPassword = await bcrypt.compare(password, user.password);
                if (!validPassword) {
                    return res.status(401).json({ error: 'Invalid password' });
                }

                await pool.execute('UPDATE users SET last_login = NOW() WHERE id = ?', [user.id]);

                req.session.user = {
                    id: user.id,
                    email: user.email,
                    role: user.role
                };

                console.log('✅ MySQL authentication successful!');
                return res.json({
                    success: true,
                    message: 'Logged in successfully',
                    authMethod: 'mysql'
                });

            } catch (mysqlError) {
                console.error('❌ MySQL authentication failed:', mysqlError);

                // STRATEGY 3: Demo mode fallback
                if (email.toLowerCase() === 'admin@kissymunicipal.edu.sl' && password === 'Admin@123') {
                    console.log('✅ Demo mode (databases unavailable)');
                    req.session.user = {
                        id: 1,
                        email: email.toLowerCase(),
                        role: 'admin'
                    };
                    return res.json({ success: true, message: 'Logged in (demo mode)', authMethod: 'demo' });
                }

                throw mysqlError;
            }
        }

    } catch (error: any) {
        console.error('❌ Admin login error:', error);
        res.status(500).json({
            error: 'Unable to authenticate',
            details: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
});

// Student Login - MySQL Primary
router.post('/student/login', async (req: Request, res: Response) => {
    try {
        const { studentId, password } = req.body;

        if (!studentId || !password) {
            return res.status(400).json({ error: 'Student ID and password are required' });
        }

        // Try MySQL database
        try {
            const [users]: any = await pool.execute(
                'SELECT * FROM users WHERE reference_id = ? AND role = ?',
                [studentId.toUpperCase(), 'student']
            );

            if (users.length === 0) {
                // Demo fallback
                if (password === 'student123') {
                    req.session.user = {
                        id: 1,
                        email: `${studentId}@kissymunicipal.edu.sl`,
                        role: 'student',
                        referenceId: studentId.toUpperCase(),
                        firstName: 'Demo',
                        lastName: 'Student',
                        class: '10',
                        stream: 'science'
                    };
                    return res.json({ success: true, user: req.session.user });
                }
                return res.status(401).json({ error: 'Student ID not found' });
            }

            const user = users[0];

            if (!user.is_active) {
                return res.status(401).json({ error: 'Account is deactivated' });
            }

            const validPassword = await bcrypt.compare(password, user.password);
            if (!validPassword) {
                return res.status(401).json({ error: 'Invalid password' });
            }

            // Get student details
            const [students]: any = await pool.execute(
                'SELECT * FROM students WHERE student_id = ?',
                [studentId.toUpperCase()]
            );

            const student = students[0] || {};

            await pool.execute('UPDATE users SET last_login = NOW() WHERE id = ?', [user.id]);

            req.session.user = {
                id: user.id,
                email: user.email,
                role: user.role,
                referenceId: studentId.toUpperCase(),
                firstName: student.first_name,
                lastName: student.last_name,
                class: student.class,
                stream: student.stream
            };

            res.json({ success: true, user: req.session.user });

        } catch (error) {
            console.error('MySQL error, using demo mode:', error);
            // Demo fallback
            if (password === 'student123') {
                req.session.user = {
                    id: 1,
                    email: `${studentId}@kissymunicipal.edu.sl`,
                    role: 'student',
                    referenceId: studentId.toUpperCase(),
                    firstName: 'Demo',
                    lastName: 'Student',
                    class: '10',
                    stream: 'science'
                };
                return res.json({ success: true, user: req.session.user });
            }
            throw error;
        }

    } catch (error) {
        console.error('Student login error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Logout
router.post('/logout', (req: Request, res: Response) => {
    req.session.destroy((err) => {
        if (err) {
            return res.status(500).json({ error: 'Logout failed' });
        }
        res.clearCookie('connect.sid');
        res.json({ success: true });
    });
});

// Check session
router.get('/session', (req: Request, res: Response) => {
    if (req.session.user) {
        res.json({ user: req.session.user });
    } else {
        res.status(401).json({ error: 'Not authenticated' });
    }
});

export default router;

