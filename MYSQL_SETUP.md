# Kissy Municipal School - MySQL Migration Guide

## Overview
This project has been migrated from Firebase to MySQL for cost savings. The database is hosted on Hostinger.

## Database Configuration

### Hostinger MySQL Credentials
- **Host:** `localhost` (when deployed on Hostinger)
- **Database:** `u689593173_school` (create this in Hostinger)
- **Username:** `u689593173_bangura`
- **Password:** `DoorBell@13`

## Setup Steps

### Step 1: Create the Database in Hostinger

1. Login to your Hostinger panel
2. Go to **Databases** → **MySQL Databases**
3. Create a new database with name: `school`
   - Full name will be: `u689593173_school`
4. The user `u689593173_bangura` should already have access

### Step 2: Import the Schema

1. Go to **Databases** → **phpMyAdmin**
2. Select the `u689593173_school` database
3. Click **Import** tab
4. Upload the file: `database/schema.sql`
5. Click **Go** to execute

Or manually run the SQL from `database/schema.sql` in the SQL tab.

## How to View Your Data in MySQL Database on Hostinger

### Method 1: Using phpMyAdmin (Recommended - Easy GUI)

1. **Login to Hostinger hPanel**
   - Go to: https://hpanel.hostinger.com
   - Login with your credentials

2. **Access phpMyAdmin**
   - Click on **Databases** in the left menu
   - Click on **phpMyAdmin** button (or **Manage** next to your database)
   - This will open phpMyAdmin in a new tab

3. **Select Your Database**
   - On the left sidebar, click on `u689593173_school`
   - You'll see all your tables listed

4. **View Table Data**
   - Click on any table name (e.g., `students`, `admins`, `announcements`)
   - Click the **Browse** tab to view all records
   - You'll see all data in a table format

5. **View Specific Data**
   - **Students:** Click `students` table → Browse tab
   - **Admins:** Click `admins` table → Browse tab
   - **Announcements:** Click `announcements` table → Browse tab
   - **Grades:** Click `grades` table → Browse tab
   - **Teachers:** Click `teachers` table → Browse tab
   - **Contact Messages:** Click `contact_submissions` table → Browse tab
   - **Admission Applications:** Click `admission_applications` table → Browse tab

6. **Search/Filter Data**
   - Click **Search** tab in phpMyAdmin
   - Enter search criteria
   - Click **Go** to filter results

7. **Run Custom SQL Queries**
   - Click **SQL** tab at the top
   - Enter your SQL query, for example:
     ```sql
     SELECT * FROM students WHERE class = '10';
     SELECT * FROM admins;
     SELECT * FROM announcements ORDER BY created_at DESC;
     ```
   - Click **Go** to execute

### Method 2: Using Remote MySQL Access (For Developers)

1. **Enable Remote MySQL in Hostinger**
   - Go to **Databases** → **Remote MySQL**
   - Add your IP address to the whitelist
   - Or use `%` for any IP (less secure)

2. **Connect Using MySQL Client**
   - Host: `srv2026.hstgr.io`
   - Port: `3306`
   - Database: `u689593173_school`
   - Username: `u689593173_bangura`
   - Password: `DoorBell@13`

3. **Using MySQL Workbench (Desktop App)**
   - Download: https://dev.mysql.com/downloads/workbench/
   - Create new connection with above credentials
   - Browse tables visually

4. **Using Command Line**
   ```bash
   mysql -h srv2026.hstgr.io -u u689593173_bangura -p u689593173_school
   # Enter password: DoorBell@13
   
   # View all tables
   SHOW TABLES;
   
   # View students
   SELECT * FROM students;
   
   # View admins
   SELECT * FROM admins;
   ```

### Method 3: Using Hostinger File Manager with SQL Queries

1. Go to **Databases** → **phpMyAdmin**
2. Select `u689593173_school` database
3. Click **SQL** tab
4. Run queries to export/view data:
   ```sql
   -- View all students
   SELECT * FROM students;
   
   -- Count total students
   SELECT COUNT(*) as total_students FROM students;
   
   -- View recent announcements
   SELECT * FROM announcements ORDER BY created_at DESC LIMIT 10;
   
   -- View all admins
   SELECT id, email, full_name, created_at FROM admins;
   ```

