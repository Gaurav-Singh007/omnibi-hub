@echo off
set PATH=%PATH%;C:\Program Files\Git\cmd
cd /d C:\Users\Asus\.gemini\antigravity\scratch\omnibi-hub
git config user.name "Developer"
git config user.email "developer@example.com"
git add .
git commit -m "Initial commit: Enterprise BI Suite with Excel, SQL, Python ML & Power BI"
git branch -M main
echo GIT_INIT_SUCCESS
