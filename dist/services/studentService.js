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
exports.StudentService = void 0;
const firebase_1 = require("../config/firebase");
// Student Service - CRUD operations for students
exports.StudentService = {
    // Create a new student
    create(student) {
        return __awaiter(this, void 0, void 0, function* () {
            const now = new Date();
            const studentData = Object.assign(Object.assign({}, student), { dateOfBirth: firebase_1.Timestamp.fromDate(new Date(student.dateOfBirth)), enrollmentDate: firebase_1.Timestamp.fromDate(new Date(student.enrollmentDate)), createdAt: firebase_1.Timestamp.fromDate(now), updatedAt: firebase_1.Timestamp.fromDate(now) });
            const docRef = yield (0, firebase_1.addDoc)(firebase_1.collectionsRef.students, studentData);
            return docRef.id;
        });
    },
    // Get student by ID
    getById(id) {
        return __awaiter(this, void 0, void 0, function* () {
            const docRef = (0, firebase_1.doc)(firebase_1.db, 'students', id);
            const docSnap = yield (0, firebase_1.getDoc)(docRef);
            if (docSnap.exists()) {
                return Object.assign({ id: docSnap.id }, docSnap.data());
            }
            return null;
        });
    },
    // Get student by student ID (e.g., "STU2024001")
    getByStudentId(studentId) {
        return __awaiter(this, void 0, void 0, function* () {
            const q = (0, firebase_1.query)(firebase_1.collectionsRef.students, (0, firebase_1.where)('studentId', '==', studentId));
            const querySnapshot = yield (0, firebase_1.getDocs)(q);
            if (!querySnapshot.empty) {
                const doc = querySnapshot.docs[0];
                return Object.assign({ id: doc.id }, doc.data());
            }
            return null;
        });
    },
    // Get all students
    getAll() {
        return __awaiter(this, void 0, void 0, function* () {
            const querySnapshot = yield (0, firebase_1.getDocs)(firebase_1.collectionsRef.students);
            return querySnapshot.docs.map(doc => (Object.assign({ id: doc.id }, doc.data())));
        });
    },
    // Get students by class
    getByClass(className) {
        return __awaiter(this, void 0, void 0, function* () {
            const q = (0, firebase_1.query)(firebase_1.collectionsRef.students, (0, firebase_1.where)('class', '==', className), (0, firebase_1.orderBy)('lastName'));
            const querySnapshot = yield (0, firebase_1.getDocs)(q);
            return querySnapshot.docs.map(doc => (Object.assign({ id: doc.id }, doc.data())));
        });
    },
    // Get students by stream
    getByStream(stream) {
        return __awaiter(this, void 0, void 0, function* () {
            const q = (0, firebase_1.query)(firebase_1.collectionsRef.students, (0, firebase_1.where)('stream', '==', stream));
            const querySnapshot = yield (0, firebase_1.getDocs)(q);
            return querySnapshot.docs.map(doc => (Object.assign({ id: doc.id }, doc.data())));
        });
    },
    // Get active students
    getActive() {
        return __awaiter(this, void 0, void 0, function* () {
            const q = (0, firebase_1.query)(firebase_1.collectionsRef.students, (0, firebase_1.where)('status', '==', 'active'));
            const querySnapshot = yield (0, firebase_1.getDocs)(q);
            return querySnapshot.docs.map(doc => (Object.assign({ id: doc.id }, doc.data())));
        });
    },
    // Update student
    update(id, data) {
        return __awaiter(this, void 0, void 0, function* () {
            const docRef = (0, firebase_1.doc)(firebase_1.db, 'students', id);
            yield (0, firebase_1.updateDoc)(docRef, Object.assign(Object.assign({}, data), { updatedAt: firebase_1.Timestamp.fromDate(new Date()) }));
        });
    },
    // Delete student
    delete(id) {
        return __awaiter(this, void 0, void 0, function* () {
            const docRef = (0, firebase_1.doc)(firebase_1.db, 'students', id);
            yield (0, firebase_1.deleteDoc)(docRef);
        });
    },
    // Generate new student ID
    generateStudentId() {
        return __awaiter(this, void 0, void 0, function* () {
            const year = new Date().getFullYear();
            const q = (0, firebase_1.query)(firebase_1.collectionsRef.students, (0, firebase_1.orderBy)('createdAt', 'desc'));
            const querySnapshot = yield (0, firebase_1.getDocs)(q);
            let nextNumber = 1;
            if (!querySnapshot.empty) {
                const lastStudent = querySnapshot.docs[0].data();
                const lastId = lastStudent.studentId;
                const lastNumber = parseInt(lastId.slice(-4));
                nextNumber = lastNumber + 1;
            }
            return `STU${year}${nextNumber.toString().padStart(4, '0')}`;
        });
    }
};
exports.default = exports.StudentService;
