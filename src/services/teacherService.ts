import { db, collectionsRef, doc, setDoc, getDoc, getDocs, addDoc, updateDoc, deleteDoc, query, where, orderBy, Timestamp } from '../config/firebase';
import { Teacher } from '../models/types';

// Teacher Service - CRUD operations for teachers

export const TeacherService = {
    // Create a new teacher
    async create(teacher: Omit<Teacher, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
        const now = new Date();
        const teacherData = {
            ...teacher,
            dateOfBirth: Timestamp.fromDate(new Date(teacher.dateOfBirth)),
            joinDate: Timestamp.fromDate(new Date(teacher.joinDate)),
            createdAt: Timestamp.fromDate(now),
            updatedAt: Timestamp.fromDate(now)
        };

        const docRef = await addDoc(collectionsRef.teachers, teacherData);
        return docRef.id;
    },

    // Get teacher by ID
    async getById(id: string): Promise<Teacher | null> {
        const docRef = doc(db, 'teachers', id);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
            return { id: docSnap.id, ...docSnap.data() } as Teacher;
        }
        return null;
    },

    // Get teacher by employee ID
    async getByEmployeeId(employeeId: string): Promise<Teacher | null> {
        const q = query(collectionsRef.teachers, where('employeeId', '==', employeeId));
        const querySnapshot = await getDocs(q);

        if (!querySnapshot.empty) {
            const doc = querySnapshot.docs[0];
            return { id: doc.id, ...doc.data() } as Teacher;
        }
        return null;
    },

    // Get all teachers
    async getAll(): Promise<Teacher[]> {
        const querySnapshot = await getDocs(collectionsRef.teachers);
        return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Teacher));
    },

    // Get teachers by department
    async getByDepartment(department: string): Promise<Teacher[]> {
        const q = query(collectionsRef.teachers, where('department', '==', department));
        const querySnapshot = await getDocs(q);
        return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Teacher));
    },

    // Get active teachers
    async getActive(): Promise<Teacher[]> {
        const q = query(collectionsRef.teachers, where('status', '==', 'active'));
        const querySnapshot = await getDocs(q);
        return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Teacher));
    },

    // Update teacher
    async update(id: string, data: Partial<Teacher>): Promise<void> {
        const docRef = doc(db, 'teachers', id);
        await updateDoc(docRef, {
            ...data,
            updatedAt: Timestamp.fromDate(new Date())
        });
    },

    // Delete teacher
    async delete(id: string): Promise<void> {
        const docRef = doc(db, 'teachers', id);
        await deleteDoc(docRef);
    },

    // Generate new employee ID
    async generateEmployeeId(): Promise<string> {
        const year = new Date().getFullYear();
        const q = query(collectionsRef.teachers, orderBy('createdAt', 'desc'));
        const querySnapshot = await getDocs(q);

        let nextNumber = 1;
        if (!querySnapshot.empty) {
            const lastTeacher = querySnapshot.docs[0].data();
            const lastId = lastTeacher.employeeId;
            const lastNumber = parseInt(lastId.slice(-4));
            nextNumber = lastNumber + 1;
        }

        return `TCH${year}${nextNumber.toString().padStart(4, '0')}`;
    }
};

export default TeacherService;

