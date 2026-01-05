# Kissy Municipal Senior Secondary School Portal

A full-stack web application for Kissy Municipal Senior Secondary School featuring student management, admin dashboard, and public information pages.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- MySQL Database (or Hostinger MySQL)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/YOUR_USERNAME/School.git
cd School
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file from example:
```bash
cp .env.example .env
```

4. Update `.env` with your database credentials

5. Build and run:
```bash
npm run build
npm start
```

The server will start at `http://localhost:5000`

## 📁 Project Structure

```
School/
├── public/          # Static HTML, CSS, JS files (FRONTEND)
│   ├── index.html   # Homepage
│   ├── css/         # Stylesheets
│   ├── js/          # Client-side JavaScript
│   └── admin/       # Admin panel pages
├── src/             # TypeScript source (BACKEND)
│   ├── index.ts     # Express server entry point
│   ├── config/      # Database configuration
│   ├── routes/      # API routes
│   └── services/    # Business logic
├── dist/            # Compiled JavaScript (built from src/)
├── database/        # SQL schema files
└── package.json
```

## 🌐 Hosting Options

### Option 1: Hostinger VPS/Node.js Hosting (Recommended)
**Host the entire project folder**

1. Upload the entire project to Hostinger
2. Set environment variables in Hostinger panel
3. Run `npm install && npm run build && npm start`

### Option 2: Static Hosting (Firebase/Netlify/Vercel)
**Host only the `public/` folder** - But API won't work!

For static-only hosting, you only need the `public/` folder, but the backend API features (login, student data, etc.) won't work.

### Option 3: Render/Railway/Heroku (Full Stack)
**Host the entire project folder**

1. Connect your GitHub repository
2. Set build command: `npm install && npm run build`
3. Set start command: `npm start`
4. Add environment variables

## 📱 Available Pages

- `/` - Homepage
- `/about` - About the school
- `/academics` - Academic programs
- `/admissions` - Admission information
- `/contact` - Contact form
- `/news` - School news
- `/gallery` - Photo gallery
- `/student-portal` - Student login
- `/admin/login` - Admin login
- `/admin/dashboard` - Admin dashboard

## 🔧 API Endpoints

- `POST /api/auth/login` - Admin login
- `GET /api/students` - Get all students
- `POST /api/students` - Create student
- `PUT /api/students/:id` - Update student
- `DELETE /api/students/:id` - Delete student

## 📧 Contact

Kissy Municipal Senior Secondary School
Kissy, Freetown, Sierra Leone

## License

MIT

