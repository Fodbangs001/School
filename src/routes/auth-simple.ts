import { Router, Request, Response } from 'express';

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

// Student Login - No database needed
router.post('/student/login', async (req: Request, res: Response) => {
    try {
        const { studentId, password } = req.body;

        if (!studentId || !password) {
            return res.status(400).json({ error: 'Student ID and password are required' });
        }

        // Simple demo authentication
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

            return res.json({
                success: true,
                user: req.session.user
            });
        }

        return res.status(401).json({ error: 'Invalid credentials' });

    } catch (error) {
        console.error('Student login error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Admin Login - No database needed
router.post('/admin/login', async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ error: 'Email and password are required' });
        }

        // Simple admin authentication
        if (email.toLowerCase() === 'admin@kissymunicipal.edu.sl' && password === 'Admin@123') {
            console.log('✅ Admin login successful (databases removed)');

            req.session.user = {
                id: 1,
                email: email.toLowerCase(),
                role: 'admin'
            };

            return res.json({ success: true, message: 'Logged in successfully' });
        }

        return res.status(401).json({ error: 'Invalid email or password' });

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

// Check session
router.get('/session', (req: Request, res: Response) => {
    if (req.session.user) {
        res.json({ user: req.session.user });
    } else {
        res.status(401).json({ error: 'Not authenticated' });
    }
});

export default router;

