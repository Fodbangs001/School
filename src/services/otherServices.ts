import { db, collectionsRef, doc, getDoc, getDocs, addDoc, updateDoc, deleteDoc, query, where, orderBy, limit, Timestamp } from '../config/firebase';
import { Event, Announcement, Course, Assignment, Attendance, GalleryItem } from '../models/types';

// Event Service
export const EventService = {
    async create(event: Omit<Event, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
        const now = new Date();
        const eventData = {
            ...event,
            startDate: Timestamp.fromDate(new Date(event.startDate)),
            endDate: Timestamp.fromDate(new Date(event.endDate)),
            createdAt: Timestamp.fromDate(now),
            updatedAt: Timestamp.fromDate(now)
        };
        const docRef = await addDoc(collectionsRef.events, eventData);
        return docRef.id;
    },

    async getById(id: string): Promise<Event | null> {
        const docRef = doc(db, 'events', id);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
            return { id: docSnap.id, ...docSnap.data() } as Event;
        }
        return null;
    },

    async getAll(): Promise<Event[]> {
        const q = query(collectionsRef.events, orderBy('startDate', 'asc'));
        const querySnapshot = await getDocs(q);
        return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Event));
    },

    async getUpcoming(limitCount: number = 10): Promise<Event[]> {
        const now = Timestamp.fromDate(new Date());
        const q = query(
            collectionsRef.events,
            where('startDate', '>=', now),
            orderBy('startDate', 'asc'),
            limit(limitCount)
        );
        const querySnapshot = await getDocs(q);
        return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Event));
    },

    async update(id: string, data: Partial<Event>): Promise<void> {
        const docRef = doc(db, 'events', id);
        await updateDoc(docRef, { ...data, updatedAt: Timestamp.fromDate(new Date()) });
    },

    async delete(id: string): Promise<void> {
        const docRef = doc(db, 'events', id);
        await deleteDoc(docRef);
    }
};

// Announcement Service
export const AnnouncementService = {
    async create(announcement: Omit<Announcement, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
        const now = new Date();
        const announcementData = {
            ...announcement,
            expiresAt: announcement.expiresAt ? Timestamp.fromDate(new Date(announcement.expiresAt)) : null,
            createdAt: Timestamp.fromDate(now),
            updatedAt: Timestamp.fromDate(now)
        };
        const docRef = await addDoc(collectionsRef.announcements, announcementData);
        return docRef.id;
    },

    async getById(id: string): Promise<Announcement | null> {
        const docRef = doc(db, 'announcements', id);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
            return { id: docSnap.id, ...docSnap.data() } as Announcement;
        }
        return null;
    },

    async getActive(): Promise<Announcement[]> {
        const q = query(
            collectionsRef.announcements,
            where('isActive', '==', true),
            orderBy('createdAt', 'desc')
        );
        const querySnapshot = await getDocs(q);
        return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Announcement));
    },

    async getByAudience(audience: string): Promise<Announcement[]> {
        const q = query(
            collectionsRef.announcements,
            where('isActive', '==', true),
            where('targetAudience', 'in', ['all', audience]),
            orderBy('createdAt', 'desc')
        );
        const querySnapshot = await getDocs(q);
        return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Announcement));
    },

    async update(id: string, data: Partial<Announcement>): Promise<void> {
        const docRef = doc(db, 'announcements', id);
        await updateDoc(docRef, { ...data, updatedAt: Timestamp.fromDate(new Date()) });
    },

    async delete(id: string): Promise<void> {
        const docRef = doc(db, 'announcements', id);
        await deleteDoc(docRef);
    }
};

// Course Service
export const CourseService = {
    async create(course: Omit<Course, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
        const now = new Date();
        const courseData = {
            ...course,
            createdAt: Timestamp.fromDate(now),
            updatedAt: Timestamp.fromDate(now)
        };
        const docRef = await addDoc(collectionsRef.courses, courseData);
        return docRef.id;
    },

    async getById(id: string): Promise<Course | null> {
        const docRef = doc(db, 'courses', id);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
            return { id: docSnap.id, ...docSnap.data() } as Course;
        }
        return null;
    },

    async getAll(): Promise<Course[]> {
        const querySnapshot = await getDocs(collectionsRef.courses);
        return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Course));
    },

    async getByTeacher(teacherId: string): Promise<Course[]> {
        const q = query(collectionsRef.courses, where('teacherId', '==', teacherId));
        const querySnapshot = await getDocs(q);
        return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Course));
    },

    async getByClass(className: string): Promise<Course[]> {
        const q = query(collectionsRef.courses, where('class', '==', className));
        const querySnapshot = await getDocs(q);
        return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Course));
    },

    async update(id: string, data: Partial<Course>): Promise<void> {
        const docRef = doc(db, 'courses', id);
        await updateDoc(docRef, { ...data, updatedAt: Timestamp.fromDate(new Date()) });
    },

    async delete(id: string): Promise<void> {
        const docRef = doc(db, 'courses', id);
        await deleteDoc(docRef);
    }
};

