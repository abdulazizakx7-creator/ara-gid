@echo off
chcp 65001 >nul
cd /d "%~dp0"
set "GEMINI_API_KEY=YOUR_KEY_IN_ENV_ONLY"
start "" "http://127.0.0.1:8080"
python server.py


