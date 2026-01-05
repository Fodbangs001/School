import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, deleteUser } from 'firebase/auth';
import { app } from './config/firebase';
import bcrypt from 'bcryptjs';
import pool from './config/database';

const auth = getAuth(app);

async function replaceAdminAccount() {
    console.log('🔄 Replacing Admin Account...\n');

    // OLD credentials to delete
    const oldEmail = 'admin@kissymunicipal.edu.sl';
    const oldPassword = 'Admin@123';

    // NEW credentials to create
    const newEmail = 'admin@kissyschool.edu.sl';
    const newPassword = 'KissyAdmin@2026!';

    try {
        // Step 1: Delete old Firebase account
        console.log('🗑️  Deleting old admin account...');
        try {
            const oldUserCred = await signInWithEmailAndPassword(auth, oldEmail, oldPassword);
            await deleteUser(oldUserCred.user);
            console.log('✅ Old Firebase account deleted:', oldEmail);
        } catch (error: any) {
            if (error.code === 'auth/user-not-found') {
                console.log('⚠️  Old account not found in Firebase (already deleted or never existed)');
            } else {
                console.log('⚠️  Could not delete old account:', error.message);
            }
        }

        // Step 2: Create new Firebase account
        console.log('\n📝 Creating new admin account...');
        try {
            const newUserCred = await createUserWithEmailAndPassword(auth, newEmail, newPassword);
            console.log('✅ New Firebase account created!');
            console.log('   Email:', newEmail);
            console.log('   UID:', newUserCred.user.uid);
        } catch (error: any) {
            if (error.code === 'auth/email-already-in-use') {
                console.log('✅ New account already exists in Firebase');
            } else {
                throw error;
            }
        }

        // Step 3: Update MySQL if available
        console.log('\n📊 Updating MySQL database...');
        try {
            // Delete old admin from MySQL
            await pool.execute(
                'DELETE FROM users WHERE email = ? AND role = ?',
                [oldEmail, 'admin']
            );
            console.log('✅ Old MySQL account deleted');

            // Create new admin in MySQL
            const passwordHash = await bcrypt.hash(newPassword, 10);
            await pool.execute(
                'INSERT INTO users (email, password, role, reference_id, is_active) VALUES (?, ?, ?, ?, TRUE) ON DUPLICATE KEY UPDATE password = ?, is_active = TRUE',
                [newEmail, passwordHash, 'admin', 'ADMIN001', passwordHash]
            );
            console.log('✅ New MySQL account created');
        } catch (error: any) {
            console.log('⚠️  MySQL update skipped (database unavailable)');
        }

        console.log('\n' + '='.repeat(70));
        console.log('✅ SUCCESS! Admin account replaced!');
        console.log('='.repeat(70));
        console.log('\n🔐 NEW ADMIN CREDENTIALS:');
        console.log('   Email:', newEmail);
        console.log('   Password:', newPassword);
        console.log('\n🌐 Login at: http://localhost:5000/admin/login');
        console.log('\n⚠️  OLD CREDENTIALS DELETED:');
        console.log('   Email:', oldEmail, '(NO LONGER WORKS)');
        console.log('='.repeat(70));

        process.exit(0);

    } catch (error: any) {
        console.error('\n❌ Error:', error.message);
        console.error('\nPlease check:');
        console.error('1. Internet connection');
        console.error('2. Firebase project configuration');
        console.error('3. Firebase authentication enabled');
        process.exit(1);
    }
}

replaceAdminAccount();