// Assignment Service
export const AssignmentService = {
    async create(assignment: Omit<Assignment, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
        const now = new Date();
        const assignmentData = {
            ...assignment,
            dueDate: Timestamp.fromDate(new Date(assignment.dueDate)),
            submissions: [],
            createdAt: Timestamp.fromDate(now),
            updatedAt: Timestamp.fromDate(now)
        };
        const docRef = await addDoc(collectionsRef.assignments, assignmentData);
        return docRef.id;
    },

    async getById(id: string): Promise<Assignment | null> {
        const docRef = doc(db, 'assignments', id);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
            return { id: docSnap.id, ...docSnap.data() } as Assignment;
        }
        return null;
    },

    async getByCourse(courseId: string): Promise<Assignment[]> {
        const q = query(collectionsRef.assignments, where('courseId', '==', courseId), orderBy('dueDate', 'asc'));
        const querySnapshot = await getDocs(q);
        return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Assignment));
    },

    async update(id: string, data: Partial<Assignment>): Promise<void> {
        const docRef = doc(db, 'assignments', id);
        await updateDoc(docRef, { ...data, updatedAt: Timestamp.fromDate(new Date()) });
    },

    async delete(id: string): Promise<void> {
        const docRef = doc(db, 'assignments', id);
        await deleteDoc(docRef);
    }
};

// Attendance Service
export const AttendanceService = {
    async create(attendance: Omit<Attendance, 'id' | 'createdAt'>): Promise<string> {
        const attendanceData = {
            ...attendance,
            date: Timestamp.fromDate(new Date(attendance.date)),
            createdAt: Timestamp.fromDate(new Date())
        };
        const docRef = await addDoc(collectionsRef.attendance, attendanceData);
        return docRef.id;
    },

    async getByStudent(studentId: string): Promise<Attendance[]> {
        const q = query(collectionsRef.attendance, where('studentId', '==', studentId), orderBy('date', 'desc'));
        const querySnapshot = await getDocs(q);
        return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Attendance));
    },

    async getByCourseAndDate(courseId: string, date: Date): Promise<Attendance[]> {
        const startOfDay = new Date(date);
        startOfDay.setHours(0, 0, 0, 0);
        const endOfDay = new Date(date);
        endOfDay.setHours(23, 59, 59, 999);

        const q = query(
            collectionsRef.attendance,
            where('courseId', '==', courseId),
            where('date', '>=', Timestamp.fromDate(startOfDay)),
            where('date', '<=', Timestamp.fromDate(endOfDay))
        );
        const querySnapshot = await getDocs(q);
        return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Attendance));
    },

    async update(id: string, data: Partial<Attendance>): Promise<void> {
        const docRef = doc(db, 'attendance', id);
        await updateDoc(docRef, data);
    },

    async delete(id: string): Promise<void> {
        const docRef = doc(db, 'attendance', id);
        await deleteDoc(docRef);
    }
};

// Gallery Service
export const GalleryService = {
    async create(item: Omit<GalleryItem, 'id' | 'createdAt'>): Promise<string> {
        const itemData = {
            ...item,
            createdAt: Timestamp.fromDate(new Date())
        };
        const docRef = await addDoc(collectionsRef.gallery, itemData);
        return docRef.id;
    },

    async getById(id: string): Promise<GalleryItem | null> {
        const docRef = doc(db, 'gallery', id);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
            return { id: docSnap.id, ...docSnap.data() } as GalleryItem;
        }
        return null;
    },

    async getAll(): Promise<GalleryItem[]> {
        const q = query(collectionsRef.gallery, orderBy('createdAt', 'desc'));
        const querySnapshot = await getDocs(q);
        return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as GalleryItem));
    },

    async getByCategory(category: string): Promise<GalleryItem[]> {
        const q = query(collectionsRef.gallery, where('category', '==', category), orderBy('createdAt', 'desc'));
        const querySnapshot = await getDocs(q);
        return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as GalleryItem));
    },

    async getFeatured(): Promise<GalleryItem[]> {
        const q = query(collectionsRef.gallery, where('isFeatured', '==', true), orderBy('createdAt', 'desc'));
        const querySnapshot = await getDocs(q);
        return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as GalleryItem));
    },

    async update(id: string, data: Partial<GalleryItem>): Promise<void> {
        const docRef = doc(db, 'gallery', id);
        await updateDoc(docRef, data);
    },

    async delete(id: string): Promise<void> {
        const docRef = doc(db, 'gallery', id);
        await deleteDoc(docRef);
    }
};

