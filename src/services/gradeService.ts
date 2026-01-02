import { db, collectionsRef, doc, getDoc, getDocs, addDoc, updateDoc, deleteDoc, query, where, orderBy, Timestamp } from '../config/firebase';
import { Grade } from '../models/types';

// Grade Service - CRUD operations for student grades

export const GradeService = {
    // Create a new grade entry
    async create(grade: Omit<Grade, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
        const now = new Date();

        // Calculate total score and grade
        const totalScore = grade.continuousAssessment + grade.examScore;
        const letterGrade = this.calculateGrade(totalScore);

        const gradeData = {
            ...grade,
            totalScore,
            grade: letterGrade,
            createdAt: Timestamp.fromDate(now),
            updatedAt: Timestamp.fromDate(now)
        };

        const docRef = await addDoc(collectionsRef.grades, gradeData);
        return docRef.id;
    },

    // Calculate letter grade from score
    calculateGrade(score: number): string {
        if (score >= 90) return 'A+';
        if (score >= 80) return 'A';
        if (score >= 70) return 'B';
        if (score >= 60) return 'C';
        if (score >= 50) return 'D';
        if (score >= 40) return 'E';
        return 'F';
    },

    // Get grade by ID
    async getById(id: string): Promise<Grade | null> {
        const docRef = doc(db, 'grades', id);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
            return { id: docSnap.id, ...docSnap.data() } as Grade;
        }
        return null;
    },

    // Get all grades for a student
    async getByStudent(studentId: string): Promise<Grade[]> {
        const q = query(collectionsRef.grades, where('studentId', '==', studentId));
        const querySnapshot = await getDocs(q);
        return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Grade));
    },

    // Get grades for a student by term
    async getByStudentAndTerm(studentId: string, term: string, academicYear: string): Promise<Grade[]> {
        const q = query(
            collectionsRef.grades,
            where('studentId', '==', studentId),
            where('term', '==', term),
            where('academicYear', '==', academicYear)
        );
        const querySnapshot = await getDocs(q);
        return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Grade));
    },

    // Get grades for a course
    async getByCourse(courseId: string): Promise<Grade[]> {
        const q = query(collectionsRef.grades, where('courseId', '==', courseId));
        const querySnapshot = await getDocs(q);
        return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Grade));
    },

    // Get grades for a course by term
    async getByCourseAndTerm(courseId: string, term: string, academicYear: string): Promise<Grade[]> {
        const q = query(
            collectionsRef.grades,
            where('courseId', '==', courseId),
            where('term', '==', term),
            where('academicYear', '==', academicYear)
        );
        const querySnapshot = await getDocs(q);
        return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Grade));
    },

    // Update grade
    async update(id: string, data: Partial<Grade>): Promise<void> {
        const docRef = doc(db, 'grades', id);

        const updateData: any = {
            ...data,
            updatedAt: Timestamp.fromDate(new Date())
        };

        // Recalculate total and grade if scores changed
        if (data.continuousAssessment !== undefined || data.examScore !== undefined) {
            const existing = await this.getById(id);
            if (existing) {
                const ca = data.continuousAssessment ?? existing.continuousAssessment;
                const exam = data.examScore ?? existing.examScore;
                updateData.totalScore = ca + exam;
                updateData.grade = this.calculateGrade(updateData.totalScore);
            }
        }

        await updateDoc(docRef, updateData);
    },

    // Delete grade
    async delete(id: string): Promise<void> {
        const docRef = doc(db, 'grades', id);
        await deleteDoc(docRef);
    },

    // Calculate student GPA for a term
    async calculateTermGPA(studentId: string, term: string, academicYear: string): Promise<number> {
        const grades = await this.getByStudentAndTerm(studentId, term, academicYear);

        if (grades.length === 0) return 0;

        const totalScore = grades.reduce((sum, grade) => sum + grade.totalScore, 0);
        return totalScore / grades.length;
    }
};

export default GradeService;

