import { Router, Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import { collectionsRef, getDocs, query, where } from '../config/firebase';

const router = Router();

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
        };
    }
}

// Student Login (Firestore only)
router.post('/student/login', async (req: Request, res: Response) => {
    try {
        const { studentId, password } = req.body;

        if (!studentId || !password) {
            return res.status(400).json({ error: 'Student ID and password are required' });
        }

        const studentRef = query(
            collectionsRef.users,
            where('referenceId', '==', studentId.toUpperCase()),
            where('role', '==', 'student')
        );
        const snap = await getDocs(studentRef);

        if (snap.empty) {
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
                return res.json({ success: true, user: req.session.user, authMethod: 'demo' });
            }
            return res.status(401).json({ error: 'Student ID not found. Please contact administration.' });
        }

        const userDoc = snap.docs[0].data() as any;

        // Verify password (supports plain or bcrypt hash)
        let valid = false;
        if (userDoc.passwordHash) {
            valid = await bcrypt.compare(password, userDoc.passwordHash);
        } else if (userDoc.password) {
            valid = password === userDoc.password;
        }

        if (!valid) {
            return res.status(401).json({ error: 'Invalid password' });
        }

        req.session.user = {
            id: 1,
            email: userDoc.email || `${studentId}@kissymunicipal.edu.sl`,
            role: 'student',
            referenceId: studentId.toUpperCase(),
            firstName: userDoc.firstName,
            lastName: userDoc.lastName,
            class: userDoc.class,
            stream: userDoc.stream
        };

        res.json({ success: true, user: req.session.user, authMethod: 'firestore' });

    } catch (error) {
        console.error('Student login error (Firestore):', error);
        res.status(500).json({ error: 'Server error. Please try again.' });
    }
});

// Admin Login - One-click access (simple session-based)
router.post('/admin/login', async (req: Request, res: Response) => {
    try {
        // Simple one-click admin access - no credentials needed
        req.session.user = {
            id: 1,
            email: 'admin@kissyschool.edu.sl',
            role: 'admin'
        };

        // Save session before responding
        req.session.save((err) => {
            if (err) {
                console.error('Session save error:', err);
                return res.status(500).json({ error: 'Unable to create session' });
            }
            return res.json({ success: true, message: 'Logged in successfully', authMethod: 'session' });
        });
    } catch (error) {
        console.error('Admin login error:', error);
        res.status(500).json({ error: 'Unable to access dashboard. Please refresh and try again.' });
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

// Check session / Get current user
router.get('/session', (req: Request, res: Response) => {
    if (req.session.user) {
        res.json({ user: req.session.user });
    } else {
        res.status(401).json({ error: 'Not authenticated' });
    }
});

export default router;
