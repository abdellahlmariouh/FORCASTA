@echo off
title FORCASTA - Sales Forecasting App
echo ========================================================
echo   Lancement de FORCASTA (FastAPI + Modern Web UI)
echo ========================================================
echo.
call .\.venv\Scripts\python.exe -m uvicorn app:app --host 0.0.0.0 --port 8000 --reload
pause

