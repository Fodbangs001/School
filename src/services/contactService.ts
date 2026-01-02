import { db, collectionsRef, doc, getDoc, getDocs, addDoc, updateDoc, deleteDoc, query, where, orderBy, Timestamp } from '../config/firebase';
import { ContactMessage, AdmissionApplication } from '../models/types';

// Contact Message Service
export const ContactService = {
    // Create a new contact message
    async create(message: Omit<ContactMessage, 'id' | 'status' | 'createdAt'>): Promise<string> {
        const messageData = {
            ...message,
            status: 'new',
            createdAt: Timestamp.fromDate(new Date())
        };

        const docRef = await addDoc(collectionsRef.contactMessages, messageData);
        return docRef.id;
    },

    // Get message by ID
    async getById(id: string): Promise<ContactMessage | null> {
        const docRef = doc(db, 'contactMessages', id);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
            return { id: docSnap.id, ...docSnap.data() } as ContactMessage;
        }
        return null;
    },

    // Get all messages
    async getAll(): Promise<ContactMessage[]> {
        const q = query(collectionsRef.contactMessages, orderBy('createdAt', 'desc'));
        const querySnapshot = await getDocs(q);
        return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as ContactMessage));
    },

    // Get new messages
    async getNew(): Promise<ContactMessage[]> {
        const q = query(
            collectionsRef.contactMessages,
            where('status', '==', 'new'),
            orderBy('createdAt', 'desc')
        );
        const querySnapshot = await getDocs(q);
        return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as ContactMessage));
    },

    // Mark as read
    async markAsRead(id: string): Promise<void> {
        const docRef = doc(db, 'contactMessages', id);
        await updateDoc(docRef, { status: 'read' });
    },

    // Mark as replied
    async markAsReplied(id: string): Promise<void> {
        const docRef = doc(db, 'contactMessages', id);
        await updateDoc(docRef, {
            status: 'replied',
            repliedAt: Timestamp.fromDate(new Date())
        });
    },

    // Delete message
    async delete(id: string): Promise<void> {
        const docRef = doc(db, 'contactMessages', id);
        await deleteDoc(docRef);
    }
};

// Admission Application Service
export const AdmissionService = {
    // Create a new application
    async create(application: Omit<AdmissionApplication, 'id' | 'applicationNumber' | 'status' | 'createdAt' | 'updatedAt'>): Promise<string> {
        const now = new Date();
        const applicationNumber = await this.generateApplicationNumber();

        const applicationData = {
            ...application,
            applicationNumber,
            dateOfBirth: Timestamp.fromDate(new Date(application.dateOfBirth)),
            status: 'pending',
            createdAt: Timestamp.fromDate(now),
            updatedAt: Timestamp.fromDate(now)
        };

        const docRef = await addDoc(collectionsRef.admissionApplications, applicationData);
        return docRef.id;
    },

    // Generate application number
    async generateApplicationNumber(): Promise<string> {
        const year = new Date().getFullYear();
        const q = query(collectionsRef.admissionApplications, orderBy('createdAt', 'desc'));
        const querySnapshot = await getDocs(q);

        let nextNumber = 1;
        if (!querySnapshot.empty) {
            const lastApp = querySnapshot.docs[0].data();
            const lastNumber = parseInt(lastApp.applicationNumber.slice(-5));
            nextNumber = lastNumber + 1;
        }

        return `APP${year}${nextNumber.toString().padStart(5, '0')}`;
    },

    // Get application by ID
    async getById(id: string): Promise<AdmissionApplication | null> {
        const docRef = doc(db, 'admissionApplications', id);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
            return { id: docSnap.id, ...docSnap.data() } as AdmissionApplication;
        }
        return null;
    },

    // Get application by application number
    async getByApplicationNumber(applicationNumber: string): Promise<AdmissionApplication | null> {
        const q = query(collectionsRef.admissionApplications, where('applicationNumber', '==', applicationNumber));
        const querySnapshot = await getDocs(q);

        if (!querySnapshot.empty) {
            const doc = querySnapshot.docs[0];
            return { id: doc.id, ...doc.data() } as AdmissionApplication;
        }
        return null;
    },

    // Get all applications
    async getAll(): Promise<AdmissionApplication[]> {
        const q = query(collectionsRef.admissionApplications, orderBy('createdAt', 'desc'));
        const querySnapshot = await getDocs(q);
        return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as AdmissionApplication));
    },

    // Get applications by status
    async getByStatus(status: string): Promise<AdmissionApplication[]> {
        const q = query(
            collectionsRef.admissionApplications,
            where('status', '==', status),
            orderBy('createdAt', 'desc')
        );
        const querySnapshot = await getDocs(q);
        return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as AdmissionApplication));
    },

    // Update application status
    async updateStatus(id: string, status: string, reviewNotes?: string): Promise<void> {
        const docRef = doc(db, 'admissionApplications', id);
        await updateDoc(docRef, {
            status,
            reviewNotes: reviewNotes || null,
            updatedAt: Timestamp.fromDate(new Date())
        });
    },

    // Delete application
    async delete(id: string): Promise<void> {
        const docRef = doc(db, 'admissionApplications', id);
        await deleteDoc(docRef);
    }
};

export { ContactService as default };

