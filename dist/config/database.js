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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.testConnection = testConnection;
const promise_1 = __importDefault(require("mysql2/promise"));
// MySQL Database Configuration
// For local development, install MySQL locally or use the Hostinger remote connection
const pool = promise_1.default.createPool({
    host: process.env.DB_HOST || '127.0.0.1',
    user: process.env.DB_USER || 'u689593173_bangura',
    password: process.env.DB_PASSWORD || 'DoorBell@13',
    database: process.env.DB_NAME || 'u689593173_school',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    connectTimeout: 10000 // 10 seconds timeout
});
// Test database connection
function testConnection() {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const connection = yield pool.getConnection();
            console.log('✅ MySQL Database connected successfully!');
            connection.release();
            return true;
        }
        catch (error) {
            console.error('❌ MySQL Database connection failed!');
            console.error(`   Error: ${error.message}`);
            console.error('');
            console.error('   For local development, either:');
            console.error('   1. Install MySQL locally and create the database');
            console.error('   2. Or deploy to Hostinger where the database is hosted');
            console.error('');
            return false;
        }
    });
}
exports.default = pool;
