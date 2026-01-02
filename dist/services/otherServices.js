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
exports.GalleryService = exports.AttendanceService = exports.AssignmentService = exports.CourseService = exports.AnnouncementService = exports.EventService = void 0;
const firebase_1 = require("../config/firebase");
// Event Service
exports.EventService = {
    create(event) {
        return __awaiter(this, void 0, void 0, function* () {
            const now = new Date();
            const eventData = Object.assign(Object.assign({}, event), { startDate: firebase_1.Timestamp.fromDate(new Date(event.startDate)), endDate: firebase_1.Timestamp.fromDate(new Date(event.endDate)), createdAt: firebase_1.Timestamp.fromDate(now), updatedAt: firebase_1.Timestamp.fromDate(now) });
            const docRef = yield (0, firebase_1.addDoc)(firebase_1.collectionsRef.events, eventData);
            return docRef.id;
        });
    },
    getById(id) {
        return __awaiter(this, void 0, void 0, function* () {
            const docRef = (0, firebase_1.doc)(firebase_1.db, 'events', id);
            const docSnap = yield (0, firebase_1.getDoc)(docRef);
            if (docSnap.exists()) {
                return Object.assign({ id: docSnap.id }, docSnap.data());
            }
            return null;
        });
    },
    getAll() {
        return __awaiter(this, void 0, void 0, function* () {
            const q = (0, firebase_1.query)(firebase_1.collectionsRef.events, (0, firebase_1.orderBy)('startDate', 'asc'));
            const querySnapshot = yield (0, firebase_1.getDocs)(q);
            return querySnapshot.docs.map(doc => (Object.assign({ id: doc.id }, doc.data())));
        });
    },
    getUpcoming() {
        return __awaiter(this, arguments, void 0, function* (limitCount = 10) {
            const now = firebase_1.Timestamp.fromDate(new Date());
            const q = (0, firebase_1.query)(firebase_1.collectionsRef.events, (0, firebase_1.where)('startDate', '>=', now), (0, firebase_1.orderBy)('startDate', 'asc'), (0, firebase_1.limit)(limitCount));
            const querySnapshot = yield (0, firebase_1.getDocs)(q);
            return querySnapshot.docs.map(doc => (Object.assign({ id: doc.id }, doc.data())));
        });
    },
    update(id, data) {
        return __awaiter(this, void 0, void 0, function* () {
            const docRef = (0, firebase_1.doc)(firebase_1.db, 'events', id);
            yield (0, firebase_1.updateDoc)(docRef, Object.assign(Object.assign({}, data), { updatedAt: firebase_1.Timestamp.fromDate(new Date()) }));
        });
    },
    delete(id) {
        return __awaiter(this, void 0, void 0, function* () {
            const docRef = (0, firebase_1.doc)(firebase_1.db, 'events', id);
            yield (0, firebase_1.deleteDoc)(docRef);
        });
    }
};
// Announcement Service
exports.AnnouncementService = {
    create(announcement) {
        return __awaiter(this, void 0, void 0, function* () {
            const now = new Date();
            const announcementData = Object.assign(Object.assign({}, announcement), { expiresAt: announcement.expiresAt ? firebase_1.Timestamp.fromDate(new Date(announcement.expiresAt)) : null, createdAt: firebase_1.Timestamp.fromDate(now), updatedAt: firebase_1.Timestamp.fromDate(now) });
            const docRef = yield (0, firebase_1.addDoc)(firebase_1.collectionsRef.announcements, announcementData);
            return docRef.id;
        });
    },
    getById(id) {
        return __awaiter(this, void 0, void 0, function* () {
            const docRef = (0, firebase_1.doc)(firebase_1.db, 'announcements', id);
            const docSnap = yield (0, firebase_1.getDoc)(docRef);
            if (docSnap.exists()) {
                return Object.assign({ id: docSnap.id }, docSnap.data());
            }
            return null;
        });
    },
    getActive() {
        return __awaiter(this, void 0, void 0, function* () {
            const q = (0, firebase_1.query)(firebase_1.collectionsRef.announcements, (0, firebase_1.where)('isActive', '==', true), (0, firebase_1.orderBy)('createdAt', 'desc'));
            const querySnapshot = yield (0, firebase_1.getDocs)(q);
            return querySnapshot.docs.map(doc => (Object.assign({ id: doc.id }, doc.data())));
        });
    },
    getByAudience(audience) {
        return __awaiter(this, void 0, void 0, function* () {
            const q = (0, firebase_1.query)(firebase_1.collectionsRef.announcements, (0, firebase_1.where)('isActive', '==', true), (0, firebase_1.where)('targetAudience', 'in', ['all', audience]), (0, firebase_1.orderBy)('createdAt', 'desc'));
            const querySnapshot = yield (0, firebase_1.getDocs)(q);
            return querySnapshot.docs.map(doc => (Object.assign({ id: doc.id }, doc.data())));
        });
    },
    update(id, data) {
        return __awaiter(this, void 0, void 0, function* () {
            const docRef = (0, firebase_1.doc)(firebase_1.db, 'announcements', id);
            yield (0, firebase_1.updateDoc)(docRef, Object.assign(Object.assign({}, data), { updatedAt: firebase_1.Timestamp.fromDate(new Date()) }));
        });
    },
    delete(id) {
        return __awaiter(this, void 0, void 0, function* () {
            const docRef = (0, firebase_1.doc)(firebase_1.db, 'announcements', id);
            yield (0, firebase_1.deleteDoc)(docRef);
        });
    }
};
// Course Service
exports.CourseService = {
    create(course) {
        return __awaiter(this, void 0, void 0, function* () {
            const now = new Date();
            const courseData = Object.assign(Object.assign({}, course), { createdAt: firebase_1.Timestamp.fromDate(now), updatedAt: firebase_1.Timestamp.fromDate(now) });
            const docRef = yield (0, firebase_1.addDoc)(firebase_1.collectionsRef.courses, courseData);
            return docRef.id;
        });
    },
    getById(id) {
        return __awaiter(this, void 0, void 0, function* () {
            const docRef = (0, firebase_1.doc)(firebase_1.db, 'courses', id);
            const docSnap = yield (0, firebase_1.getDoc)(docRef);
            if (docSnap.exists()) {
                return Object.assign({ id: docSnap.id }, docSnap.data());
            }
            return null;
        });
    },
    getAll() {
        return __awaiter(this, void 0, void 0, function* () {
            const querySnapshot = yield (0, firebase_1.getDocs)(firebase_1.collectionsRef.courses);
            return querySnapshot.docs.map(doc => (Object.assign({ id: doc.id }, doc.data())));
        });
    },
    getByTeacher(teacherId) {
        return __awaiter(this, void 0, void 0, function* () {
            const q = (0, firebase_1.query)(firebase_1.collectionsRef.courses, (0, firebase_1.where)('teacherId', '==', teacherId));
            const querySnapshot = yield (0, firebase_1.getDocs)(q);
            return querySnapshot.docs.map(doc => (Object.assign({ id: doc.id }, doc.data())));
        });
    },
    getByClass(className) {
        return __awaiter(this, void 0, void 0, function* () {
            const q = (0, firebase_1.query)(firebase_1.collectionsRef.courses, (0, firebase_1.where)('class', '==', className));
            const querySnapshot = yield (0, firebase_1.getDocs)(q);
            return querySnapshot.docs.map(doc => (Object.assign({ id: doc.id }, doc.data())));
        });
    },
    update(id, data) {
        return __awaiter(this, void 0, void 0, function* () {
            const docRef = (0, firebase_1.doc)(firebase_1.db, 'courses', id);
            yield (0, firebase_1.updateDoc)(docRef, Object.assign(Object.assign({}, data), { updatedAt: firebase_1.Timestamp.fromDate(new Date()) }));
        });
    },
    delete(id) {
        return __awaiter(this, void 0, void 0, function* () {
            const docRef = (0, firebase_1.doc)(firebase_1.db, 'courses', id);
            yield (0, firebase_1.deleteDoc)(docRef);
        });
    }
};
// Assignment Service
exports.AssignmentService = {
    create(assignment) {
        return __awaiter(this, void 0, void 0, function* () {
            const now = new Date();
            const assignmentData = Object.assign(Object.assign({}, assignment), { dueDate: firebase_1.Timestamp.fromDate(new Date(assignment.dueDate)), submissions: [], createdAt: firebase_1.Timestamp.fromDate(now), updatedAt: firebase_1.Timestamp.fromDate(now) });
            const docRef = yield (0, firebase_1.addDoc)(firebase_1.collectionsRef.assignments, assignmentData);
            return docRef.id;
        });
    },
    getById(id) {
        return __awaiter(this, void 0, void 0, function* () {
            const docRef = (0, firebase_1.doc)(firebase_1.db, 'assignments', id);
            const docSnap = yield (0, firebase_1.getDoc)(docRef);
            if (docSnap.exists()) {
                return Object.assign({ id: docSnap.id }, docSnap.data());
            }
            return null;
        });
    },
    getByCourse(courseId) {
        return __awaiter(this, void 0, void 0, function* () {
            const q = (0, firebase_1.query)(firebase_1.collectionsRef.assignments, (0, firebase_1.where)('courseId', '==', courseId), (0, firebase_1.orderBy)('dueDate', 'asc'));
            const querySnapshot = yield (0, firebase_1.getDocs)(q);
            return querySnapshot.docs.map(doc => (Object.assign({ id: doc.id }, doc.data())));
        });
    },
    update(id, data) {
        return __awaiter(this, void 0, void 0, function* () {
            const docRef = (0, firebase_1.doc)(firebase_1.db, 'assignments', id);
            yield (0, firebase_1.updateDoc)(docRef, Object.assign(Object.assign({}, data), { updatedAt: firebase_1.Timestamp.fromDate(new Date()) }));
        });
    },
    delete(id) {
        return __awaiter(this, void 0, void 0, function* () {
            const docRef = (0, firebase_1.doc)(firebase_1.db, 'assignments', id);
            yield (0, firebase_1.deleteDoc)(docRef);
        });
    }
};
// Attendance Service
exports.AttendanceService = {
    create(attendance) {
        return __awaiter(this, void 0, void 0, function* () {
            const attendanceData = Object.assign(Object.assign({}, attendance), { date: firebase_1.Timestamp.fromDate(new Date(attendance.date)), createdAt: firebase_1.Timestamp.fromDate(new Date()) });
            const docRef = yield (0, firebase_1.addDoc)(firebase_1.collectionsRef.attendance, attendanceData);
            return docRef.id;
        });
    },
    getByStudent(studentId) {
        return __awaiter(this, void 0, void 0, function* () {
            const q = (0, firebase_1.query)(firebase_1.collectionsRef.attendance, (0, firebase_1.where)('studentId', '==', studentId), (0, firebase_1.orderBy)('date', 'desc'));
            const querySnapshot = yield (0, firebase_1.getDocs)(q);
            return querySnapshot.docs.map(doc => (Object.assign({ id: doc.id }, doc.data())));
        });
    },
    getByCourseAndDate(courseId, date) {
        return __awaiter(this, void 0, void 0, function* () {
            const startOfDay = new Date(date);
            startOfDay.setHours(0, 0, 0, 0);
            const endOfDay = new Date(date);
            endOfDay.setHours(23, 59, 59, 999);
            const q = (0, firebase_1.query)(firebase_1.collectionsRef.attendance, (0, firebase_1.where)('courseId', '==', courseId), (0, firebase_1.where)('date', '>=', firebase_1.Timestamp.fromDate(startOfDay)), (0, firebase_1.where)('date', '<=', firebase_1.Timestamp.fromDate(endOfDay)));
            const querySnapshot = yield (0, firebase_1.getDocs)(q);
            return querySnapshot.docs.map(doc => (Object.assign({ id: doc.id }, doc.data())));
        });
    },
    update(id, data) {
        return __awaiter(this, void 0, void 0, function* () {
            const docRef = (0, firebase_1.doc)(firebase_1.db, 'attendance', id);
            yield (0, firebase_1.updateDoc)(docRef, data);
        });
    },
    delete(id) {
        return __awaiter(this, void 0, void 0, function* () {
            const docRef = (0, firebase_1.doc)(firebase_1.db, 'attendance', id);
            yield (0, firebase_1.deleteDoc)(docRef);
        });
    }
};
// Gallery Service
exports.GalleryService = {
    create(item) {
        return __awaiter(this, void 0, void 0, function* () {
            const itemData = Object.assign(Object.assign({}, item), { createdAt: firebase_1.Timestamp.fromDate(new Date()) });
            const docRef = yield (0, firebase_1.addDoc)(firebase_1.collectionsRef.gallery, itemData);
            return docRef.id;
        });
    },
    getById(id) {
        return __awaiter(this, void 0, void 0, function* () {
            const docRef = (0, firebase_1.doc)(firebase_1.db, 'gallery', id);
            const docSnap = yield (0, firebase_1.getDoc)(docRef);
            if (docSnap.exists()) {
                return Object.assign({ id: docSnap.id }, docSnap.data());
            }
            return null;
        });
    },
    getAll() {
        return __awaiter(this, void 0, void 0, function* () {
            const q = (0, firebase_1.query)(firebase_1.collectionsRef.gallery, (0, firebase_1.orderBy)('createdAt', 'desc'));
            const querySnapshot = yield (0, firebase_1.getDocs)(q);
            return querySnapshot.docs.map(doc => (Object.assign({ id: doc.id }, doc.data())));
        });
    },
    getByCategory(category) {
        return __awaiter(this, void 0, void 0, function* () {
            const q = (0, firebase_1.query)(firebase_1.collectionsRef.gallery, (0, firebase_1.where)('category', '==', category), (0, firebase_1.orderBy)('createdAt', 'desc'));
            const querySnapshot = yield (0, firebase_1.getDocs)(q);
            return querySnapshot.docs.map(doc => (Object.assign({ id: doc.id }, doc.data())));
        });
    },
    getFeatured() {
        return __awaiter(this, void 0, void 0, function* () {
            const q = (0, firebase_1.query)(firebase_1.collectionsRef.gallery, (0, firebase_1.where)('isFeatured', '==', true), (0, firebase_1.orderBy)('createdAt', 'desc'));
            const querySnapshot = yield (0, firebase_1.getDocs)(q);
            return querySnapshot.docs.map(doc => (Object.assign({ id: doc.id }, doc.data())));
        });
    },
    update(id, data) {
        return __awaiter(this, void 0, void 0, function* () {
            const docRef = (0, firebase_1.doc)(firebase_1.db, 'gallery', id);
            yield (0, firebase_1.updateDoc)(docRef, data);
        });
    },
    delete(id) {
        return __awaiter(this, void 0, void 0, function* () {
            const docRef = (0, firebase_1.doc)(firebase_1.db, 'gallery', id);
            yield (0, firebase_1.deleteDoc)(docRef);
        });
    }
};
