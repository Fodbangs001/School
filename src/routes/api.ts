import { Router, Request, Response } from 'express';
import pool from '../config/database';

const router = Router();

// Get dashboard stats
router.get('/stats', async (req: Request, res: Response) => {
    try {
        const [studentsCount]: any = await pool.execute('SELECT COUNT(*) as count FROM students');
        const [teachersCount]: any = await pool.execute('SELECT COUNT(*) as count FROM teachers');
        const [pendingApps]: any = await pool.execute(
            "SELECT COUNT(*) as count FROM admission_applications WHERE status = 'pending'"
        );
        const [newMessages]: any = await pool.execute(
            "SELECT COUNT(*) as count FROM contact_messages WHERE status = 'new'"
        );

        res.json({
            totalStudents: studentsCount[0].count,
            totalTeachers: teachersCount[0].count,
            pendingApplications: pendingApps[0].count,
            newMessages: newMessages[0].count
        });
    } catch (error) {
        console.error('Error fetching stats:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Get announcements
router.get('/announcements', async (req: Request, res: Response) => {
    try {
        const limit = req.query.limit ? parseInt(req.query.limit as string) : 10;
        const [announcements]: any = await pool.execute(
            `SELECT * FROM announcements 
             WHERE is_active = TRUE 
             AND (expires_at IS NULL OR expires_at > NOW())
             ORDER BY created_at DESC LIMIT ?`,
            [limit]
        );
        res.json(announcements);
    } catch (error) {
        console.error('Error fetching announcements:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Add announcement
router.post('/announcements', async (req: Request, res: Response) => {
    try {
        const { title, message, priority, targetAudience, expiresAt } = req.body;

        await pool.execute(
            `INSERT INTO announcements (title, message, priority, target_audience, expires_at, is_active)
             VALUES (?, ?, ?, ?, ?, TRUE)`,
            [title, message, priority || 'medium', targetAudience || 'all', expiresAt || null]
        );

        res.json({ success: true });
    } catch (error) {
        console.error('Error adding announcement:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Get recent applications
router.get('/applications/recent', async (req: Request, res: Response) => {
    try {
        const [applications]: any = await pool.execute(
            `SELECT * FROM admission_applications 
             ORDER BY created_at DESC LIMIT 5`
        );
        res.json(applications);
    } catch (error) {
        console.error('Error fetching applications:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Submit contact message
router.post('/contact', async (req: Request, res: Response) => {
    try {
        const { name, email, phone, subject, message } = req.body;

        await pool.execute(
            `INSERT INTO contact_messages (name, email, phone, subject, message, status)
             VALUES (?, ?, ?, ?, ?, 'new')`,
            [name, email, phone || null, subject, message]
        );

        res.json({ success: true, message: 'Message sent successfully!' });
    } catch (error) {
        console.error('Error submitting contact:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Submit admission application
router.post('/admission', async (req: Request, res: Response) => {
    try {
        const {
            firstName, lastName, email, phone, dateOfBirth, gender,
            address, previousSchool, previousClass, applyingForClass,
            preferredStream, guardianName, guardianPhone, guardianEmail,
            guardianRelation
        } = req.body;

        // Generate application number
        const year = new Date().getFullYear();
        const [lastApp]: any = await pool.execute(
            'SELECT application_number FROM admission_applications WHERE application_number LIKE ? ORDER BY id DESC LIMIT 1',
            [`APP${year}%`]
        );

        let count = 1;
        if (lastApp.length > 0) {
            const lastNum = lastApp[0].application_number;
            const lastCount = parseInt(lastNum.substring(7));
            count = lastCount + 1;
        }

        const applicationNumber = `APP${year}${String(count).padStart(5, '0')}`;

        await pool.execute(
            `INSERT INTO admission_applications (
                application_number, first_name, last_name, email, phone,
                date_of_birth, gender, address, previous_school, previous_class,
                applying_for_class, preferred_stream, guardian_name, guardian_phone,
                guardian_email, guardian_relation, status
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending')`,
            [
                applicationNumber, firstName, lastName, email, phone,
                dateOfBirth, gender, address, previousSchool, previousClass,
                applyingForClass, preferredStream, guardianName, guardianPhone,
                guardianEmail, guardianRelation
            ]
        );

        res.json({
            success: true,
            applicationNumber,
            message: `Application submitted successfully! Your application number is ${applicationNumber}`
        });
    } catch (error) {
        console.error('Error submitting application:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Check application status
router.get('/admission/:applicationNumber', async (req: Request, res: Response) => {
    try {
        const [applications]: any = await pool.execute(
            'SELECT * FROM admission_applications WHERE application_number = ?',
            [req.params.applicationNumber.toUpperCase()]
        );

        if (applications.length === 0) {
            return res.status(404).json({ error: 'Application not found' });
        }

        const app = applications[0];
        res.json({
            found: true,
            applicationNumber: app.application_number,
            applicantName: `${app.first_name} ${app.last_name}`,
            applyingForClass: app.applying_for_class,
            status: app.status,
            submittedAt: app.created_at
        });
    } catch (error) {
        console.error('Error checking application:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Get news
router.get('/news', async (req: Request, res: Response) => {
    try {
        const limit = req.query.limit ? parseInt(req.query.limit as string) : 10;
        const [news]: any = await pool.execute(
            `SELECT * FROM news 
             WHERE is_published = TRUE 
             ORDER BY published_at DESC LIMIT ?`,
            [limit]
        );
        res.json(news);
    } catch (error) {
        console.error('Error fetching news:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Get events
router.get('/events', async (req: Request, res: Response) => {
    try {
        const [events]: any = await pool.execute(
            `SELECT * FROM events 
             WHERE start_date >= CURDATE()
             ORDER BY start_date ASC LIMIT 10`
        );
        res.json(events);
    } catch (error) {
        console.error('Error fetching events:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

export default router;

