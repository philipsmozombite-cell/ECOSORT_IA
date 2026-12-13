@echo off
REM Inicia un servidor local para la web de EcoSort AI (no abrir index.html con doble clic).
cd /d "%~dp0web"
echo.
echo Abre en el navegador: http://localhost:8000
echo Para detener el servidor pulsa Ctrl + C
echo.
python -m http.server 8000
pause
