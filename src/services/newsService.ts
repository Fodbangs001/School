import { db, collectionsRef, doc, getDoc, getDocs, addDoc, updateDoc, deleteDoc, query, where, orderBy, limit, Timestamp } from '../config/firebase';
import { News } from '../models/types';

// News Service - CRUD operations for news articles

export const NewsService = {
    // Create a new news article
    async create(news: Omit<News, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
        const now = new Date();
        const newsData = {
            ...news,
            publishedAt: news.isPublished ? Timestamp.fromDate(now) : null,
            createdAt: Timestamp.fromDate(now),
            updatedAt: Timestamp.fromDate(now)
        };

        const docRef = await addDoc(collectionsRef.news, newsData);
        return docRef.id;
    },

    // Get news by ID
    async getById(id: string): Promise<News | null> {
        const docRef = doc(db, 'news', id);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
            return { id: docSnap.id, ...docSnap.data() } as News;
        }
        return null;
    },

    // Get all news
    async getAll(): Promise<News[]> {
        const q = query(collectionsRef.news, orderBy('createdAt', 'desc'));
        const querySnapshot = await getDocs(q);
        return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as News));
    },

    // Get published news
    async getPublished(limitCount?: number): Promise<News[]> {
        let q = query(
            collectionsRef.news,
            where('isPublished', '==', true),
            orderBy('publishedAt', 'desc')
        );

        if (limitCount) {
            q = query(q, limit(limitCount));
        }

        const querySnapshot = await getDocs(q);
        return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as News));
    },

    // Get news by category
    async getByCategory(category: string): Promise<News[]> {
        const q = query(
            collectionsRef.news,
            where('category', '==', category),
            where('isPublished', '==', true),
            orderBy('publishedAt', 'desc')
        );
        const querySnapshot = await getDocs(q);
        return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as News));
    },

    // Get latest news
    async getLatest(count: number = 5): Promise<News[]> {
        const q = query(
            collectionsRef.news,
            where('isPublished', '==', true),
            orderBy('publishedAt', 'desc'),
            limit(count)
        );
        const querySnapshot = await getDocs(q);
        return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as News));
    },

    // Update news
    async update(id: string, data: Partial<News>): Promise<void> {
        const docRef = doc(db, 'news', id);
        const updateData: any = {
            ...data,
            updatedAt: Timestamp.fromDate(new Date())
        };

        // If publishing for the first time
        if (data.isPublished) {
            const existing = await this.getById(id);
            if (existing && !existing.isPublished) {
                updateData.publishedAt = Timestamp.fromDate(new Date());
            }
        }

        await updateDoc(docRef, updateData);
    },

    // Delete news
    async delete(id: string): Promise<void> {
        const docRef = doc(db, 'news', id);
        await deleteDoc(docRef);
    },

    // Publish news
    async publish(id: string): Promise<void> {
        await this.update(id, {
            isPublished: true
        });
    },

    // Unpublish news
    async unpublish(id: string): Promise<void> {
        await this.update(id, { isPublished: false });
    }
};

export default NewsService;

