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
exports.AuthService = void 0;
const firebase_1 = require("../config/firebase");
const auth_1 = require("firebase/auth");
const auth = (0, auth_1.getAuth)();
// Authentication Service - User authentication and management
exports.AuthService = {
    // Register a new user
    register(email, password, role, referenceId) {
        return __awaiter(this, void 0, void 0, function* () {
            // Create Firebase Auth user
            const userCredential = yield (0, auth_1.createUserWithEmailAndPassword)(auth, email, password);
            const uid = userCredential.user.uid;
            // Create user document in Firestore
            const now = new Date();
            const userData = {
                email,
                role,
                referenceId,
                isActive: true,
                createdAt: firebase_1.Timestamp.fromDate(now),
                updatedAt: firebase_1.Timestamp.fromDate(now)
            };
            yield (0, firebase_1.addDoc)(firebase_1.collectionsRef.users, Object.assign(Object.assign({}, userData), { authUid: uid }));
            return uid;
        });
    },
    // Login user
    login(email, password) {
        return __awaiter(this, void 0, void 0, function* () {
            const userCredential = yield (0, auth_1.signInWithEmailAndPassword)(auth, email, password);
            const uid = userCredential.user.uid;
            // Get user data from Firestore
            const q = (0, firebase_1.query)(firebase_1.collectionsRef.users, (0, firebase_1.where)('authUid', '==', uid));
            const querySnapshot = yield (0, firebase_1.getDocs)(q);
            let userData = null;
            if (!querySnapshot.empty) {
                const userDoc = querySnapshot.docs[0];
                userData = Object.assign({ id: userDoc.id }, userDoc.data());
                // Update last login
                yield (0, firebase_1.updateDoc)((0, firebase_1.doc)(firebase_1.db, 'users', userDoc.id), {
                    lastLogin: firebase_1.Timestamp.fromDate(new Date())
                });
            }
            return { uid, user: userData };
        });
    },
    // Logout user
    logout() {
        return __awaiter(this, void 0, void 0, function* () {
            yield (0, auth_1.signOut)(auth);
        });
    },
    // Send password reset email
    resetPassword(email) {
        return __awaiter(this, void 0, void 0, function* () {
            yield (0, auth_1.sendPasswordResetEmail)(auth, email);
        });
    },
    // Get current user
    getCurrentUser() {
        return auth.currentUser;
    },
    // Get user by email
    getUserByEmail(email) {
        return __awaiter(this, void 0, void 0, function* () {
            const q = (0, firebase_1.query)(firebase_1.collectionsRef.users, (0, firebase_1.where)('email', '==', email));
            const querySnapshot = yield (0, firebase_1.getDocs)(q);
            if (!querySnapshot.empty) {
                const userDoc = querySnapshot.docs[0];
                return Object.assign({ id: userDoc.id }, userDoc.data());
            }
            return null;
        });
    },
    // Get user by reference ID (student ID or employee ID)
    getUserByReferenceId(referenceId) {
        return __awaiter(this, void 0, void 0, function* () {
            const q = (0, firebase_1.query)(firebase_1.collectionsRef.users, (0, firebase_1.where)('referenceId', '==', referenceId));
            const querySnapshot = yield (0, firebase_1.getDocs)(q);
            if (!querySnapshot.empty) {
                const userDoc = querySnapshot.docs[0];
                return Object.assign({ id: userDoc.id }, userDoc.data());
            }
            return null;
        });
    },
    // Update user status
    updateUserStatus(id, isActive) {
        return __awaiter(this, void 0, void 0, function* () {
            const docRef = (0, firebase_1.doc)(firebase_1.db, 'users', id);
            yield (0, firebase_1.updateDoc)(docRef, {
                isActive,
                updatedAt: firebase_1.Timestamp.fromDate(new Date())
            });
        });
    },
    // Delete user
    deleteUser(id) {
        return __awaiter(this, void 0, void 0, function* () {
            const docRef = (0, firebase_1.doc)(firebase_1.db, 'users', id);
            yield (0, firebase_1.deleteDoc)(docRef);
        });
    }
};
exports.default = exports.AuthService;
