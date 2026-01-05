# 🔐 Admin Login Credentials

## Default Admin Account

**📧 Email:** `admin@kissymunicipal.edu.sl`  
**🔑 Password:** `Admin@123`

---

## Access Admin Portal

### Local Development
- **Admin Login:** http://localhost:5000/admin/login
- **Admin Dashboard:** http://localhost:5000/admin/dashboard
- **Student Management:** http://localhost:5000/admin/students
- **Setup Wizard:** http://localhost:5000/admin/setup

### Production (After Deployment)
- **Admin Login:** https://yourdomain.com/admin/login
- **Admin Dashboard:** https://yourdomain.com/admin/dashboard

---

## Admin Account Details

| Field | Value |
|-------|-------|
| **Email** | admin@kissymunicipal.edu.sl |
| **Password** | Admin@123 |
| **Role** | admin |
| **Reference ID** | ADMIN001 |
| **Status** | Active |

---

## How to Login

1. Go to: http://localhost:5000/admin/login
2. Enter email: `admin@kissymunicipal.edu.sl`
3. Enter password: `Admin@123`
4. Click **Login**
5. You'll be redirected to the Admin Dashboard

---

## Admin Features

After logging in, you can:
- ✅ View and manage all students
- ✅ Add new students
- ✅ Edit student information
- ✅ Delete students
- ✅ View student grades
- ✅ Manage announcements
- ✅ View contact form submissions
- ✅ Review admission applications
- ✅ Access teacher records

---

## Security Notes

### ⚠️ IMPORTANT - Change Password After First Login!

The default password `Admin@123` should be changed immediately after your first login for security reasons.

### Password Requirements
- Minimum 8 characters
- At least one uppercase letter
- At least one lowercase letter
- At least one number
- At least one special character (@, #, $, etc.)

### Strong Password Examples
- `SecurePass2026!`
- `KissyAdmin#2026`
- `MyStr0ng$Pass`

---

## Creating Additional Admin Accounts

To create more admin accounts, you need to:

1. **Via phpMyAdmin (Direct Database)**
   - Go to Hostinger → Databases → phpMyAdmin
   - Select `u689593173_school` database
   - Go to `users` table
   - Click **Insert** tab
   - Fill in:
     - email: `newemail@kissymunicipal.edu.sl`
     - password: Use bcrypt hash (see below)
     - role: `admin`
     - reference_id: `ADMIN002` (or next number)
     - is_active: `TRUE`

2. **Generate Password Hash**
   - Go to: https://bcrypt-generator.com/
   - Enter your password
   - Cost/Rounds: 10
   - Copy the generated hash
   - Use this hash in the password field

3. **Example SQL**
   ```sql
   INSERT INTO users (email, password, role, reference_id, is_active) 
   VALUES (
     'newemail@kissymunicipal.edu.sl', 
     '$2a$10$YourBcryptHashHere', 
     'admin', 
     'ADMIN002', 
     TRUE
   );
   ```

---

## Troubleshooting

### Can't Login?

**Problem:** "Invalid credentials" error  
**Solution:** 
1. Make sure you imported `database/schema.sql` in phpMyAdmin
2. Check the `users` table has the default admin entry
3. Verify email: `admin@kissymunicipal.edu.sl`
4. Verify password: `Admin@123` (case-sensitive!)

**Problem:** "Cannot connect to database"  
**Solution:**
1. Check `.env` file has correct MySQL credentials
2. Verify database connection in Hostinger
3. Make sure MySQL is running

**Problem:** Admin page not loading  
**Solution:**
1. Check server is running: `npm start`
2. Visit: http://localhost:5000/admin/login
3. Check browser console for errors (F12)

### Reset Admin Password

If you forgot the admin password, run this SQL in phpMyAdmin:

```sql
-- Reset to default password: Admin@123
UPDATE users 
SET password = '$2a$10$8K1p/a0dL8Z3Mh3vMxT5IeQFqR6FZ8u3M0JzRkxL5Xf9Aq7pB3y.e' 
WHERE email = 'admin@kissymunicipal.edu.sl';
```

---

## Database Table Structure

The admin account is stored in the `users` table:

```sql
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,              -- Bcrypt hashed
    role ENUM('admin', 'student', 'teacher', 'parent'),
    reference_id VARCHAR(50),                    -- ADMIN001, etc.
    is_active BOOLEAN DEFAULT TRUE,
    last_login DATETIME,
    created_at TIMESTAMP,
    updated_at TIMESTAMP
);
```

---

## Quick Reference Card

```
╔════════════════════════════════════════╗
║   KISSY MUNICIPAL SSS - ADMIN LOGIN    ║
╠════════════════════════════════════════╣
║                                        ║
║  📧 Email:                             ║
║     admin@kissymunicipal.edu.sl        ║
║                                        ║
║  🔑 Password:                          ║
║     Admin@123                          ║
║                                        ║
║  🌐 URL:                               ║
║     http://localhost:5000/admin/login  ║
║                                        ║
║  ⚠️  CHANGE PASSWORD AFTER FIRST LOGIN ║
║                                        ║
╚════════════════════════════════════════╝
```

---

## Support

For issues or questions about admin access:
- Email: info@kissymunicipal.edu.sl
- Phone: +232 76 123 456

---

**Last Updated:** January 3, 2026

