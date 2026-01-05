"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const path_1 = __importDefault(require("path"));
const express_session_1 = __importDefault(require("express-session"));
const cors_1 = __importDefault(require("cors"));
const auth_1 = __importDefault(require("./routes/auth"));
const students_1 = __importDefault(require("./routes/students"));
const api_1 = __importDefault(require("./routes/api"));
const app = (0, express_1.default)();
const PORT = process.env.PORT || 3000;
// Middleware
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
// Session configuration
app.use((0, express_session_1.default)({
    secret: 'kissy-municipal-school-secret-key-2025',
    resave: false,
    saveUninitialized: false,
    cookie: {
        secure: false, // Set to true in production with HTTPS
        maxAge: 24 * 60 * 60 * 1000, // 24 hours
        httpOnly: true
    }
}));
// Serve static files from the public directory
app.use(express_1.default.static(path_1.default.join(__dirname, '../public')));
// API Routes
app.use('/api/auth', auth_1.default);
app.use('/api/students', students_1.default);
app.use('/api', api_1.default);
// HTML Page Routes
app.get('/', (req, res) => {
    res.sendFile(path_1.default.join(__dirname, '../public/index.html'));
});
app.get('/about', (req, res) => {
    res.sendFile(path_1.default.join(__dirname, '../public/about.html'));
});
app.get('/academics', (req, res) => {
    res.sendFile(path_1.default.join(__dirname, '../public/academics.html'));
});
app.get('/admissions', (req, res) => {
    res.sendFile(path_1.default.join(__dirname, '../public/admissions.html'));
});
app.get('/contact', (req, res) => {
    res.sendFile(path_1.default.join(__dirname, '../public/contact.html'));
});
app.get('/news', (req, res) => {
    res.sendFile(path_1.default.join(__dirname, '../public/news.html'));
});
app.get('/gallery', (req, res) => {
    res.sendFile(path_1.default.join(__dirname, '../public/gallery.html'));
});
app.get('/student-portal', (req, res) => {
    res.sendFile(path_1.default.join(__dirname, '../public/student-portal.html'));
});
app.get('/student-dashboard', (req, res) => {
    res.sendFile(path_1.default.join(__dirname, '../public/student-dashboard.html'));
});
// Admin Routes
app.get('/admin', (req, res) => {
    res.redirect('/admin/login');
});
app.get('/admin/login', (req, res) => {
    res.sendFile(path_1.default.join(__dirname, '../public/admin/login.html'));
});
app.get('/admin/dashboard', (req, res) => {
    res.sendFile(path_1.default.join(__dirname, '../public/admin/dashboard.html'));
});
app.get('/admin/students', (req, res) => {
    res.sendFile(path_1.default.join(__dirname, '../public/admin/students.html'));
});
app.get('/admin/setup', (req, res) => {
    res.sendFile(path_1.default.join(__dirname, '../public/admin/setup.html'));
});
app.get('/admin/teachers', (req, res) => {
    res.sendFile(path_1.default.join(__dirname, '../public/admin/teachers.html'));
});
app.get('/admin/courses', (req, res) => {
    res.sendFile(path_1.default.join(__dirname, '../public/admin/courses.html'));
});
app.get('/admin/applications', (req, res) => {
    res.sendFile(path_1.default.join(__dirname, '../public/admin/applications.html'));
});
// Start server
app.listen(PORT, () => {
    console.log('');
    console.log('🏫 ========================================');
    console.log('   Kissy Municipal Senior Secondary School');
    console.log('   School Portal Server');
    console.log('🏫 ========================================');
    console.log('');
    console.log(`✨ Server running at http://localhost:${PORT}`);
    console.log('');
    console.log('📚 Available Routes:');
    console.log(`   - Home: http://localhost:${PORT}/`);
    console.log(`   - Student Portal: http://localhost:${PORT}/student-portal`);
    console.log(`   - Admin Login: http://localhost:${PORT}/admin/login`);
    console.log(`   - Admin Setup: http://localhost:${PORT}/admin/setup`);
    console.log('');
    console.log('✅ Firebase Firestore connected');
});
