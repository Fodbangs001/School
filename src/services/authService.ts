import { db, collectionsRef, doc, getDoc, getDocs, addDoc, updateDoc, deleteDoc, query, where, orderBy, Timestamp } from '../config/firebase';
import { User } from '../models/types';
import { getAuth, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, sendPasswordResetEmail } from 'firebase/auth';

const auth = getAuth();

// Authentication Service - User authentication and management

export const AuthService = {
    // Register a new user
    async register(email: string, password: string, role: User['role'], referenceId: string): Promise<string> {
        // Create Firebase Auth user
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const uid = userCredential.user.uid;

        // Create user document in Firestore
        const now = new Date();
        const userData = {
            email,
            role,
            referenceId,
            isActive: true,
            createdAt: Timestamp.fromDate(now),
            updatedAt: Timestamp.fromDate(now)
        };

        await addDoc(collectionsRef.users, { ...userData, authUid: uid });

        return uid;
    },

    // Login user
    async login(email: string, password: string): Promise<{ uid: string; user: User | null }> {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        const uid = userCredential.user.uid;

        // Get user data from Firestore
        const q = query(collectionsRef.users, where('authUid', '==', uid));
        const querySnapshot = await getDocs(q);

        let userData: User | null = null;
        if (!querySnapshot.empty) {
            const userDoc = querySnapshot.docs[0];
            userData = { id: userDoc.id, ...userDoc.data() } as User;

            // Update last login
            await updateDoc(doc(db, 'users', userDoc.id), {
                lastLogin: Timestamp.fromDate(new Date())
            });
        }

        return { uid, user: userData };
    },

    // Logout user
    async logout(): Promise<void> {
        await signOut(auth);
    },

    // Send password reset email
    async resetPassword(email: string): Promise<void> {
        await sendPasswordResetEmail(auth, email);
    },

    // Get current user
    getCurrentUser() {
        return auth.currentUser;
    },

    // Get user by email
    async getUserByEmail(email: string): Promise<User | null> {
        const q = query(collectionsRef.users, where('email', '==', email));
        const querySnapshot = await getDocs(q);

        if (!querySnapshot.empty) {
            const userDoc = querySnapshot.docs[0];
            return { id: userDoc.id, ...userDoc.data() } as User;
        }
        return null;
    },

    // Get user by reference ID (student ID or employee ID)
    async getUserByReferenceId(referenceId: string): Promise<User | null> {
        const q = query(collectionsRef.users, where('referenceId', '==', referenceId));
        const querySnapshot = await getDocs(q);

        if (!querySnapshot.empty) {
            const userDoc = querySnapshot.docs[0];
            return { id: userDoc.id, ...userDoc.data() } as User;
        }
        return null;
    },

    // Update user status
    async updateUserStatus(id: string, isActive: boolean): Promise<void> {
        const docRef = doc(db, 'users', id);
        await updateDoc(docRef, {
            isActive,
            updatedAt: Timestamp.fromDate(new Date())
        });
    },

    // Delete user
    async deleteUser(id: string): Promise<void> {
        const docRef = doc(db, 'users', id);
        await deleteDoc(docRef);
    }
};

export default AuthService;