### Quick Access URLs

- **Hostinger Panel:** https://hpanel.hostinger.com
- **Direct phpMyAdmin:** https://phpmyadmin.hostinger.com (login required)

### Database Tables in Your System

| Table Name | Description |
|------------|-------------|
| `admins` | Admin user accounts |
| `students` | Student records |
| `teachers` | Teacher information |
| `announcements` | School announcements/news |
| `grades` | Student grades/marks |
| `contact_submissions` | Contact form submissions |
| `admission_applications` | Admission applications |

### Example Queries to View Common Data

```sql
-- View all students with their details
SELECT student_id, first_name, last_name, email, class, section 
FROM students 
ORDER BY class, last_name;

-- View total students by class
SELECT class, COUNT(*) as student_count 
FROM students 
GROUP BY class 
ORDER BY class;

-- View recent contact submissions
SELECT name, email, subject, created_at 
FROM contact_submissions 
ORDER BY created_at DESC 
LIMIT 20;

-- View all admins
SELECT id, email, full_name, role, created_at 
FROM admins;

-- Check if default admin exists
SELECT * FROM admins WHERE email = 'admin@kissymunicipal.edu.sl';
```

### Troubleshooting

**Can't access phpMyAdmin?**
- Clear browser cache
- Try incognito/private window
- Make sure you're logged into Hostinger hPanel

**Tables not showing?**
- Make sure you imported `database/schema.sql`
- Check the correct database is selected

**No data in tables?**
- Tables are empty until you add data through the application
- Default admin is created automatically when schema is imported
- Add students through Admin Dashboard: `/admin/students`

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Build the Project

```bash
npm run build
```

### Step 5: Start the Server

For development:
```bash
npm run dev
```

For production:
```bash
npm start
```

## Default Admin Credentials

After running the schema, a default admin user is created:

- **Email:** `admin@kissymunicipal.edu.sl`
- **Password:** `Admin@123`

You can also create a new admin at `/admin/setup`

## API Endpoints

### Authentication
- `POST /api/auth/admin/login` - Admin login
- `POST /api/auth/student/login` - Student login
- `POST /api/auth/logout` - Logout
- `GET /api/auth/session` - Check session
- `POST /api/auth/admin/setup` - Create first admin

### Students
- `GET /api/students` - Get all students
- `POST /api/students` - Add new student
- `PUT /api/students/:id` - Update student
- `DELETE /api/students/:id` - Delete student
- `POST /api/students/:studentId/create-login` - Create student login
- `POST /api/students/:studentId/reset-password` - Reset password

### General
- `GET /api/stats` - Dashboard statistics
- `GET /api/announcements` - Get announcements
- `POST /api/contact` - Submit contact form
- `POST /api/admission` - Submit admission application

## Project Structure

```
School/
├── database/
│   └── schema.sql          # MySQL database schema
├── public/
│   ├── admin/              # Admin panel pages
│   ├── css/                # Stylesheets
│   ├── js/                 # Client-side JavaScript
│   └── *.html              # Public pages
├── src/
│   ├── config/
│   │   └── database.ts     # MySQL connection pool
│   ├── routes/
│   │   ├── auth.ts         # Authentication routes
│   │   ├── students.ts     # Student management routes
│   │   └── api.ts          # General API routes
│   └── index.ts            # Express server entry
└── package.json
```

## Deployment to Hostinger

1. Upload all files to your Hostinger `public_html` folder
2. Create the database and import schema
3. Update `src/config/database.ts` if needed
4. Install dependencies: `npm install`
5. Build: `npm run build`
6. Start with PM2 or Node.js

## Notes

- Passwords are hashed using bcrypt
- Sessions are stored in memory (for production, use MySQL session store)
- Student IDs are auto-generated: `STU[YEAR][0001-9999]`

