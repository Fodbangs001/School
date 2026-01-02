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
exports.GradeService = void 0;
const firebase_1 = require("../config/firebase");
// Grade Service - CRUD operations for student grades
exports.GradeService = {
    // Create a new grade entry
    create(grade) {
        return __awaiter(this, void 0, void 0, function* () {
            const now = new Date();
            // Calculate total score and grade
            const totalScore = grade.continuousAssessment + grade.examScore;
            const letterGrade = this.calculateGrade(totalScore);
            const gradeData = Object.assign(Object.assign({}, grade), { totalScore, grade: letterGrade, createdAt: firebase_1.Timestamp.fromDate(now), updatedAt: firebase_1.Timestamp.fromDate(now) });
            const docRef = yield (0, firebase_1.addDoc)(firebase_1.collectionsRef.grades, gradeData);
            return docRef.id;
        });
    },
    // Calculate letter grade from score
    calculateGrade(score) {
        if (score >= 90)
            return 'A+';
        if (score >= 80)
            return 'A';
        if (score >= 70)
            return 'B';
        if (score >= 60)
            return 'C';
        if (score >= 50)
            return 'D';
        if (score >= 40)
            return 'E';
        return 'F';
    },
    // Get grade by ID
    getById(id) {
        return __awaiter(this, void 0, void 0, function* () {
            const docRef = (0, firebase_1.doc)(firebase_1.db, 'grades', id);
            const docSnap = yield (0, firebase_1.getDoc)(docRef);
            if (docSnap.exists()) {
                return Object.assign({ id: docSnap.id }, docSnap.data());
            }
            return null;
        });
    },
    // Get all grades for a student
    getByStudent(studentId) {
        return __awaiter(this, void 0, void 0, function* () {
            const q = (0, firebase_1.query)(firebase_1.collectionsRef.grades, (0, firebase_1.where)('studentId', '==', studentId));
            const querySnapshot = yield (0, firebase_1.getDocs)(q);
            return querySnapshot.docs.map(doc => (Object.assign({ id: doc.id }, doc.data())));
        });
    },
    // Get grades for a student by term
    getByStudentAndTerm(studentId, term, academicYear) {
        return __awaiter(this, void 0, void 0, function* () {
            const q = (0, firebase_1.query)(firebase_1.collectionsRef.grades, (0, firebase_1.where)('studentId', '==', studentId), (0, firebase_1.where)('term', '==', term), (0, firebase_1.where)('academicYear', '==', academicYear));
            const querySnapshot = yield (0, firebase_1.getDocs)(q);
            return querySnapshot.docs.map(doc => (Object.assign({ id: doc.id }, doc.data())));
        });
    },
    // Get grades for a course
    getByCourse(courseId) {
        return __awaiter(this, void 0, void 0, function* () {
            const q = (0, firebase_1.query)(firebase_1.collectionsRef.grades, (0, firebase_1.where)('courseId', '==', courseId));
            const querySnapshot = yield (0, firebase_1.getDocs)(q);
            return querySnapshot.docs.map(doc => (Object.assign({ id: doc.id }, doc.data())));
        });
    },
    // Get grades for a course by term
    getByCourseAndTerm(courseId, term, academicYear) {
        return __awaiter(this, void 0, void 0, function* () {
            const q = (0, firebase_1.query)(firebase_1.collectionsRef.grades, (0, firebase_1.where)('courseId', '==', courseId), (0, firebase_1.where)('term', '==', term), (0, firebase_1.where)('academicYear', '==', academicYear));
            const querySnapshot = yield (0, firebase_1.getDocs)(q);
            return querySnapshot.docs.map(doc => (Object.assign({ id: doc.id }, doc.data())));
        });
    },
    // Update grade
    update(id, data) {
        return __awaiter(this, void 0, void 0, function* () {
            var _a, _b;
            const docRef = (0, firebase_1.doc)(firebase_1.db, 'grades', id);
            const updateData = Object.assign(Object.assign({}, data), { updatedAt: firebase_1.Timestamp.fromDate(new Date()) });
            // Recalculate total and grade if scores changed
            if (data.continuousAssessment !== undefined || data.examScore !== undefined) {
                const existing = yield this.getById(id);
                if (existing) {
                    const ca = (_a = data.continuousAssessment) !== null && _a !== void 0 ? _a : existing.continuousAssessment;
                    const exam = (_b = data.examScore) !== null && _b !== void 0 ? _b : existing.examScore;
                    updateData.totalScore = ca + exam;
                    updateData.grade = this.calculateGrade(updateData.totalScore);
                }
            }
            yield (0, firebase_1.updateDoc)(docRef, updateData);
        });
    },
    // Delete grade
    delete(id) {
        return __awaiter(this, void 0, void 0, function* () {
            const docRef = (0, firebase_1.doc)(firebase_1.db, 'grades', id);
            yield (0, firebase_1.deleteDoc)(docRef);
        });
    },
    // Calculate student GPA for a term
    calculateTermGPA(studentId, term, academicYear) {
        return __awaiter(this, void 0, void 0, function* () {
            const grades = yield this.getByStudentAndTerm(studentId, term, academicYear);
            if (grades.length === 0)
                return 0;
            const totalScore = grades.reduce((sum, grade) => sum + grade.totalScore, 0);
            return totalScore / grades.length;
        });
    }
};
exports.default = exports.GradeService;
