"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const firebase_1 = require("../config/firebase");
const router = (0, express_1.Router)();
// Get dashboard stats
router.get('/stats', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        // Get counts from Firestore collections
        const studentsSnap = yield (0, firebase_1.getDocs)((0, firebase_1.collection)(firebase_1.db, 'students'));
        const teachersSnap = yield (0, firebase_1.getDocs)((0, firebase_1.collection)(firebase_1.db, 'teachers'));
        const appsQuery = (0, firebase_1.query)((0, firebase_1.collection)(firebase_1.db, 'applications'), (0, firebase_1.where)('status', '==', 'pending'));
        const appsSnap = yield (0, firebase_1.getDocs)(appsQuery);
        const messagesQuery = (0, firebase_1.query)((0, firebase_1.collection)(firebase_1.db, 'contactMessages'), (0, firebase_1.where)('status', '==', 'new'));
        const messagesSnap = yield (0, firebase_1.getDocs)(messagesQuery);
        res.json({
            totalStudents: studentsSnap.size,
            totalTeachers: teachersSnap.size,
            pendingApplications: appsSnap.size,
            newMessages: messagesSnap.size
        });
    }
    catch (error) {
        console.error('Error fetching stats:', error);
        // Return demo data if Firestore fails
        res.json({
            totalStudents: 245,
            totalTeachers: 18,
            pendingApplications: 12,
            newMessages: 5
        });
    }
}));
// Get announcements
router.get('/announcements', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const limitNum = req.query.limit ? parseInt(req.query.limit) : 10;
        const q = (0, firebase_1.query)(firebase_1.collectionsRef.announcements, (0, firebase_1.orderBy)('createdAt', 'desc'), (0, firebase_1.limit)(limitNum));
        const snapshot = yield (0, firebase_1.getDocs)(q);
        const announcements = snapshot.docs.map(doc => (Object.assign({ id: doc.id }, doc.data())));
        res.json(announcements);
    }
    catch (error) {
        console.error('Error fetching announcements:', error);
        res.json([]);
    }
}));
// Add announcement
router.post('/announcements', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { title, message, priority, targetAudience, expiresAt } = req.body;
        yield (0, firebase_1.addDoc)(firebase_1.collectionsRef.announcements, {
            title,
            message,
            priority: priority || 'medium',
            targetAudience: targetAudience || 'all',
            expiresAt: expiresAt ? firebase_1.Timestamp.fromDate(new Date(expiresAt)) : null,
            isActive: true,
            createdAt: firebase_1.Timestamp.now()
        });
        res.json({ success: true });
    }
    catch (error) {
        console.error('Error adding announcement:', error);
        res.status(500).json({ error: 'Server error' });
    }
}));
// Get recent applications
router.get('/applications/recent', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const q = (0, firebase_1.query)((0, firebase_1.collection)(firebase_1.db, 'applications'), (0, firebase_1.orderBy)('createdAt', 'desc'), (0, firebase_1.limit)(5));
        const snapshot = yield (0, firebase_1.getDocs)(q);
        const applications = snapshot.docs.map(doc => (Object.assign({ id: doc.id }, doc.data())));
        res.json(applications);
    }
    catch (error) {
        console.error('Error fetching applications:', error);
        res.json([]);
    }
}));
// Submit contact message
router.post('/contact', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { name, email, phone, subject, message } = req.body;
        yield (0, firebase_1.addDoc)((0, firebase_1.collection)(firebase_1.db, 'contactMessages'), {
            name,
            email,
            phone: phone || null,
            subject,
            message,
            status: 'new',
            createdAt: firebase_1.Timestamp.now()
        });
        res.json({ success: true, message: 'Message sent successfully!' });
    }
    catch (error) {
        console.error('Error submitting contact:', error);
        res.status(500).json({ error: 'Server error' });
    }
}));
// Submit admission application
router.post('/admission', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { firstName, lastName, email, phone, dateOfBirth, gender, address, previousSchool, previousClass, applyingForClass, preferredStream, guardianName, guardianPhone, guardianEmail, guardianRelation } = req.body;
        // Generate application number
        const year = new Date().getFullYear();
        const q = (0, firebase_1.query)((0, firebase_1.collection)(firebase_1.db, 'applications'), (0, firebase_1.orderBy)('createdAt', 'desc'), (0, firebase_1.limit)(1));
        const snapshot = yield (0, firebase_1.getDocs)(q);
        let count = 1;
        if (!snapshot.empty) {
            const lastApp = snapshot.docs[0].data();
            if (lastApp.applicationNumber) {
                const lastNum = lastApp.applicationNumber;
                const lastCount = parseInt(lastNum.substring(7));
                if (!isNaN(lastCount))
                    count = lastCount + 1;
            }
        }
        const applicationNumber = `APP${year}${String(count).padStart(5, '0')}`;
        yield (0, firebase_1.addDoc)((0, firebase_1.collection)(firebase_1.db, 'applications'), {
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
            createdAt: firebase_1.Timestamp.now()
        });
        res.json({
            success: true,
            applicationNumber,
            message: `Application submitted successfully! Your application number is ${applicationNumber}`
        });
    }
    catch (error) {
        console.error('Error submitting application:', error);
        res.status(500).json({ error: 'Server error' });
    }
}));
// Check application status
router.get('/admission/:applicationNumber', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const q = (0, firebase_1.query)((0, firebase_1.collection)(firebase_1.db, 'applications'), (0, firebase_1.where)('applicationNumber', '==', req.params.applicationNumber.toUpperCase()));
        const snapshot = yield (0, firebase_1.getDocs)(q);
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
    }
    catch (error) {
        console.error('Error checking application:', error);
        res.status(500).json({ error: 'Server error' });
    }
}));
// Get news
router.get('/news', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const limitNum = req.query.limit ? parseInt(req.query.limit) : 10;
        const q = (0, firebase_1.query)(firebase_1.collectionsRef.news, (0, firebase_1.orderBy)('publishedAt', 'desc'), (0, firebase_1.limit)(limitNum));
        const snapshot = yield (0, firebase_1.getDocs)(q);
        const news = snapshot.docs.map(doc => (Object.assign({ id: doc.id }, doc.data())));
        res.json(news);
    }
    catch (error) {
        console.error('Error fetching news:', error);
        res.json([]);
    }
}));
// Get events
router.get('/events', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const q = (0, firebase_1.query)(firebase_1.collectionsRef.events, (0, firebase_1.orderBy)('startDate', 'asc'), (0, firebase_1.limit)(10));
        const snapshot = yield (0, firebase_1.getDocs)(q);
        const events = snapshot.docs.map(doc => (Object.assign({ id: doc.id }, doc.data())));
        res.json(events);
    }
    catch (error) {
        console.error('Error fetching events:', error);
        res.json([]);
    }
}));
// Get all teachers
router.get('/teachers', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const snapshot = yield (0, firebase_1.getDocs)((0, firebase_1.collection)(firebase_1.db, 'teachers'));
        const teachers = snapshot.docs.map(doc => (Object.assign({ id: doc.id }, doc.data())));
        res.json(teachers);
    }
    catch (error) {
        console.error('Error fetching teachers:', error);
        res.json([]);
    }
}));
// Add teacher
router.post('/teachers', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const teacherData = req.body;
        // Generate employee ID
        const year = new Date().getFullYear();
        const snapshot = yield (0, firebase_1.getDocs)((0, firebase_1.collection)(firebase_1.db, 'teachers'));
        const count = snapshot.size + 1;
        const employeeId = `TCH${year}${String(count).padStart(4, '0')}`;
        const docRef = yield (0, firebase_1.addDoc)((0, firebase_1.collection)(firebase_1.db, 'teachers'), Object.assign(Object.assign({}, teacherData), { employeeId, status: 'active', createdAt: firebase_1.Timestamp.now(), updatedAt: firebase_1.Timestamp.now() }));
        res.json({ success: true, id: docRef.id, employeeId });
    }
    catch (error) {
        console.error('Error adding teacher:', error);
        res.status(500).json({ error: 'Server error' });
    }
}));
// Get all courses
router.get('/courses', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const snapshot = yield (0, firebase_1.getDocs)((0, firebase_1.collection)(firebase_1.db, 'courses'));
        const courses = snapshot.docs.map(doc => (Object.assign({ id: doc.id }, doc.data())));
        res.json(courses);
    }
    catch (error) {
        console.error('Error fetching courses:', error);
        res.json([]);
    }
}));
// Add course
router.post('/courses', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const courseData = req.body;
        const docRef = yield (0, firebase_1.addDoc)((0, firebase_1.collection)(firebase_1.db, 'courses'), Object.assign(Object.assign({}, courseData), { createdAt: firebase_1.Timestamp.now(), updatedAt: firebase_1.Timestamp.now() }));
        res.json({ success: true, id: docRef.id });
    }
    catch (error) {
        console.error('Error adding course:', error);
        res.status(500).json({ error: 'Server error' });
    }
}));
// Get all applications
router.get('/applications', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const q = (0, firebase_1.query)((0, firebase_1.collection)(firebase_1.db, 'applications'), (0, firebase_1.orderBy)('createdAt', 'desc'));
        const snapshot = yield (0, firebase_1.getDocs)(q);
        const applications = snapshot.docs.map(doc => (Object.assign({ id: doc.id }, doc.data())));
        res.json(applications);
    }
    catch (error) {
        console.error('Error fetching applications:', error);
        res.json([]);
    }
}));
exports.default = router;
