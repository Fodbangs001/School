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
exports.TeacherService = void 0;
const firebase_1 = require("../config/firebase");
// Teacher Service - CRUD operations for teachers
exports.TeacherService = {
    // Create a new teacher
    create(teacher) {
        return __awaiter(this, void 0, void 0, function* () {
            const now = new Date();
            const teacherData = Object.assign(Object.assign({}, teacher), { dateOfBirth: firebase_1.Timestamp.fromDate(new Date(teacher.dateOfBirth)), joinDate: firebase_1.Timestamp.fromDate(new Date(teacher.joinDate)), createdAt: firebase_1.Timestamp.fromDate(now), updatedAt: firebase_1.Timestamp.fromDate(now) });
            const docRef = yield (0, firebase_1.addDoc)(firebase_1.collectionsRef.teachers, teacherData);
            return docRef.id;
        });
    },
    // Get teacher by ID
    getById(id) {
        return __awaiter(this, void 0, void 0, function* () {
            const docRef = (0, firebase_1.doc)(firebase_1.db, 'teachers', id);
            const docSnap = yield (0, firebase_1.getDoc)(docRef);
            if (docSnap.exists()) {
                return Object.assign({ id: docSnap.id }, docSnap.data());
            }
            return null;
        });
    },
    // Get teacher by employee ID
    getByEmployeeId(employeeId) {
        return __awaiter(this, void 0, void 0, function* () {
            const q = (0, firebase_1.query)(firebase_1.collectionsRef.teachers, (0, firebase_1.where)('employeeId', '==', employeeId));
            const querySnapshot = yield (0, firebase_1.getDocs)(q);
            if (!querySnapshot.empty) {
                const doc = querySnapshot.docs[0];
                return Object.assign({ id: doc.id }, doc.data());
            }
            return null;
        });
    },
    // Get all teachers
    getAll() {
        return __awaiter(this, void 0, void 0, function* () {
            const querySnapshot = yield (0, firebase_1.getDocs)(firebase_1.collectionsRef.teachers);
            return querySnapshot.docs.map(doc => (Object.assign({ id: doc.id }, doc.data())));
        });
    },
    // Get teachers by department
    getByDepartment(department) {
        return __awaiter(this, void 0, void 0, function* () {
            const q = (0, firebase_1.query)(firebase_1.collectionsRef.teachers, (0, firebase_1.where)('department', '==', department));
            const querySnapshot = yield (0, firebase_1.getDocs)(q);
            return querySnapshot.docs.map(doc => (Object.assign({ id: doc.id }, doc.data())));
        });
    },
    // Get active teachers
    getActive() {
        return __awaiter(this, void 0, void 0, function* () {
            const q = (0, firebase_1.query)(firebase_1.collectionsRef.teachers, (0, firebase_1.where)('status', '==', 'active'));
            const querySnapshot = yield (0, firebase_1.getDocs)(q);
            return querySnapshot.docs.map(doc => (Object.assign({ id: doc.id }, doc.data())));
        });
    },
    // Update teacher
    update(id, data) {
        return __awaiter(this, void 0, void 0, function* () {
            const docRef = (0, firebase_1.doc)(firebase_1.db, 'teachers', id);
            yield (0, firebase_1.updateDoc)(docRef, Object.assign(Object.assign({}, data), { updatedAt: firebase_1.Timestamp.fromDate(new Date()) }));
        });
    },
    // Delete teacher
    delete(id) {
        return __awaiter(this, void 0, void 0, function* () {
            const docRef = (0, firebase_1.doc)(firebase_1.db, 'teachers', id);
            yield (0, firebase_1.deleteDoc)(docRef);
        });
    },
    // Generate new employee ID
    generateEmployeeId() {
        return __awaiter(this, void 0, void 0, function* () {
            const year = new Date().getFullYear();
            const q = (0, firebase_1.query)(firebase_1.collectionsRef.teachers, (0, firebase_1.orderBy)('createdAt', 'desc'));
            const querySnapshot = yield (0, firebase_1.getDocs)(q);
            let nextNumber = 1;
            if (!querySnapshot.empty) {
                const lastTeacher = querySnapshot.docs[0].data();
                const lastId = lastTeacher.employeeId;
                const lastNumber = parseInt(lastId.slice(-4));
                nextNumber = lastNumber + 1;
            }
            return `TCH${year}${nextNumber.toString().padStart(4, '0')}`;
        });
    }
};
exports.default = exports.TeacherService;
