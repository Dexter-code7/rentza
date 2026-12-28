@echo off
title RENTZA Enterprise Platform Launcher
cd /D "%~dp0"

echo ======================================================================
echo             RENTZA ENTERPRISE APPLICATION LAUNCHER
echo ======================================================================
echo.

echo [1/3] Checking MySQL database status...
tasklist /FI "IMAGENAME eq mysqld.exe" 2>NUL | find /I /N "mysqld.exe">NUL
if "%ERRORLEVEL%"=="0" (
    echo [OK] MySQL is active and running.
) else (
    echo [INFO] Starting MySQL from XAMPP...
    if exist "D:\xammp\mysql\bin\mysqld.exe" (
        start "MySQL Database Server" /min "D:\xammp\mysql\bin\mysqld.exe" --defaults-file="D:\xammp\mysql\bin\my.ini" --console
        timeout /t 4 /nobreak >nul
    ) else if exist "D:\xammp\mysql_start.bat" (
        start "" "D:\xammp\mysql_start.bat"
        timeout /t 4 /nobreak >nul
    ) else (
        echo [WARNING] Please ensure MySQL/XAMPP is running on port 3306!
    )
)

echo.
echo [2/3] Starting RENTZA Backend Server (Port 5000)...
start "RENTZA Backend API (Port 5000)" cmd /k "cd /D "%~dp0backend" && npm start"

timeout /t 3 /nobreak >nul

echo.
echo [3/3] Starting RENTZA Frontend Application (Port 5173)...
start "RENTZA Frontend (Port 5173)" cmd /k "cd /D "%~dp0frontend" && npm run dev"

timeout /t 3 /nobreak >nul

echo.
echo ======================================================================
echo  RENTZA platform is live! Opening browser...
echo   - Frontend Portal:  http://localhost:5173
echo   - Admin Dashboard:  http://localhost:5173/admin
echo   - Backend API:      http://localhost:5000/api/health
echo ======================================================================

start http://localhost:5173

exit

