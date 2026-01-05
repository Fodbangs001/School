import { Router, Request, Response } from 'express';
import { db, getDocs, addDoc, updateDoc, deleteDoc, doc, query, where, orderBy, Timestamp, collection } from '../config/firebase';

const router = Router();

// Get all students
router.get('/', async (req: Request, res: Response) => {
    try {
        const snapshot = await getDocs(collection(db, 'students'));
        const students = snapshot.docs.map(d => ({ id: d.id, ...d.data() as object }));
        res.json(students);
    } catch (error) {
        console.error('Error fetching students:', error);
        res.json([]);
    }
});

// Get student by ID
router.get('/:id', async (req: Request, res: Response) => {
    try {
        const q = query(collection(db, 'students'), where('studentId', '==', req.params.id.toUpperCase()));
        const snapshot = await getDocs(q);

        if (snapshot.empty) {
            return res.status(404).json({ error: 'Student not found' });
        }

        const student = { id: snapshot.docs[0].id, ...snapshot.docs[0].data() as object };
        res.json(student);
    } catch (error) {
        console.error('Error fetching student:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Add new student
router.post('/', async (req: Request, res: Response) => {
    try {
        const studentData = req.body;

        // Generate student ID
        const year = new Date().getFullYear();
        const snapshot = await getDocs(collection(db, 'students'));
        const count = snapshot.size + 1;
        const studentId = `STU${year}${String(count).padStart(4, '0')}`;

        const docRef = await addDoc(collection(db, 'students'), {
            ...studentData,
            studentId,
            status: 'active',
            createdAt: Timestamp.now(),
            updatedAt: Timestamp.now()
        });

        res.json({ success: true, id: docRef.id, studentId });
    } catch (error) {
        console.error('Error adding student:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Update student
router.put('/:id', async (req: Request, res: Response) => {
    try {
        const studentData = req.body;
        const docRef = doc(db, 'students', req.params.id);

        await updateDoc(docRef, {
            ...studentData,
            updatedAt: Timestamp.now()
        });

        res.json({ success: true });
    } catch (error) {
        console.error('Error updating student:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Delete student
router.delete('/:id', async (req: Request, res: Response) => {
    try {
        const docRef = doc(db, 'students', req.params.id);
        await deleteDoc(docRef);
        res.json({ success: true });
    } catch (error) {
        console.error('Error deleting student:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Get students by class
router.get('/class/:className', async (req: Request, res: Response) => {
    try {
        const q = query(collection(db, 'students'), where('class', '==', req.params.className));
        const snapshot = await getDocs(q);
        const students = snapshot.docs.map(d => ({ id: d.id, ...d.data() as object }));
        res.json(students);
    } catch (error) {
        console.error('Error fetching students by class:', error);
        res.json([]);
    }
});

export default router;
