@echo off
cd /d "%~dp0"
echo Iniciando GameStats Analytics en http://localhost:5500
echo.
echo Si la página no se abre sola, copia este link en Chrome:
echo http://localhost:5500
echo.
start http://localhost:5500
python -m http.server 5500
