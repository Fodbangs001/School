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
exports.NewsService = void 0;
const firebase_1 = require("../config/firebase");
// News Service - CRUD operations for news articles
exports.NewsService = {
    // Create a new news article
    create(news) {
        return __awaiter(this, void 0, void 0, function* () {
            const now = new Date();
            const newsData = Object.assign(Object.assign({}, news), { publishedAt: news.isPublished ? firebase_1.Timestamp.fromDate(now) : null, createdAt: firebase_1.Timestamp.fromDate(now), updatedAt: firebase_1.Timestamp.fromDate(now) });
            const docRef = yield (0, firebase_1.addDoc)(firebase_1.collectionsRef.news, newsData);
            return docRef.id;
        });
    },
    // Get news by ID
    getById(id) {
        return __awaiter(this, void 0, void 0, function* () {
            const docRef = (0, firebase_1.doc)(firebase_1.db, 'news', id);
            const docSnap = yield (0, firebase_1.getDoc)(docRef);
            if (docSnap.exists()) {
                return Object.assign({ id: docSnap.id }, docSnap.data());
            }
            return null;
        });
    },
    // Get all news
    getAll() {
        return __awaiter(this, void 0, void 0, function* () {
            const q = (0, firebase_1.query)(firebase_1.collectionsRef.news, (0, firebase_1.orderBy)('createdAt', 'desc'));
            const querySnapshot = yield (0, firebase_1.getDocs)(q);
            return querySnapshot.docs.map(doc => (Object.assign({ id: doc.id }, doc.data())));
        });
    },
    // Get published news
    getPublished(limitCount) {
        return __awaiter(this, void 0, void 0, function* () {
            let q = (0, firebase_1.query)(firebase_1.collectionsRef.news, (0, firebase_1.where)('isPublished', '==', true), (0, firebase_1.orderBy)('publishedAt', 'desc'));
            if (limitCount) {
                q = (0, firebase_1.query)(q, (0, firebase_1.limit)(limitCount));
            }
            const querySnapshot = yield (0, firebase_1.getDocs)(q);
            return querySnapshot.docs.map(doc => (Object.assign({ id: doc.id }, doc.data())));
        });
    },
    // Get news by category
    getByCategory(category) {
        return __awaiter(this, void 0, void 0, function* () {
            const q = (0, firebase_1.query)(firebase_1.collectionsRef.news, (0, firebase_1.where)('category', '==', category), (0, firebase_1.where)('isPublished', '==', true), (0, firebase_1.orderBy)('publishedAt', 'desc'));
            const querySnapshot = yield (0, firebase_1.getDocs)(q);
            return querySnapshot.docs.map(doc => (Object.assign({ id: doc.id }, doc.data())));
        });
    },
    // Get latest news
    getLatest() {
        return __awaiter(this, arguments, void 0, function* (count = 5) {
            const q = (0, firebase_1.query)(firebase_1.collectionsRef.news, (0, firebase_1.where)('isPublished', '==', true), (0, firebase_1.orderBy)('publishedAt', 'desc'), (0, firebase_1.limit)(count));
            const querySnapshot = yield (0, firebase_1.getDocs)(q);
            return querySnapshot.docs.map(doc => (Object.assign({ id: doc.id }, doc.data())));
        });
    },
    // Update news
    update(id, data) {
        return __awaiter(this, void 0, void 0, function* () {
            const docRef = (0, firebase_1.doc)(firebase_1.db, 'news', id);
            const updateData = Object.assign(Object.assign({}, data), { updatedAt: firebase_1.Timestamp.fromDate(new Date()) });
            // If publishing for the first time
            if (data.isPublished) {
                const existing = yield this.getById(id);
                if (existing && !existing.isPublished) {
                    updateData.publishedAt = firebase_1.Timestamp.fromDate(new Date());
                }
            }
            yield (0, firebase_1.updateDoc)(docRef, updateData);
        });
    },
    // Delete news
    delete(id) {
        return __awaiter(this, void 0, void 0, function* () {
            const docRef = (0, firebase_1.doc)(firebase_1.db, 'news', id);
            yield (0, firebase_1.deleteDoc)(docRef);
        });
    },
    // Publish news
    publish(id) {
        return __awaiter(this, void 0, void 0, function* () {
            yield this.update(id, {
                isPublished: true
            });
        });
    },
    // Unpublish news
    unpublish(id) {
        return __awaiter(this, void 0, void 0, function* () {
            yield this.update(id, { isPublished: false });
        });
    }
};
exports.default = exports.NewsService;
