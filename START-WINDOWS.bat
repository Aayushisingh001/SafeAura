@echo off
cd /d "%~dp0"
where python >nul 2>nul
if errorlevel 1 (
 echo Python is required. Install Python 3 and enable Add Python to PATH.
 pause
 exit /b 1
)
start "SafeAura local server" cmd /k python -m http.server 8000 --bind 127.0.0.1
timeout /t 2 /nobreak >nul
start "" http://localhost:8000/
