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
// Get all students
router.get('/', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const [students] = yield database_1.default.execute(`SELECT s.*, 
                    CASE WHEN u.id IS NOT NULL THEN TRUE ELSE FALSE END as has_login
             FROM students s
             LEFT JOIN users u ON u.reference_id = s.student_id AND u.role = 'student'
             ORDER BY s.created_at DESC`);
        res.json(students);
    }
    catch (error) {
        console.error('Error fetching students:', error);
        res.status(500).json({ error: 'Server error' });
    }
}));
// Get single student
router.get('/:id', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const [students] = yield database_1.default.execute('SELECT * FROM students WHERE id = ?', [req.params.id]);
        if (students.length === 0) {
            return res.status(404).json({ error: 'Student not found' });
        }
        res.json(students[0]);
    }
    catch (error) {
        console.error('Error fetching student:', error);
        res.status(500).json({ error: 'Server error' });
    }
}));
// Get student by student_id
router.get('/by-student-id/:studentId', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const [students] = yield database_1.default.execute('SELECT * FROM students WHERE student_id = ?', [req.params.studentId.toUpperCase()]);
        if (students.length === 0) {
            return res.status(404).json({ error: 'Student not found' });
        }
        res.json(students[0]);
    }
    catch (error) {
        console.error('Error fetching student:', error);
        res.status(500).json({ error: 'Server error' });
    }
}));
// Add new student
router.post('/', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { firstName, lastName, email, phone, dateOfBirth, gender, address, class: studentClass, stream, guardianName, guardianPhone, guardianEmail } = req.body;
        // Generate student ID
        const year = new Date().getFullYear();
        const [lastStudent] = yield database_1.default.execute('SELECT student_id FROM students WHERE student_id LIKE ? ORDER BY id DESC LIMIT 1', [`STU${year}%`]);
        let count = 1;
        if (lastStudent.length > 0) {
            const lastId = lastStudent[0].student_id;
            const lastCount = parseInt(lastId.substring(7));
            count = lastCount + 1;
        }
        const studentId = `STU${year}${String(count).padStart(4, '0')}`;
        yield database_1.default.execute(`INSERT INTO students (
                student_id, first_name, last_name, email, phone, date_of_birth,
                gender, address, class, stream, guardian_name, guardian_phone,
                guardian_email, enrollment_date, status
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, CURDATE(), 'active')`, [
            studentId, firstName, lastName, email, phone, dateOfBirth,
            gender, address, studentClass, stream, guardianName,
            guardianPhone, guardianEmail
        ]);
        res.json({ success: true, studentId });
    }
    catch (error) {
        console.error('Error adding student:', error);
        res.status(500).json({ error: 'Server error' });
    }
}));
// Update student
router.put('/:id', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { firstName, lastName, email, phone, dateOfBirth, gender, address, class: studentClass, stream, guardianName, guardianPhone, guardianEmail, status } = req.body;
        yield database_1.default.execute(`UPDATE students SET
                first_name = ?, last_name = ?, email = ?, phone = ?,
                date_of_birth = ?, gender = ?, address = ?, class = ?,
                stream = ?, guardian_name = ?, guardian_phone = ?,
                guardian_email = ?, status = ?
             WHERE id = ?`, [
            firstName, lastName, email, phone, dateOfBirth, gender,
            address, studentClass, stream, guardianName, guardianPhone,
            guardianEmail, status, req.params.id
        ]);
        res.json({ success: true });
    }
    catch (error) {
        console.error('Error updating student:', error);
        res.status(500).json({ error: 'Server error' });
    }
}));
// Delete student
router.delete('/:id', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        // Get student_id first
        const [students] = yield database_1.default.execute('SELECT student_id FROM students WHERE id = ?', [req.params.id]);
        if (students.length > 0) {
            // Delete associated user account
            yield database_1.default.execute('DELETE FROM users WHERE reference_id = ?', [students[0].student_id]);
        }
        // Delete student
        yield database_1.default.execute('DELETE FROM students WHERE id = ?', [req.params.id]);
        res.json({ success: true });
    }
    catch (error) {
        console.error('Error deleting student:', error);
        res.status(500).json({ error: 'Server error' });
    }
}));
// Create student login
router.post('/:studentId/create-login', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { studentId } = req.params;
        const { password } = req.body;
        if (!password || password.length < 6) {
            return res.status(400).json({ error: 'Password must be at least 6 characters' });
        }
        // Get student
        const [students] = yield database_1.default.execute('SELECT * FROM students WHERE student_id = ?', [studentId.toUpperCase()]);
        if (students.length === 0) {
            return res.status(404).json({ error: 'Student not found' });
        }
        const student = students[0];
        // Check if login already exists
        const [existingUsers] = yield database_1.default.execute('SELECT * FROM users WHERE reference_id = ?', [studentId.toUpperCase()]);
        if (existingUsers.length > 0) {
            return res.status(400).json({ error: 'Login already exists for this student' });
        }
        // Hash password
        const hashedPassword = yield bcryptjs_1.default.hash(password, 10);
        // Use student's email or generate one
        const email = student.email || `${studentId.toLowerCase()}@student.kissymunicipal.edu.sl`;
        // Create user account
        yield database_1.default.execute(`INSERT INTO users (email, password, role, reference_id, is_active)
             VALUES (?, ?, 'student', ?, TRUE)`, [email, hashedPassword, studentId.toUpperCase()]);
        res.json({
            success: true,
            email,
            studentId: studentId.toUpperCase()
        });
    }
    catch (error) {
        console.error('Error creating login:', error);
        res.status(500).json({ error: 'Server error' });
    }
}));
// Reset student password
router.post('/:studentId/reset-password', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { studentId } = req.params;
        const { newPassword } = req.body;
        if (!newPassword || newPassword.length < 6) {
            return res.status(400).json({ error: 'Password must be at least 6 characters' });
        }
        // Hash new password
        const hashedPassword = yield bcryptjs_1.default.hash(newPassword, 10);
        // Update password
        const [result] = yield database_1.default.execute('UPDATE users SET password = ? WHERE reference_id = ? AND role = ?', [hashedPassword, studentId.toUpperCase(), 'student']);
        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'Student login not found' });
        }
        res.json({ success: true, message: 'Password reset successfully' });
    }
    catch (error) {
        console.error('Error resetting password:', error);
        res.status(500).json({ error: 'Server error' });
    }
}));
exports.default = router;
