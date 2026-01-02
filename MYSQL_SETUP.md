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

