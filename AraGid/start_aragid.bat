@echo off
chcp 65001 >nul
cd /d "%~dp0"
set "GEMINI_API_KEY=AQ.Ab8RN6LAbFQyHFnMmrJ050AiBI5Nf4cHkifgbUKvXTj9fxmeBA"
start "" "http://127.0.0.1:8080"
python server.py
