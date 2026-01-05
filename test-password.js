// Test script to verify bcrypt password hash
import bcrypt from 'bcryptjs';

const password = 'Admin@123';
const hashFromSchema = '$2a$10$8K1p/a0dL8Z3Mh3vMxT5IeQFqR6FZ8u3M0JzRkxL5Xf9Aq7pB3y.e';

async function testPassword() {
    console.log('Testing password hash...');
    console.log('Password:', password);
    console.log('Hash:', hashFromSchema);

    // Test if the hash matches
    const isValid = await bcrypt.compare(password, hashFromSchema);
    console.log('Is valid:', isValid);

    // Generate a new hash for comparison
    console.log('\nGenerating new hash...');
    const newHash = await bcrypt.hash(password, 10);
    console.log('New hash:', newHash);

    // Test the new hash
    const newIsValid = await bcrypt.compare(password, newHash);
    console.log('New hash is valid:', newIsValid);
}

testPassword().catch(console.error);

