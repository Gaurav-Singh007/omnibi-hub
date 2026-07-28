@echo off
set PATH=%PATH%;C:\Program Files\Git\cmd
cd /d C:\Users\Asus\.gemini\antigravity\scratch\omnibi-hub
echo Initializing Git Repository...
git init
git add .
git commit -m "Initial commit: Enterprise BI Suite with Excel, SQL, Python ML & Power BI"
git branch -M main
echo Git setup complete! Next run: git remote add origin https://github.com/YOUR_USERNAME/omnibi-hub.git
