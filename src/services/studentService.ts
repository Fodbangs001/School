import { db, collectionsRef, doc, setDoc, getDoc, getDocs, addDoc, updateDoc, deleteDoc, query, where, orderBy, Timestamp } from '../config/firebase';
import { Student } from '../models/types';

// Student Service - CRUD operations for students

export const StudentService = {
    // Create a new student
    async create(student: Omit<Student, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
        const now = new Date();
        const studentData = {
            ...student,
            dateOfBirth: Timestamp.fromDate(new Date(student.dateOfBirth)),
            enrollmentDate: Timestamp.fromDate(new Date(student.enrollmentDate)),
            createdAt: Timestamp.fromDate(now),
            updatedAt: Timestamp.fromDate(now)
        };

        const docRef = await addDoc(collectionsRef.students, studentData);
        return docRef.id;
    },

    // Get student by ID
    async getById(id: string): Promise<Student | null> {
        const docRef = doc(db, 'students', id);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
            return { id: docSnap.id, ...docSnap.data() } as Student;
        }
        return null;
    },

    // Get student by student ID (e.g., "STU2024001")
    async getByStudentId(studentId: string): Promise<Student | null> {
        const q = query(collectionsRef.students, where('studentId', '==', studentId));
        const querySnapshot = await getDocs(q);

        if (!querySnapshot.empty) {
            const doc = querySnapshot.docs[0];
            return { id: doc.id, ...doc.data() } as Student;
        }
        return null;
    },

    // Get all students
    async getAll(): Promise<Student[]> {
        const querySnapshot = await getDocs(collectionsRef.students);
        return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Student));
    },

    // Get students by class
    async getByClass(className: string): Promise<Student[]> {
        const q = query(collectionsRef.students, where('class', '==', className), orderBy('lastName'));
        const querySnapshot = await getDocs(q);
        return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Student));
    },

    // Get students by stream
    async getByStream(stream: string): Promise<Student[]> {
        const q = query(collectionsRef.students, where('stream', '==', stream));
        const querySnapshot = await getDocs(q);
        return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Student));
    },

    // Get active students
    async getActive(): Promise<Student[]> {
        const q = query(collectionsRef.students, where('status', '==', 'active'));
        const querySnapshot = await getDocs(q);
        return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Student));
    },

    // Update student
    async update(id: string, data: Partial<Student>): Promise<void> {
        const docRef = doc(db, 'students', id);
        await updateDoc(docRef, {
            ...data,
            updatedAt: Timestamp.fromDate(new Date())
        });
    },

    // Delete student
    async delete(id: string): Promise<void> {
        const docRef = doc(db, 'students', id);
        await deleteDoc(docRef);
    },

    // Generate new student ID
    async generateStudentId(): Promise<string> {
        const year = new Date().getFullYear();
        const q = query(collectionsRef.students, orderBy('createdAt', 'desc'));
        const querySnapshot = await getDocs(q);

        let nextNumber = 1;
        if (!querySnapshot.empty) {
            const lastStudent = querySnapshot.docs[0].data();
            const lastId = lastStudent.studentId;
            const lastNumber = parseInt(lastId.slice(-4));
            nextNumber = lastNumber + 1;
        }

        return `STU${year}${nextNumber.toString().padStart(4, '0')}`;
    }
};

export default StudentService;

