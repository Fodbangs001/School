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
// Get all students
router.get('/', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const snapshot = yield (0, firebase_1.getDocs)((0, firebase_1.collection)(firebase_1.db, 'students'));
        const students = snapshot.docs.map(d => (Object.assign({ id: d.id }, d.data())));
        res.json(students);
    }
    catch (error) {
        console.error('Error fetching students:', error);
        res.json([]);
    }
}));
// Get student by ID
router.get('/:id', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const q = (0, firebase_1.query)((0, firebase_1.collection)(firebase_1.db, 'students'), (0, firebase_1.where)('studentId', '==', req.params.id.toUpperCase()));
        const snapshot = yield (0, firebase_1.getDocs)(q);
        if (snapshot.empty) {
            return res.status(404).json({ error: 'Student not found' });
        }
        const student = Object.assign({ id: snapshot.docs[0].id }, snapshot.docs[0].data());
        res.json(student);
    }
    catch (error) {
        console.error('Error fetching student:', error);
        res.status(500).json({ error: 'Server error' });
    }
}));
// Add new student
router.post('/', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const studentData = req.body;
        // Generate student ID
        const year = new Date().getFullYear();
        const snapshot = yield (0, firebase_1.getDocs)((0, firebase_1.collection)(firebase_1.db, 'students'));
        const count = snapshot.size + 1;
        const studentId = `STU${year}${String(count).padStart(4, '0')}`;
        const docRef = yield (0, firebase_1.addDoc)((0, firebase_1.collection)(firebase_1.db, 'students'), Object.assign(Object.assign({}, studentData), { studentId, status: 'active', createdAt: firebase_1.Timestamp.now(), updatedAt: firebase_1.Timestamp.now() }));
        res.json({ success: true, id: docRef.id, studentId });
    }
    catch (error) {
        console.error('Error adding student:', error);
        res.status(500).json({ error: 'Server error' });
    }
}));
// Update student
router.put('/:id', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const studentData = req.body;
        const docRef = (0, firebase_1.doc)(firebase_1.db, 'students', req.params.id);
        yield (0, firebase_1.updateDoc)(docRef, Object.assign(Object.assign({}, studentData), { updatedAt: firebase_1.Timestamp.now() }));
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
        const docRef = (0, firebase_1.doc)(firebase_1.db, 'students', req.params.id);
        yield (0, firebase_1.deleteDoc)(docRef);
        res.json({ success: true });
    }
    catch (error) {
        console.error('Error deleting student:', error);
        res.status(500).json({ error: 'Server error' });
    }
}));
// Get students by class
router.get('/class/:className', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const q = (0, firebase_1.query)((0, firebase_1.collection)(firebase_1.db, 'students'), (0, firebase_1.where)('class', '==', req.params.className));
        const snapshot = yield (0, firebase_1.getDocs)(q);
        const students = snapshot.docs.map(d => (Object.assign({ id: d.id }, d.data())));
        res.json(students);
    }
    catch (error) {
        console.error('Error fetching students by class:', error);
        res.json([]);
    }
}));
exports.default = router;
