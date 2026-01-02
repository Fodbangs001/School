import mysql from 'mysql2/promise';

// MySQL Database Configuration
// For local development, install MySQL locally or use the Hostinger remote connection
const pool = mysql.createPool({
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
export async function testConnection(): Promise<boolean> {
    try {
        const connection = await pool.getConnection();
        console.log('✅ MySQL Database connected successfully!');
        connection.release();
        return true;
    } catch (error: any) {
        console.error('❌ MySQL Database connection failed!');
        console.error(`   Error: ${error.message}`);
        console.error('');
        console.error('   For local development, either:');
        console.error('   1. Install MySQL locally and create the database');
        console.error('   2. Or deploy to Hostinger where the database is hosted');
        console.error('');
        return false;
    }
}

export default pool;

