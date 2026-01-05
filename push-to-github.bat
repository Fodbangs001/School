@echo off
echo ========================================
echo   Push School to GitHub (fodbangs001)
echo ========================================
echo.

cd /d C:\Users\User\WebstormProjects\School

echo Staging all files...
git add -A

echo.
echo Committing...
git commit -m "School Portal - Production ready"

echo.
echo Setting up remote...
git remote remove origin 2>nul
git remote add origin https://github.com/fodbangs001/School.git

echo.
echo Pushing to GitHub...
git branch -M main
git push -u origin main

echo.
echo ========================================
echo   Done! Check: https://github.com/fodbangs001/School
echo ========================================
echo.
pause

