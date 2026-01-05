@echo off
echo ========================================
echo   Prepare Files for Hostinger Upload
echo ========================================
echo.

cd /d C:\Users\User\WebstormProjects\School

echo Building production files...
call npm run build

echo.
echo Creating deployment package...
echo.

REM Create a deployment folder
if exist "hostinger-upload" rmdir /s /q hostinger-upload
mkdir hostinger-upload

echo Copying essential files...
xcopy /E /I /Y public hostinger-upload\public
xcopy /E /I /Y dist hostinger-upload\dist
xcopy /E /I /Y database hostinger-upload\database
copy /Y package.json hostinger-upload\
copy /Y package-lock.json hostinger-upload\
copy /Y firebase.json hostinger-upload\
copy /Y .env.example hostinger-upload\
copy /Y README.md hostinger-upload\
copy /Y HOSTINGER-DEPLOYMENT.md hostinger-upload\

echo.
echo ========================================
echo   Files ready in: hostinger-upload\
echo.
echo   Next steps:
echo   1. ZIP the 'hostinger-upload' folder
echo   2. Upload to Hostinger File Manager
echo   3. Extract on server
echo   4. Create .env file (use .env.example)
echo   5. Run: npm install
echo   6. Run: npm start
echo.
echo   Total size: ~3 MB (no node_modules)
echo ========================================
echo.

explorer hostinger-upload

pause

