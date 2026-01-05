# 🚀 Hostinger Deployment Checklist

## 📦 Files to Upload to Hostinger

### ✅ MUST Upload (Essential):
- `public/` folder - All HTML, CSS, JS frontend files
- `dist/` folder - Compiled backend JavaScript
- `package.json` - Dependencies list
- `package-lock.json` - Exact versions
- `firebase.json` - Firebase config
- `database/` folder - SQL schema files

### ❌ DO NOT Upload:
- `node_modules/` - Too large (50,000+ files), install on server instead
- `.env` - Contains secrets, create manually on server
- `.git/` - Not needed in production
- `.idea/` - IDE settings

### ⚠️ Optional (Nice to have):
- `README.md` - Documentation
- `src/` - TypeScript source (not needed if dist/ is present)
- `tsconfig.json` - TypeScript config (not needed in production)

---

## 📋 Step-by-Step Deployment

### Step 1: Prepare Files
1. Make sure `dist/` folder is built:
   ```powershell
   npm run build
   ```

2. Create a ZIP file (easier to upload):
   - Right-click `School` folder
   - Send to → Compressed (zipped) folder
   - **OR exclude node_modules before zipping**

### Step 2: Upload to Hostinger

**Via File Manager:**
1. Login to **Hostinger hPanel**
2. Go to **Files → File Manager**
3. Navigate to your domain folder (e.g., `public_html`)
4. Click **Upload** and select your ZIP file
5. Right-click ZIP → **Extract**
6. Delete the ZIP file after extraction

**Via FTP (FileZilla):**
1. Host: `ftp.yourdomain.com`
2. Username: Your Hostinger FTP username
3. Password: Your FTP password
4. Upload the folders listed above

### Step 3: Install Dependencies

**Connect via SSH:**
```bash
# Navigate to your site folder
cd /home/u689593173/domains/yourdomain.com/public_html

# Install Node.js dependencies
npm install

# This will recreate node_modules/ on the server
```

### Step 4: Create .env File on Server

Using File Manager or SSH, create `.env` file:

```env
# Firebase Configuration
FIREBASE_API_KEY=AIzaSyAB0_y86ylq1Zw_G2GmnyNpdjPP8JQXqEI
FIREBASE_AUTH_DOMAIN=kissy-municipal-school.firebaseapp.com
FIREBASE_PROJECT_ID=kissy-municipal-school
FIREBASE_STORAGE_BUCKET=kissy-municipal-school.firebasestorage.app
FIREBASE_MESSAGING_SENDER_ID=717077417476
FIREBASE_APP_ID=1:717077417476:web:014bda6f318117de206f51

# MySQL Database Configuration
DB_HOST=srv2026.hstgr.io
DB_USER=u689593173_bangura
DB_PASSWORD=DoorBell@13
DB_NAME=u689593173_school

# Server Configuration
PORT=5000
NODE_ENV=production
```

### Step 5: Setup Database

1. Login to **phpMyAdmin** on Hostinger
2. Select database: `u689593173_school`
3. Import `database/schema.sql`
4. Verify tables are created

### Step 6: Start the Application

**Option A: Using PM2 (Recommended - keeps app running):**
```bash
# Install PM2 globally (one time)
npm install -g pm2

# Start the app
pm2 start dist/index.js --name school-portal

# Make it start on reboot
pm2 startup
pm2 save
```

**Option B: Direct Node (stops when SSH closes):**
```bash
node dist/index.js
```

**Option C: Using nohup (keeps running in background):**
```bash
nohup node dist/index.js > app.log 2>&1 &
```

### Step 7: Configure Domain

1. In Hostinger hPanel, go to **Websites**
2. Select your domain
3. Set **Document Root** to your uploaded folder
4. Configure **Node.js Application** if available:
   - Application Root: `/public_html`
   - Application Startup File: `dist/index.js`
   - Port: `5000`

---

## 🔧 Troubleshooting

### Port Already in Use
```bash
# Find process using port 5000
lsof -i :5000

# Kill it
kill -9 <PID>
```

### Node.js Version Issues
```bash
# Check current version
node --version

# Install specific version (if using nvm)
nvm install 18
nvm use 18
```

### Permission Issues
```bash
chmod -R 755 /path/to/your/site
```

### Check if App is Running
```bash
# Check process
ps aux | grep node

# Check port
netstat -tulpn | grep 5000
```

---

## 🌐 Access Your Site

After deployment:
- **Homepage:** https://yourdomain.com/
- **Student Portal:** https://yourdomain.com/student-portal
- **Admin Login:** https://yourdomain.com/admin/login
- **API:** https://yourdomain.com/api/

---

## 📊 File Size Reference

| Item | Size | Upload? |
|------|------|---------|
| `public/` | ~2 MB | ✅ Yes |
| `dist/` | ~500 KB | ✅ Yes |
| `node_modules/` | ~200 MB | ❌ No, npm install on server |
| `database/` | ~10 KB | ✅ Yes |
| `package.json` | ~1 KB | ✅ Yes |

**Total upload size: ~3 MB** (without node_modules)

---

## ✅ Final Checklist

- [ ] Build project locally (`npm run build`)
- [ ] Upload files to Hostinger (exclude node_modules)
- [ ] Create `.env` file on server
- [ ] Run `npm install` via SSH
- [ ] Import database schema
- [ ] Start application with PM2
- [ ] Test website in browser
- [ ] Check admin login works
- [ ] Verify database connection

---

## 🆘 Need Help?

**Hostinger Support:**
- Live Chat: Available 24/7 in hPanel
- Knowledge Base: https://support.hostinger.com

**Common Issues:**
1. **App not starting:** Check logs with `pm2 logs school-portal`
2. **Database connection failed:** Verify IP whitelist in MySQL settings
3. **Port issues:** Use different port in .env (3000, 5000, 8080)

