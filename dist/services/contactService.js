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
exports.default = exports.AdmissionService = exports.ContactService = void 0;
const firebase_1 = require("../config/firebase");
// Contact Message Service
exports.ContactService = {
    // Create a new contact message
    create(message) {
        return __awaiter(this, void 0, void 0, function* () {
            const messageData = Object.assign(Object.assign({}, message), { status: 'new', createdAt: firebase_1.Timestamp.fromDate(new Date()) });
            const docRef = yield (0, firebase_1.addDoc)(firebase_1.collectionsRef.contactMessages, messageData);
            return docRef.id;
        });
    },
    // Get message by ID
    getById(id) {
        return __awaiter(this, void 0, void 0, function* () {
            const docRef = (0, firebase_1.doc)(firebase_1.db, 'contactMessages', id);
            const docSnap = yield (0, firebase_1.getDoc)(docRef);
            if (docSnap.exists()) {
                return Object.assign({ id: docSnap.id }, docSnap.data());
            }
            return null;
        });
    },
    // Get all messages
    getAll() {
        return __awaiter(this, void 0, void 0, function* () {
            const q = (0, firebase_1.query)(firebase_1.collectionsRef.contactMessages, (0, firebase_1.orderBy)('createdAt', 'desc'));
            const querySnapshot = yield (0, firebase_1.getDocs)(q);
            return querySnapshot.docs.map(doc => (Object.assign({ id: doc.id }, doc.data())));
        });
    },
    // Get new messages
    getNew() {
        return __awaiter(this, void 0, void 0, function* () {
            const q = (0, firebase_1.query)(firebase_1.collectionsRef.contactMessages, (0, firebase_1.where)('status', '==', 'new'), (0, firebase_1.orderBy)('createdAt', 'desc'));
            const querySnapshot = yield (0, firebase_1.getDocs)(q);
            return querySnapshot.docs.map(doc => (Object.assign({ id: doc.id }, doc.data())));
        });
    },
    // Mark as read
    markAsRead(id) {
        return __awaiter(this, void 0, void 0, function* () {
            const docRef = (0, firebase_1.doc)(firebase_1.db, 'contactMessages', id);
            yield (0, firebase_1.updateDoc)(docRef, { status: 'read' });
        });
    },
    // Mark as replied
    markAsReplied(id) {
        return __awaiter(this, void 0, void 0, function* () {
            const docRef = (0, firebase_1.doc)(firebase_1.db, 'contactMessages', id);
            yield (0, firebase_1.updateDoc)(docRef, {
                status: 'replied',
                repliedAt: firebase_1.Timestamp.fromDate(new Date())
            });
        });
    },
    // Delete message
    delete(id) {
        return __awaiter(this, void 0, void 0, function* () {
            const docRef = (0, firebase_1.doc)(firebase_1.db, 'contactMessages', id);
            yield (0, firebase_1.deleteDoc)(docRef);
        });
    }
};
exports.default = exports.ContactService;
// Admission Application Service
exports.AdmissionService = {
    // Create a new application
    create(application) {
        return __awaiter(this, void 0, void 0, function* () {
            const now = new Date();
            const applicationNumber = yield this.generateApplicationNumber();
            const applicationData = Object.assign(Object.assign({}, application), { applicationNumber, dateOfBirth: firebase_1.Timestamp.fromDate(new Date(application.dateOfBirth)), status: 'pending', createdAt: firebase_1.Timestamp.fromDate(now), updatedAt: firebase_1.Timestamp.fromDate(now) });
            const docRef = yield (0, firebase_1.addDoc)(firebase_1.collectionsRef.admissionApplications, applicationData);
            return docRef.id;
        });
    },
    // Generate application number
    generateApplicationNumber() {
        return __awaiter(this, void 0, void 0, function* () {
            const year = new Date().getFullYear();
            const q = (0, firebase_1.query)(firebase_1.collectionsRef.admissionApplications, (0, firebase_1.orderBy)('createdAt', 'desc'));
            const querySnapshot = yield (0, firebase_1.getDocs)(q);
            let nextNumber = 1;
            if (!querySnapshot.empty) {
                const lastApp = querySnapshot.docs[0].data();
                const lastNumber = parseInt(lastApp.applicationNumber.slice(-5));
                nextNumber = lastNumber + 1;
            }
            return `APP${year}${nextNumber.toString().padStart(5, '0')}`;
        });
    },
    // Get application by ID
    getById(id) {
        return __awaiter(this, void 0, void 0, function* () {
            const docRef = (0, firebase_1.doc)(firebase_1.db, 'admissionApplications', id);
            const docSnap = yield (0, firebase_1.getDoc)(docRef);
            if (docSnap.exists()) {
                return Object.assign({ id: docSnap.id }, docSnap.data());
            }
            return null;
        });
    },
    // Get application by application number
    getByApplicationNumber(applicationNumber) {
        return __awaiter(this, void 0, void 0, function* () {
            const q = (0, firebase_1.query)(firebase_1.collectionsRef.admissionApplications, (0, firebase_1.where)('applicationNumber', '==', applicationNumber));
            const querySnapshot = yield (0, firebase_1.getDocs)(q);
            if (!querySnapshot.empty) {
                const doc = querySnapshot.docs[0];
                return Object.assign({ id: doc.id }, doc.data());
            }
            return null;
        });
    },
    // Get all applications
    getAll() {
        return __awaiter(this, void 0, void 0, function* () {
            const q = (0, firebase_1.query)(firebase_1.collectionsRef.admissionApplications, (0, firebase_1.orderBy)('createdAt', 'desc'));
            const querySnapshot = yield (0, firebase_1.getDocs)(q);
            return querySnapshot.docs.map(doc => (Object.assign({ id: doc.id }, doc.data())));
        });
    },
    // Get applications by status
    getByStatus(status) {
        return __awaiter(this, void 0, void 0, function* () {
            const q = (0, firebase_1.query)(firebase_1.collectionsRef.admissionApplications, (0, firebase_1.where)('status', '==', status), (0, firebase_1.orderBy)('createdAt', 'desc'));
            const querySnapshot = yield (0, firebase_1.getDocs)(q);
            return querySnapshot.docs.map(doc => (Object.assign({ id: doc.id }, doc.data())));
        });
    },
    // Update application status
    updateStatus(id, status, reviewNotes) {
        return __awaiter(this, void 0, void 0, function* () {
            const docRef = (0, firebase_1.doc)(firebase_1.db, 'admissionApplications', id);
            yield (0, firebase_1.updateDoc)(docRef, {
                status,
                reviewNotes: reviewNotes || null,
                updatedAt: firebase_1.Timestamp.fromDate(new Date())
            });
        });
    },
    // Delete application
    delete(id) {
        return __awaiter(this, void 0, void 0, function* () {
            const docRef = (0, firebase_1.doc)(firebase_1.db, 'admissionApplications', id);
            yield (0, firebase_1.deleteDoc)(docRef);
        });
    }
};
