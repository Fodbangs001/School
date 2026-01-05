// Firebase Client-Side Configuration for Browser
// This file is used in the public HTML pages

// Firebase configuration - Kissy Municipal School
const firebaseConfig = {
    apiKey: "AIzaSyAB0_y86ylq1Zw_G2GmnyNpdjPP8JQXqEI",
    authDomain: "kissy-municipal-school.firebaseapp.com",
    projectId: "kissy-municipal-school",
    storageBucket: "kissy-municipal-school.firebasestorage.app",
    messagingSenderId: "717077417476",
    appId: "1:717077417476:web:014bda6f318117de206f51"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Initialize Firestore
const db = firebase.firestore();

// Initialize Auth
const auth = firebase.auth();

// ========================
// Student Portal Functions
// ========================

// Student Login
async function studentLogin(studentId, password) {
    try {
        console.log('Attempting student login for:', studentId);

        // First, find the student by student ID in users collection
        const usersRef = db.collection('users');
        const snapshot = await usersRef.where('referenceId', '==', studentId).get();

        if (snapshot.empty) {
            // Check if Firestore is accessible by trying to read students collection
            const studentsRef = db.collection('students');
            const studentsSnap = await studentsRef.where('studentId', '==', studentId).get();

            if (studentsSnap.empty) {
                throw new Error('Student ID not found. Please contact the school administration.');
            } else {
                throw new Error('Login credentials not created yet. Please contact admin to create your login access.');
            }
        }

        const userData = snapshot.docs[0].data();
        console.log('Found user, attempting auth...');

        // Login with email and password
        const userCredential = await auth.signInWithEmailAndPassword(userData.email, password);
        console.log('Auth successful');

        // Update last login
        await usersRef.doc(snapshot.docs[0].id).update({
            lastLogin: firebase.firestore.FieldValue.serverTimestamp()
        });

        // Store session
        sessionStorage.setItem('studentId', studentId);
        sessionStorage.setItem('userId', snapshot.docs[0].id);

        return { success: true, user: userCredential.user };
    } catch (error) {
        console.error('Login error:', error);
        throw error;
    }
}

// Student Logout
async function studentLogout() {
    try {
        await auth.signOut();
        sessionStorage.clear();
        window.location.href = 'student-portal.html';
    } catch (error) {
        console.error('Logout error:', error);
        throw error;
    }
}

// Get Student Data
async function getStudentData(studentId) {
    try {
        const studentsRef = db.collection('students');
        const snapshot = await studentsRef.where('studentId', '==', studentId).get();

        if (snapshot.empty) {
            return null;
        }

        return { id: snapshot.docs[0].id, ...snapshot.docs[0].data() };
    } catch (error) {
        console.error('Error fetching student data:', error);
        throw error;
    }
}

// Get Student Grades
async function getStudentGrades(studentId) {
    try {
        const gradesRef = db.collection('grades');
        const snapshot = await gradesRef.where('studentId', '==', studentId).get();

        return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
        console.error('Error fetching grades:', error);
        throw error;
    }
}

// Get Student Assignments
async function getStudentAssignments(courseIds) {
    try {
        const assignmentsRef = db.collection('assignments');
        const snapshot = await assignmentsRef.where('courseId', 'in', courseIds).get();

        return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
        console.error('Error fetching assignments:', error);
        throw error;
    }
}

// Get Student Attendance
async function getStudentAttendance(studentId) {
    try {
        const attendanceRef = db.collection('attendance');
        const snapshot = await attendanceRef
            .where('studentId', '==', studentId)
            .orderBy('date', 'desc')
            .limit(30)
            .get();

        return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
        console.error('Error fetching attendance:', error);
        throw error;
    }
}

// Get Announcements for Students
async function getStudentAnnouncements() {
    try {
        const announcementsRef = db.collection('announcements');
        const snapshot = await announcementsRef
            .where('isActive', '==', true)
            .where('targetAudience', 'in', ['all', 'students'])
            .orderBy('createdAt', 'desc')
            .limit(10)
            .get();

        return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
        console.error('Error fetching announcements:', error);
        throw error;
    }
}

// ========================
// Contact Form Functions
// ========================

async function submitContactForm(formData) {
    try {
        const contactRef = db.collection('contactMessages');
        await contactRef.add({
            name: formData.name,
            email: formData.email,
            phone: formData.phone || null,
            subject: formData.subject,
            message: formData.message,
            status: 'new',
            createdAt: firebase.firestore.FieldValue.serverTimestamp()
        });

        return { success: true, message: 'Your message has been sent successfully!' };
    } catch (error) {
        console.error('Error submitting contact form:', error);
        throw error;
    }
}

// ========================
// Admission Application Functions
// ========================

async function submitAdmissionApplication(formData) {
    try {
        // Generate application number
        const applicationsRef = db.collection('admissionApplications');
        const year = new Date().getFullYear();
        const countSnapshot = await applicationsRef.get();
        const nextNumber = countSnapshot.size + 1;
        const applicationNumber = `APP${year}${nextNumber.toString().padStart(5, '0')}`;

        await applicationsRef.add({
            ...formData,
            applicationNumber,
            dateOfBirth: firebase.firestore.Timestamp.fromDate(new Date(formData.dateOfBirth)),
            status: 'pending',
            createdAt: firebase.firestore.FieldValue.serverTimestamp(),
            updatedAt: firebase.firestore.FieldValue.serverTimestamp()
        });

        return {
            success: true,
            applicationNumber,
            message: `Application submitted successfully! Your application number is ${applicationNumber}`
        };
    } catch (error) {
        console.error('Error submitting application:', error);
        throw error;
    }
}

// Check application status
async function checkApplicationStatus(applicationNumber) {
    try {
        const applicationsRef = db.collection('admissionApplications');
        const snapshot = await applicationsRef
            .where('applicationNumber', '==', applicationNumber)
            .get();

        if (snapshot.empty) {
            return { found: false, message: 'Application not found' };
        }

        const application = snapshot.docs[0].data();
        return {
            found: true,
            status: application.status,
            applicantName: `${application.firstName} ${application.lastName}`,
            applyingForClass: application.applyingForClass,
            submittedAt: application.createdAt?.toDate()
        };
    } catch (error) {
        console.error('Error checking application status:', error);
        throw error;
    }
}

// ========================
// News & Events Functions
// ========================

async function getLatestNews(limitCount = 5) {
    try {
        const newsRef = db.collection('news');
        const snapshot = await newsRef
            .where('isPublished', '==', true)
            .orderBy('publishedAt', 'desc')
            .limit(limitCount)
            .get();

        return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
        console.error('Error fetching news:', error);
        throw error;
    }
}

async function getUpcomingEvents(limitCount = 5) {
    try {
        const eventsRef = db.collection('events');
        const now = firebase.firestore.Timestamp.now();
        const snapshot = await eventsRef
            .where('startDate', '>=', now)
            .orderBy('startDate', 'asc')
            .limit(limitCount)
            .get();

        return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
        console.error('Error fetching events:', error);
        throw error;
    }
}

// ========================
// Gallery Functions
// ========================

async function getGalleryImages(category = null, limitCount = 20) {
    try {
        const galleryRef = db.collection('gallery');
        let query = galleryRef.orderBy('createdAt', 'desc');

        if (category) {
            query = galleryRef.where('category', '==', category).orderBy('createdAt', 'desc');
        }

        const snapshot = await query.limit(limitCount).get();
        return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
        console.error('Error fetching gallery:', error);
        throw error;
    }
}

// ========================
// Auth State Observer
// ========================

auth.onAuthStateChanged((user) => {
    if (user) {
        console.log('User is signed in:', user.email);
        // Update UI for logged-in user
        updateUIForLoggedInUser(user);
    } else {
        console.log('User is signed out');
        // Update UI for logged-out user
        updateUIForLoggedOutUser();
    }
});

function updateUIForLoggedInUser(user) {
    // Override in specific pages
}

function updateUIForLoggedOutUser() {
    // Override in specific pages
}

// ========================
// Utility Functions
// ========================

function formatDate(timestamp) {
    if (!timestamp) return '';
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

function formatDateTime(timestamp) {
    if (!timestamp) return '';
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    return date.toLocaleString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

console.log('Firebase initialized successfully!');

