@echo off
setlocal
cd /d "%~dp0"
title EverLife Local Test
set "NODE_EXE=C:\Program Files\nodejs\node.exe"
if not exist "%NODE_EXE%" set "NODE_EXE=node"
echo Starting EverLife...
"%NODE_EXE%" "%~dp0nabloo-local-server.cjs"
if errorlevel 1 (
    echo.
    echo The EverLife server could not start. See the error above.
    pause
)
