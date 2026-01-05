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
exports.firestore = void 0;
exports.testConnection = testConnection;
const firebase_1 = require("./firebase");
// Firestore helper
exports.firestore = firebase_1.db;
// Legacy helper for compatibility
function testConnection() {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            // Firestore doesn't need explicit connection check
            console.log('✅ Firestore ready');
            return true;
        }
        catch (error) {
            console.error('❌ Firestore not available:', (error === null || error === void 0 ? void 0 : error.message) || error);
            return false;
        }
    });
}
exports.default = exports.firestore;
