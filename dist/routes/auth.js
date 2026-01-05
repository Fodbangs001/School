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
const firebase_1 = require("../config/firebase");
const router = (0, express_1.Router)();
// Student Login (Firestore only)
router.post('/student/login', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { studentId, password } = req.body;
        if (!studentId || !password) {
            return res.status(400).json({ error: 'Student ID and password are required' });
        }
        const studentRef = (0, firebase_1.query)(firebase_1.collectionsRef.users, (0, firebase_1.where)('referenceId', '==', studentId.toUpperCase()), (0, firebase_1.where)('role', '==', 'student'));
        const snap = yield (0, firebase_1.getDocs)(studentRef);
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
        const userDoc = snap.docs[0].data();
        // Verify password (supports plain or bcrypt hash)
        let valid = false;
        if (userDoc.passwordHash) {
            valid = yield bcryptjs_1.default.compare(password, userDoc.passwordHash);
        }
        else if (userDoc.password) {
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
    }
    catch (error) {
        console.error('Student login error (Firestore):', error);
        res.status(500).json({ error: 'Server error. Please try again.' });
    }
}));
// Admin Login - One-click access (simple session-based)
router.post('/admin/login', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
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
    }
    catch (error) {
        console.error('Admin login error:', error);
        res.status(500).json({ error: 'Unable to access dashboard. Please refresh and try again.' });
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
exports.default = router;
