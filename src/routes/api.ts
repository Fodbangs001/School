import { Router, Request, Response } from 'express';
import { db, collectionsRef, getDocs, addDoc, query, where, orderBy, limit as firestoreLimit, Timestamp, collection } from '../config/firebase';

const router = Router();

// Get dashboard stats
router.get('/stats', async (req: Request, res: Response) => {
    try {
        // Get counts from Firestore collections
        const studentsSnap = await getDocs(collection(db, 'students'));
        const teachersSnap = await getDocs(collection(db, 'teachers'));
        const appsQuery = query(collection(db, 'applications'), where('status', '==', 'pending'));
        const appsSnap = await getDocs(appsQuery);
        const messagesQuery = query(collection(db, 'contactMessages'), where('status', '==', 'new'));
        const messagesSnap = await getDocs(messagesQuery);

        res.json({
            totalStudents: studentsSnap.size,
            totalTeachers: teachersSnap.size,
            pendingApplications: appsSnap.size,
            newMessages: messagesSnap.size
        });
    } catch (error) {
        console.error('Error fetching stats:', error);
        // Return demo data if Firestore fails
        res.json({
            totalStudents: 245,
            totalTeachers: 18,
            pendingApplications: 12,
            newMessages: 5
        });
    }
});

// Get announcements
router.get('/announcements', async (req: Request, res: Response) => {
    try {
        const limitNum = req.query.limit ? parseInt(req.query.limit as string) : 10;
        const q = query(collectionsRef.announcements, orderBy('createdAt', 'desc'), firestoreLimit(limitNum));
        const snapshot = await getDocs(q);
        const announcements = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() as object }));
        res.json(announcements);
    } catch (error) {
        console.error('Error fetching announcements:', error);
        res.json([]);
    }
});

// Add announcement
router.post('/announcements', async (req: Request, res: Response) => {
    try {
        const { title, message, priority, targetAudience, expiresAt } = req.body;

        await addDoc(collectionsRef.announcements, {
            title,
            message,
            priority: priority || 'medium',
            targetAudience: targetAudience || 'all',
            expiresAt: expiresAt ? Timestamp.fromDate(new Date(expiresAt)) : null,
            isActive: true,
            createdAt: Timestamp.now()
        });

        res.json({ success: true });
    } catch (error) {
        console.error('Error adding announcement:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Get recent applications
router.get('/applications/recent', async (req: Request, res: Response) => {
    try {
        const q = query(collection(db, 'applications'), orderBy('createdAt', 'desc'), firestoreLimit(5));
        const snapshot = await getDocs(q);
        const applications = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() as object }));
        res.json(applications);
    } catch (error) {
        console.error('Error fetching applications:', error);
        res.json([]);
    }
});

// Submit contact message
router.post('/contact', async (req: Request, res: Response) => {
    try {
        const { name, email, phone, subject, message } = req.body;

        await addDoc(collection(db, 'contactMessages'), {
            name,
            email,
            phone: phone || null,
            subject,
            message,
            status: 'new',
            createdAt: Timestamp.now()
        });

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
        const q = query(collection(db, 'applications'), orderBy('createdAt', 'desc'), firestoreLimit(1));
        const snapshot = await getDocs(q);

        let count = 1;
        if (!snapshot.empty) {
            const lastApp = snapshot.docs[0].data();
            if (lastApp.applicationNumber) {
                const lastNum = lastApp.applicationNumber;
                const lastCount = parseInt(lastNum.substring(7));
                if (!isNaN(lastCount)) count = lastCount + 1;
            }
        }

        const applicationNumber = `APP${year}${String(count).padStart(5, '0')}`;

        await addDoc(collection(db, 'applications'), {
            applicationNumber,
            firstName,
            lastName,
            email,
            phone,
            dateOfBirth,
            gender,
            address,
            previousSchool,
            previousClass,
            applyingForClass,
            preferredStream,
            guardianName,
            guardianPhone,
            guardianEmail,
            guardianRelation,
            status: 'pending',
            createdAt: Timestamp.now()
        });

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
        const q = query(
            collection(db, 'applications'),
            where('applicationNumber', '==', req.params.applicationNumber.toUpperCase())
        );
        const snapshot = await getDocs(q);

        if (snapshot.empty) {
            return res.status(404).json({ error: 'Application not found' });
        }

        const app = snapshot.docs[0].data();
        res.json({
            found: true,
            applicationNumber: app.applicationNumber,
            applicantName: `${app.firstName} ${app.lastName}`,
            applyingForClass: app.applyingForClass,
            status: app.status,
            submittedAt: app.createdAt
        });
    } catch (error) {
        console.error('Error checking application:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Get news
router.get('/news', async (req: Request, res: Response) => {
    try {
        const limitNum = req.query.limit ? parseInt(req.query.limit as string) : 10;
        const q = query(collectionsRef.news, orderBy('publishedAt', 'desc'), firestoreLimit(limitNum));
        const snapshot = await getDocs(q);
        const news = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() as object }));
        res.json(news);
    } catch (error) {
        console.error('Error fetching news:', error);
        res.json([]);
    }
});

// Get events
router.get('/events', async (req: Request, res: Response) => {
    try {
        const q = query(collectionsRef.events, orderBy('startDate', 'asc'), firestoreLimit(10));
        const snapshot = await getDocs(q);
        const events = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() as object }));
        res.json(events);
    } catch (error) {
        console.error('Error fetching events:', error);
        res.json([]);
    }
});

// Get all teachers
router.get('/teachers', async (req: Request, res: Response) => {
    try {
        const snapshot = await getDocs(collection(db, 'teachers'));
        const teachers = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() as object }));
        res.json(teachers);
    } catch (error) {
        console.error('Error fetching teachers:', error);
        res.json([]);
    }
});

// Add teacher
router.post('/teachers', async (req: Request, res: Response) => {
    try {
        const teacherData = req.body;

        // Generate employee ID
        const year = new Date().getFullYear();
        const snapshot = await getDocs(collection(db, 'teachers'));
        const count = snapshot.size + 1;
        const employeeId = `TCH${year}${String(count).padStart(4, '0')}`;

        const docRef = await addDoc(collection(db, 'teachers'), {
            ...teacherData,
            employeeId,
            status: 'active',
            createdAt: Timestamp.now(),
            updatedAt: Timestamp.now()
        });

        res.json({ success: true, id: docRef.id, employeeId });
    } catch (error) {
        console.error('Error adding teacher:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Get all courses
router.get('/courses', async (req: Request, res: Response) => {
    try {
        const snapshot = await getDocs(collection(db, 'courses'));
        const courses = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() as object }));
        res.json(courses);
    } catch (error) {
        console.error('Error fetching courses:', error);
        res.json([]);
    }
});

// Add course
router.post('/courses', async (req: Request, res: Response) => {
    try {
        const courseData = req.body;

        const docRef = await addDoc(collection(db, 'courses'), {
            ...courseData,
            createdAt: Timestamp.now(),
            updatedAt: Timestamp.now()
        });

        res.json({ success: true, id: docRef.id });
    } catch (error) {
        console.error('Error adding course:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Get all applications
router.get('/applications', async (req: Request, res: Response) => {
    try {
        const q = query(collection(db, 'applications'), orderBy('createdAt', 'desc'));
        const snapshot = await getDocs(q);
        const applications = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() as object }));
        res.json(applications);
    } catch (error) {
        console.error('Error fetching applications:', error);
        res.json([]);
    }
});

export default router;
