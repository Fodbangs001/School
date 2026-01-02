# Firebase Firestore Setup Guide

This document provides instructions for setting up Firebase Firestore for the Kissy Municipal Senior Secondary School Portal.

## Prerequisites

1. A Google account
2. Node.js installed on your system
3. The school portal project set up locally

## Step 1: Create a Firebase Project

1. Go to the [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project" or "Create a project"
3. Enter project name: `kissy-municipal-school` (or your preferred name)
4. Enable or disable Google Analytics as needed
5. Click "Create project"

## Step 2: Enable Firestore Database

1. In the Firebase Console, select your project
2. Click on "Build" in the left sidebar
3. Click on "Firestore Database"
4. Click "Create database"
5. Choose "Start in test mode" for development (remember to add security rules later)
6. Select your preferred Cloud Firestore location
7. Click "Enable"

## Step 3: Enable Authentication

1. In the Firebase Console, click on "Build" > "Authentication"
2. Click "Get started"
3. Enable "Email/Password" sign-in method
4. Optionally enable other providers as needed

## Step 4: Get Firebase Configuration

1. In the Firebase Console, click on the gear icon ⚙️ next to "Project Overview"
2. Select "Project settings"
3. Scroll down to "Your apps"
4. Click the web icon `</>` to add a web app
5. Register your app with a nickname (e.g., "School Portal")
6. Copy the Firebase configuration object

## Step 5: Configure Your Project

✅ **Configuration Complete!** Your Firebase project is already configured with:

```javascript
const firebaseConfig = {
    apiKey: "AIzaSyAB0_y86ylq1Zw_G2GmnyNpdjPP8JQXqEI",
    authDomain: "kissy-municipal-school.firebaseapp.com",
    projectId: "kissy-municipal-school",
    storageBucket: "kissy-municipal-school.firebasestorage.app",
    messagingSenderId: "717077417476",
    appId: "1:717077417476:web:014bda6f318117de206f51"
};
```

The configuration has been applied to:
- `public/js/firebase-client.js` (Client-side)
- `src/config/firebase.ts` (Server-side)
- `.env.example` (Environment template)

## Step 6: Initialize Database with Sample Data

Run the seed script to populate initial data:

```bash
npx ts-node src/scripts/seedDatabase.ts
```

## Database Collections

The following collections are used in this project:

| Collection | Description |
|------------|-------------|
| `students` | Student information and profiles |
| `teachers` | Teacher information and profiles |
| `users` | User authentication data |
| `news` | News articles and updates |
| `events` | School events and calendar |
| `announcements` | Announcements for students/staff |
| `courses` | Course information |
| `grades` | Student grades and scores |
| `assignments` | Course assignments |
| `attendance` | Student attendance records |
| `contactMessages` | Contact form submissions |
| `admissionApplications` | Admission applications |
| `gallery` | Gallery images |

## Security Rules (Production)

For production, update your Firestore security rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // Students can only read their own data
    match /students/{studentId} {
      allow read: if request.auth != null && 
                    request.auth.token.email == resource.data.email;
      allow write: if request.auth.token.admin == true;
    }
    
    // News is publicly readable
    match /news/{newsId} {
      allow read: if resource.data.isPublished == true;
      allow write: if request.auth.token.admin == true;
    }
    
    // Contact messages can be created by anyone
    match /contactMessages/{messageId} {
      allow create: if true;
      allow read, update, delete: if request.auth.token.admin == true;
    }
    
    // Admission applications
    match /admissionApplications/{appId} {
      allow create: if true;
      allow read: if request.auth != null;
      allow update, delete: if request.auth.token.admin == true;
    }
    
    // Default deny
    match /{document=**} {
      allow read, write: if request.auth.token.admin == true;
    }
  }
}
```

## Services Available

### StudentService
- `create(student)` - Create a new student
- `getById(id)` - Get student by document ID
- `getByStudentId(studentId)` - Get student by student ID
- `getAll()` - Get all students
- `getByClass(className)` - Get students by class
- `update(id, data)` - Update student
- `delete(id)` - Delete student

### TeacherService
- `create(teacher)` - Create a new teacher
- `getById(id)` - Get teacher by document ID
- `getByEmployeeId(employeeId)` - Get teacher by employee ID
- `getAll()` - Get all teachers
- `getByDepartment(department)` - Get teachers by department
- `update(id, data)` - Update teacher
- `delete(id)` - Delete teacher

### NewsService
- `create(news)` - Create news article
- `getById(id)` - Get news by ID
- `getPublished(limit)` - Get published news
- `getLatest(count)` - Get latest news
- `publish(id)` - Publish news
- `unpublish(id)` - Unpublish news

### GradeService
- `create(grade)` - Create grade entry
- `getByStudent(studentId)` - Get student grades
- `getByStudentAndTerm(studentId, term, year)` - Get grades by term
- `calculateTermGPA(studentId, term, year)` - Calculate GPA

### AuthService
- `register(email, password, role, referenceId)` - Register user
- `login(email, password)` - Login user
- `logout()` - Logout user
- `resetPassword(email)` - Send password reset email

### ContactService
- `create(message)` - Submit contact form
- `getNew()` - Get new messages
- `markAsRead(id)` - Mark as read
- `markAsReplied(id)` - Mark as replied

### AdmissionService
- `create(application)` - Submit application
- `getByApplicationNumber(appNumber)` - Check application
- `updateStatus(id, status)` - Update application status

## Troubleshooting

### Common Issues

1. **"Firebase App not initialized"**
   - Make sure Firebase SDK scripts are loaded before `firebase-client.js`
   - Check that `firebaseConfig` values are correct

2. **"Permission denied" errors**
   - Check Firestore security rules
   - Ensure user is authenticated for protected operations

3. **"Collection not found"**
   - Run the seed script to create initial data
   - Check collection names match exactly

## Support

For technical support, contact:
- Email: itsupport@kissymunicipal.edu.sl
- Phone: +232 76 123 457

