import { Router, Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import pool from '../config/database';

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

// Student Login
router.post('/student/login', async (req: Request, res: Response) => {
    try {
        const { studentId, password } = req.body;

        if (!studentId || !password) {
            return res.status(400).json({ error: 'Student ID and password are required' });
        }

        // Find user by reference_id (student ID)
        const [users]: any = await pool.execute(
            'SELECT * FROM users WHERE reference_id = ? AND role = ?',
            [studentId.toUpperCase(), 'student']
        );

        if (users.length === 0) {
            return res.status(401).json({ error: 'Student ID not found. Please contact administration.' });
        }

        const user = users[0];

        // Check if account is active
        if (!user.is_active) {
            return res.status(401).json({ error: 'Account is deactivated. Please contact administration.' });
        }

        // Verify password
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

        // Update last login
        await pool.execute('UPDATE users SET last_login = NOW() WHERE id = ?', [user.id]);

        // Set session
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

        res.json({
            success: true,
            user: req.session.user
        });

    } catch (error) {
        console.error('Student login error:', error);
        res.status(500).json({ error: 'Server error. Please try again.' });
    }
});

// Admin Login
router.post('/admin/login', async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ error: 'Email and password are required' });
        }

        const [users]: any = await pool.execute(
            'SELECT * FROM users WHERE email = ? AND role = ?',
            [email.toLowerCase(), 'admin']
        );

        if (users.length === 0) {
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

        // Update last login
        await pool.execute('UPDATE users SET last_login = NOW() WHERE id = ?', [user.id]);

        req.session.user = {
            id: user.id,
            email: user.email,
            role: user.role
        };

        res.json({ success: true });

    } catch (error) {
        console.error('Admin login error:', error);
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

// Check session / Get current user
router.get('/session', (req: Request, res: Response) => {
    if (req.session.user) {
        res.json({ user: req.session.user });
    } else {
        res.status(401).json({ error: 'Not authenticated' });
    }
});

// Admin setup (first time only)
router.post('/admin/setup', async (req: Request, res: Response) => {
    try {
        const { email, password, name } = req.body;

        // Check if admin already exists
        const [existingAdmins]: any = await pool.execute(
            'SELECT * FROM users WHERE role = ?',
            ['admin']
        );

        if (existingAdmins.length > 0) {
            return res.status(400).json({ error: 'Admin account already exists' });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create admin user
        await pool.execute(
            'INSERT INTO users (email, password, role, reference_id, is_active) VALUES (?, ?, ?, ?, ?)',
            [email.toLowerCase(), hashedPassword, 'admin', 'ADMIN001', true]
        );

        res.json({ success: true, message: 'Admin account created successfully' });

    } catch (error) {
        console.error('Admin setup error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Change password
router.post('/change-password', async (req: Request, res: Response) => {
    try {
        if (!req.session.user) {
            return res.status(401).json({ error: 'Not authenticated' });
        }

        const { currentPassword, newPassword } = req.body;

        // Get current user
        const [users]: any = await pool.execute(
            'SELECT * FROM users WHERE id = ?',
            [req.session.user.id]
        );

        if (users.length === 0) {
            return res.status(404).json({ error: 'User not found' });
        }

        const user = users[0];

        // Verify current password
        const validPassword = await bcrypt.compare(currentPassword, user.password);
        if (!validPassword) {
            return res.status(401).json({ error: 'Current password is incorrect' });
        }

        // Hash new password
        const hashedPassword = await bcrypt.hash(newPassword, 10);

        // Update password
        await pool.execute(
            'UPDATE users SET password = ? WHERE id = ?',
            [hashedPassword, user.id]
        );

        res.json({ success: true, message: 'Password changed successfully' });

    } catch (error) {
        console.error('Change password error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

export default router;

