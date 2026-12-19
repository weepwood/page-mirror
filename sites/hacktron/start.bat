@echo off
cd /d "%~dp0"
where python >nul 2>nul
if errorlevel 1 (
  echo Python 3 is required to run this local preview.
  echo Install Python from https://www.python.org/ and try again.
  pause
  exit /b 1
)
echo Starting Hacktron local preview on port 18765 ...
start "Hacktron Server" /min cmd /c "python -m http.server 18765 --bind 127.0.0.1"
timeout /t 2 /nobreak >nul
start "" "http://127.0.0.1:18765/"
echo.
echo Preview URL: http://127.0.0.1:18765/
echo Close the minimized "Hacktron Server" window to stop the server.
