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
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const database_1 = __importDefault(require("../config/database"));
const router = (0, express_1.Router)();
// Student Login
router.post('/student/login', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { studentId, password } = req.body;
        if (!studentId || !password) {
            return res.status(400).json({ error: 'Student ID and password are required' });
        }
        // Find user by reference_id (student ID)
        const [users] = yield database_1.default.execute('SELECT * FROM users WHERE reference_id = ? AND role = ?', [studentId.toUpperCase(), 'student']);
        if (users.length === 0) {
            return res.status(401).json({ error: 'Student ID not found. Please contact administration.' });
        }
        const user = users[0];
        // Check if account is active
        if (!user.is_active) {
            return res.status(401).json({ error: 'Account is deactivated. Please contact administration.' });
        }
        // Verify password
        const validPassword = yield bcryptjs_1.default.compare(password, user.password);
        if (!validPassword) {
            return res.status(401).json({ error: 'Invalid password' });
        }
        // Get student details
        const [students] = yield database_1.default.execute('SELECT * FROM students WHERE student_id = ?', [studentId.toUpperCase()]);
        const student = students[0] || {};
        // Update last login
        yield database_1.default.execute('UPDATE users SET last_login = NOW() WHERE id = ?', [user.id]);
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
    }
    catch (error) {
        console.error('Student login error:', error);
        res.status(500).json({ error: 'Server error. Please try again.' });
    }
}));
// Admin Login
router.post('/admin/login', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ error: 'Email and password are required' });
        }
        const [users] = yield database_1.default.execute('SELECT * FROM users WHERE email = ? AND role = ?', [email.toLowerCase(), 'admin']);
        if (users.length === 0) {
            return res.status(401).json({ error: 'Admin account not found' });
        }
        const user = users[0];
        if (!user.is_active) {
            return res.status(401).json({ error: 'Account is deactivated' });
        }
        const validPassword = yield bcryptjs_1.default.compare(password, user.password);
        if (!validPassword) {
            return res.status(401).json({ error: 'Invalid password' });
        }
        // Update last login
        yield database_1.default.execute('UPDATE users SET last_login = NOW() WHERE id = ?', [user.id]);
        req.session.user = {
            id: user.id,
            email: user.email,
            role: user.role
        };
        res.json({ success: true });
    }
    catch (error) {
        console.error('Admin login error:', error);
        res.status(500).json({ error: 'Server error' });
    }
}));
// Logout
router.post('/logout', (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            return res.status(500).json({ error: 'Logout failed' });
        }
        res.clearCookie('connect.sid');
        res.json({ success: true });
    });
});
// Check session / Get current user
router.get('/session', (req, res) => {
    if (req.session.user) {
        res.json({ user: req.session.user });
    }
    else {
        res.status(401).json({ error: 'Not authenticated' });
    }
});
// Admin setup (first time only)
router.post('/admin/setup', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { email, password, name } = req.body;
        // Check if admin already exists
        const [existingAdmins] = yield database_1.default.execute('SELECT * FROM users WHERE role = ?', ['admin']);
        if (existingAdmins.length > 0) {
            return res.status(400).json({ error: 'Admin account already exists' });
        }
        // Hash password
        const hashedPassword = yield bcryptjs_1.default.hash(password, 10);
        // Create admin user
        yield database_1.default.execute('INSERT INTO users (email, password, role, reference_id, is_active) VALUES (?, ?, ?, ?, ?)', [email.toLowerCase(), hashedPassword, 'admin', 'ADMIN001', true]);
        res.json({ success: true, message: 'Admin account created successfully' });
    }
    catch (error) {
        console.error('Admin setup error:', error);
        res.status(500).json({ error: 'Server error' });
    }
}));
// Change password
router.post('/change-password', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        if (!req.session.user) {
            return res.status(401).json({ error: 'Not authenticated' });
        }
        const { currentPassword, newPassword } = req.body;
        // Get current user
        const [users] = yield database_1.default.execute('SELECT * FROM users WHERE id = ?', [req.session.user.id]);
        if (users.length === 0) {
            return res.status(404).json({ error: 'User not found' });
        }
        const user = users[0];
        // Verify current password
        const validPassword = yield bcryptjs_1.default.compare(currentPassword, user.password);
        if (!validPassword) {
            return res.status(401).json({ error: 'Current password is incorrect' });
        }
        // Hash new password
        const hashedPassword = yield bcryptjs_1.default.hash(newPassword, 10);
        // Update password
        yield database_1.default.execute('UPDATE users SET password = ? WHERE id = ?', [hashedPassword, user.id]);
        res.json({ success: true, message: 'Password changed successfully' });
    }
    catch (error) {
        console.error('Change password error:', error);
        res.status(500).json({ error: 'Server error' });
    }
}));
exports.default = router;
