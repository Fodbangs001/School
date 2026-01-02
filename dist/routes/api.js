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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const database_1 = __importDefault(require("../config/database"));
const router = (0, express_1.Router)();
// Get dashboard stats
router.get('/stats', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const [studentsCount] = yield database_1.default.execute('SELECT COUNT(*) as count FROM students');
        const [teachersCount] = yield database_1.default.execute('SELECT COUNT(*) as count FROM teachers');
        const [pendingApps] = yield database_1.default.execute("SELECT COUNT(*) as count FROM admission_applications WHERE status = 'pending'");
        const [newMessages] = yield database_1.default.execute("SELECT COUNT(*) as count FROM contact_messages WHERE status = 'new'");
        res.json({
            totalStudents: studentsCount[0].count,
            totalTeachers: teachersCount[0].count,
            pendingApplications: pendingApps[0].count,
            newMessages: newMessages[0].count
        });
    }
    catch (error) {
        console.error('Error fetching stats:', error);
        res.status(500).json({ error: 'Server error' });
    }
}));
// Get announcements
router.get('/announcements', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const limit = req.query.limit ? parseInt(req.query.limit) : 10;
        const [announcements] = yield database_1.default.execute(`SELECT * FROM announcements 
             WHERE is_active = TRUE 
             AND (expires_at IS NULL OR expires_at > NOW())
             ORDER BY created_at DESC LIMIT ?`, [limit]);
        res.json(announcements);
    }
    catch (error) {
        console.error('Error fetching announcements:', error);
        res.status(500).json({ error: 'Server error' });
    }
}));
// Add announcement
router.post('/announcements', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { title, message, priority, targetAudience, expiresAt } = req.body;
        yield database_1.default.execute(`INSERT INTO announcements (title, message, priority, target_audience, expires_at, is_active)
             VALUES (?, ?, ?, ?, ?, TRUE)`, [title, message, priority || 'medium', targetAudience || 'all', expiresAt || null]);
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
        const [applications] = yield database_1.default.execute(`SELECT * FROM admission_applications 
             ORDER BY created_at DESC LIMIT 5`);
        res.json(applications);
    }
    catch (error) {
        console.error('Error fetching applications:', error);
        res.status(500).json({ error: 'Server error' });
    }
}));
// Submit contact message
router.post('/contact', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { name, email, phone, subject, message } = req.body;
        yield database_1.default.execute(`INSERT INTO contact_messages (name, email, phone, subject, message, status)
             VALUES (?, ?, ?, ?, ?, 'new')`, [name, email, phone || null, subject, message]);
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
        const [lastApp] = yield database_1.default.execute('SELECT application_number FROM admission_applications WHERE application_number LIKE ? ORDER BY id DESC LIMIT 1', [`APP${year}%`]);
        let count = 1;
        if (lastApp.length > 0) {
            const lastNum = lastApp[0].application_number;
            const lastCount = parseInt(lastNum.substring(7));
            count = lastCount + 1;
        }
        const applicationNumber = `APP${year}${String(count).padStart(5, '0')}`;
        yield database_1.default.execute(`INSERT INTO admission_applications (
                application_number, first_name, last_name, email, phone,
                date_of_birth, gender, address, previous_school, previous_class,
                applying_for_class, preferred_stream, guardian_name, guardian_phone,
                guardian_email, guardian_relation, status
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending')`, [
            applicationNumber, firstName, lastName, email, phone,
            dateOfBirth, gender, address, previousSchool, previousClass,
            applyingForClass, preferredStream, guardianName, guardianPhone,
            guardianEmail, guardianRelation
        ]);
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
        const [applications] = yield database_1.default.execute('SELECT * FROM admission_applications WHERE application_number = ?', [req.params.applicationNumber.toUpperCase()]);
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
    }
    catch (error) {
        console.error('Error checking application:', error);
        res.status(500).json({ error: 'Server error' });
    }
}));
// Get news
router.get('/news', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const limit = req.query.limit ? parseInt(req.query.limit) : 10;
        const [news] = yield database_1.default.execute(`SELECT * FROM news 
             WHERE is_published = TRUE 
             ORDER BY published_at DESC LIMIT ?`, [limit]);
        res.json(news);
    }
    catch (error) {
        console.error('Error fetching news:', error);
        res.status(500).json({ error: 'Server error' });
    }
}));
// Get events
router.get('/events', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const [events] = yield database_1.default.execute(`SELECT * FROM events 
             WHERE start_date >= CURDATE()
             ORDER BY start_date ASC LIMIT 10`);
        res.json(events);
    }
    catch (error) {
        console.error('Error fetching events:', error);
        res.status(500).json({ error: 'Server error' });
    }
}));
exports.default = router;
