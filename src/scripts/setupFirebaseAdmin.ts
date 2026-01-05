import { getAuth, createUserWithEmailAndPassword } from 'firebase/auth';
import { app } from './config/firebase';

const auth = getAuth(app);

async function setupFirebaseAdmin() {
    console.log('🔥 Setting up Firebase Admin Account...\n');

    const email = 'admin@kissymunicipal.edu.sl';
    const password = 'Admin@123';

    try {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;

        console.log('✅ Firebase admin created successfully!');
        console.log('📧 Email:', email);
        console.log('🆔 UID:', user.uid);
        console.log('🔑 Password:', password);
        console.log('\n' + '='.repeat(60));
        console.log('✅ SUCCESS! Firebase authentication is ready!');
        console.log('='.repeat(60));
        console.log('\nYou can now login at: http://localhost:5000/admin/login');
        console.log('Credentials:', email, '/', password);

        process.exit(0);

    } catch (error: any) {
        if (error.code === 'auth/email-already-in-use') {
            console.log('✅ Admin already exists in Firebase!');
            console.log('📧 Email:', email);
            console.log('🔑 Password:', password);
            console.log('\n' + '='.repeat(60));
            console.log('Firebase authentication is ready!');
            console.log('='.repeat(60));
            process.exit(0);
        } else {
            console.error('❌ Error:', error.message);
            console.error('\nTo fix:');
            console.error('1. Check internet connection');
            console.error('2. Verify Firebase project exists');
            console.error('3. Enable Email/Password auth in Firebase Console');
            process.exit(1);
        }
    }
}

setupFirebaseAdmin();

