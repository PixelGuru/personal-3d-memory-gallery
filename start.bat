@echo off
set "PATH=C:\Program Files\Microsoft Visual Studio\2022\Professional\MSBuild\Microsoft\VisualStudio\NodeJs;%PATH%"
cd /d "%~dp0"
echo Starting Memory Cube dev server on http://localhost:5173 ...
npm run dev -- --open
pause
