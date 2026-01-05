import bcrypt from 'bcryptjs';
import pool from './config/database.js';

async function setupAdmin() {
    console.log('🔧 Setting up admin account...\n');

    const email = 'admin@kissymunicipal.edu.sl';
    const password = 'Admin@123';
    const role = 'admin';
    const referenceId = 'ADMIN001';

    try {
        // Generate password hash
        console.log('Generating password hash...');
        const passwordHash = await bcrypt.hash(password, 10);
        console.log('Hash generated:', passwordHash);

        // Check if admin already exists
        const [existingUsers] = await pool.execute(
            'SELECT * FROM users WHERE email = ?',
            [email]
        );

        if (existingUsers.length > 0) {
            console.log('\n⚠️  Admin user already exists. Updating password...');
            await pool.execute(
                'UPDATE users SET password = ?, is_active = TRUE WHERE email = ?',
                [passwordHash, email]
            );
            console.log('✅ Password updated successfully!');
        } else {
            console.log('\n📝 Creating new admin user...');
            await pool.execute(
                'INSERT INTO users (email, password, role, reference_id, is_active) VALUES (?, ?, ?, ?, TRUE)',
                [email, passwordHash, role, referenceId]
            );
            console.log('✅ Admin user created successfully!');
        }

        console.log('\n' + '='.repeat(50));
        console.log('✅ Admin account is ready!');
        console.log('='.repeat(50));
        console.log('\n📧 Email:', email);
        console.log('🔑 Password:', password);
        console.log('\n🌐 Login at: http://localhost:5000/admin/login');
        console.log('='.repeat(50));

        process.exit(0);

    } catch (error) {
        console.error('❌ Error setting up admin:', error);
        console.error('\nMake sure:');
        console.error('1. MySQL database is running');
        console.error('2. Database schema has been imported (schema.sql)');
        console.error('3. Database credentials in .env are correct');
        process.exit(1);
    }
}

setupAdmin();

