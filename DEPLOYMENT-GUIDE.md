# Kissy Municipal School - Deployment Guide

## 📁 Folder Structure for Production

### Files/Folders to Upload to Hostinger:

```
School/
├── dist/                 # Compiled backend (REQUIRED)
├── public/               # Static frontend files (REQUIRED)
├── package.json          # Dependencies list (REQUIRED)
├── package-lock.json     # Lock file (REQUIRED)
└── .env                  # Environment variables (if needed)
```

### DO NOT Upload:
- `node_modules/` - Install on server with `npm install`
- `src/` - Source TypeScript (not needed in production)
- `.git/` - Git repository data

---

## 🚀 Deployment Steps

### Option 1: Hostinger VPS/Node.js Hosting

1. **Upload files** via FTP or Git:
   - Upload `dist/`, `public/`, `package.json`, `package-lock.json`

2. **Install dependencies** on server:
   ```bash
   npm install --production
   ```

3. **Set environment variables**:
   ```bash
   PORT=3000
   ```

4. **Start the server**:
   ```bash
   npm start
   ```

5. **For PM2 (recommended for production)**:
   ```bash
   pm2 start dist/index.js --name "school-portal"
   pm2 save
   pm2 startup
   ```

---

### Option 2: Static Hosting (Frontend Only)

If you only need the static website without backend:

**Upload only the `public/` folder contents:**
- `index.html`
- `about.html`
- `academics.html`
- `admissions.html`
- `contact.html`
- `news.html`
- `gallery.html`
- `student-portal.html`
- `student-dashboard.html`
- `admin/` folder
- `css/` folder
- `js/` folder

---

## 🔐 Admin Access

### One-Click Login
- Go to `/admin/login`
- Click the "Access Dashboard" button
- No password required - session-based authentication

---

## 🔥 Firebase Configuration

The app uses **Firebase Firestore** for:
- Student data
- Teacher data
- Applications
- Contact messages
- News & Announcements

Firebase credentials are embedded in the client code for demo purposes.

---

## 🌐 Available Routes

| Route | Description |
|-------|-------------|
| `/` | Home page |
| `/about` | About the school |
| `/academics` | Academic programs |
| `/admissions` | Admission form |
| `/contact` | Contact form |
| `/news` | News & announcements |
| `/gallery` | Photo gallery |
| `/student-portal` | Student login |
| `/student-dashboard` | Student dashboard |
| `/admin/login` | Admin login |
| `/admin/dashboard` | Admin dashboard |
| `/admin/students` | Manage students |
| `/admin/teachers` | Manage teachers |
| `/admin/courses` | Manage courses |
| `/admin/applications` | View applications |

---

## 📧 Support

For technical support, contact the development team.

**Server runs on port 3000 by default** (configurable via PORT env variable)

