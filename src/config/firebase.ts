import { initializeApp } from 'firebase/app';
import { getFirestore, collection, doc, setDoc, getDoc, getDocs, addDoc, updateDoc, deleteDoc, query, where, orderBy, limit, Timestamp } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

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
const app = initializeApp(firebaseConfig);

// Initialize Firestore (for optional real-time data)
const db = getFirestore(app);

// Initialize Auth (for login/authentication)
const auth = getAuth(app);

// Collection references
const collectionsRef = {
    users: collection(db, 'users'),
    announcements: collection(db, 'announcements'),
    news: collection(db, 'news'),
    events: collection(db, 'events')
};

export {
    app,
    db,
    auth,
    collectionsRef,
    collection,
    doc,
    setDoc,
    getDoc,
    getDocs,
    addDoc,
    updateDoc,
    deleteDoc,
    query,
    where,
    orderBy,
    limit,
    Timestamp
};

