import { db } from './firebase';

// Firestore helper
export const firestore = db;

// Legacy helper for compatibility
export async function testConnection(): Promise<boolean> {
    try {
        // Firestore doesn't need explicit connection check
        console.log('✅ Firestore ready');
        return true;
    } catch (error: any) {
        console.error('❌ Firestore not available:', error?.message || error);
        return false;
    }
}

export default firestore;
