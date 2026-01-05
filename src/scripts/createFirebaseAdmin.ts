import { getAuth, createUserWithEmailAndPassword } from 'firebase/auth';
import { app } from './config/firebase';

const auth = getAuth(app);

async function createFirebaseAdmin() {
    console.log('🔥 Creating Firebase Admin Account...\n');

    const email = 'admin@kissymunicipal.edu.sl';
    const password = 'Admin@123';

    try {
        // Create Firebase user
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;

        console.log('✅ Firebase admin user created successfully!');
        console.log('📧 Email:', email);
        console.log('🆔 UID:', user.uid);
        console.log('🔑 Password:', password);
        console.log('\n' + '='.repeat(60));
        console.log('🎉 SUCCESS! Admin account ready in Firebase');
        console.log('='.repeat(60));
        console.log('\nYou can now login from anywhere!');
        console.log('🌐 Login at: http://localhost:5000/admin/login');
        console.log('\nCredentials:');
        console.log('  Email:', email);
        console.log('  Password:', password);
        console.log('='.repeat(60));

        process.exit(0);

    } catch (error: any) {
        if (error.code === 'auth/email-already-in-use') {
            console.log('✅ Admin user already exists in Firebase!');
            console.log('📧 Email:', email);
            console.log('🔑 Password:', password);
            console.log('\n' + '='.repeat(60));
            console.log('You can login immediately!');
            console.log('🌐 Login at: http://localhost:5000/admin/login');
            console.log('='.repeat(60));
            process.exit(0);
        } else {
            console.error('❌ Error creating Firebase admin:', error.message);
            console.error('\nPossible reasons:');
            console.error('1. Firebase project not configured correctly');
            console.error('2. Internet connection issue');
            console.error('3. Firebase authentication not enabled');
            console.error('\nTo fix:');
            console.error('1. Go to Firebase Console: https://console.firebase.google.com');
            console.error('2. Select project: kissy-municipal-school');
            console.error('3. Enable Authentication → Email/Password');
            process.exit(1);
        }
    }
}

createFirebaseAdmin();

