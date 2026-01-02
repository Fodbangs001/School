"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Timestamp = exports.limit = exports.orderBy = exports.where = exports.query = exports.deleteDoc = exports.updateDoc = exports.addDoc = exports.getDocs = exports.getDoc = exports.setDoc = exports.doc = exports.collection = exports.collectionsRef = exports.auth = exports.db = exports.app = void 0;
const app_1 = require("firebase/app");
const firestore_1 = require("firebase/firestore");
Object.defineProperty(exports, "collection", { enumerable: true, get: function () { return firestore_1.collection; } });
Object.defineProperty(exports, "doc", { enumerable: true, get: function () { return firestore_1.doc; } });
Object.defineProperty(exports, "setDoc", { enumerable: true, get: function () { return firestore_1.setDoc; } });
Object.defineProperty(exports, "getDoc", { enumerable: true, get: function () { return firestore_1.getDoc; } });
Object.defineProperty(exports, "getDocs", { enumerable: true, get: function () { return firestore_1.getDocs; } });
Object.defineProperty(exports, "addDoc", { enumerable: true, get: function () { return firestore_1.addDoc; } });
Object.defineProperty(exports, "updateDoc", { enumerable: true, get: function () { return firestore_1.updateDoc; } });
Object.defineProperty(exports, "deleteDoc", { enumerable: true, get: function () { return firestore_1.deleteDoc; } });
Object.defineProperty(exports, "query", { enumerable: true, get: function () { return firestore_1.query; } });
Object.defineProperty(exports, "where", { enumerable: true, get: function () { return firestore_1.where; } });
Object.defineProperty(exports, "orderBy", { enumerable: true, get: function () { return firestore_1.orderBy; } });
Object.defineProperty(exports, "limit", { enumerable: true, get: function () { return firestore_1.limit; } });
Object.defineProperty(exports, "Timestamp", { enumerable: true, get: function () { return firestore_1.Timestamp; } });
const auth_1 = require("firebase/auth");
// Firebase configuration - Kissy Municipal School
const firebaseConfig = {
    apiKey: process.env.FIREBASE_API_KEY || "AIzaSyAB0_y86ylq1Zw_G2GmnyNpdjPP8JQXqEI",
    authDomain: process.env.FIREBASE_AUTH_DOMAIN || "kissy-municipal-school.firebaseapp.com",
    projectId: process.env.FIREBASE_PROJECT_ID || "kissy-municipal-school",
    storageBucket: process.env.FIREBASE_STORAGE_BUCKET || "kissy-municipal-school.firebasestorage.app",
    messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID || "717077417476",
    appId: process.env.FIREBASE_APP_ID || "1:717077417476:web:014bda6f318117de206f51"
};
// Initialize Firebase
const app = (0, app_1.initializeApp)(firebaseConfig);
exports.app = app;
// Initialize Firestore
const db = (0, firestore_1.getFirestore)(app);
exports.db = db;
// Initialize Auth
const auth = (0, auth_1.getAuth)(app);
exports.auth = auth;
// Collection references
const collectionsRef = {
    students: (0, firestore_1.collection)(db, 'students'),
    teachers: (0, firestore_1.collection)(db, 'teachers'),
    users: (0, firestore_1.collection)(db, 'users'),
    news: (0, firestore_1.collection)(db, 'news'),
    events: (0, firestore_1.collection)(db, 'events'),
    announcements: (0, firestore_1.collection)(db, 'announcements'),
    courses: (0, firestore_1.collection)(db, 'courses'),
    grades: (0, firestore_1.collection)(db, 'grades'),
    assignments: (0, firestore_1.collection)(db, 'assignments'),
    attendance: (0, firestore_1.collection)(db, 'attendance'),
    contactMessages: (0, firestore_1.collection)(db, 'contactMessages'),
    admissionApplications: (0, firestore_1.collection)(db, 'admissionApplications'),
    gallery: (0, firestore_1.collection)(db, 'gallery')
};
exports.collectionsRef = collectionsRef;
