@echo off
setlocal
set "FOCUSCODE_DIR=%~dp0"
set "SHELL=%FOCUSCODE_DIR%wslsh.exe"

if defined WSLENV (
  echo %WSLENV% | findstr /I /C:"SHELL" >nul || set "WSLENV=%WSLENV%:SHELL"
) else (
  set "WSLENV=SHELL"
)

"%FOCUSCODE_DIR%focuscode.exe" %*
exit /b %ERRORLEVEL%
