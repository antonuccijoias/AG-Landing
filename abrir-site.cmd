@echo off
setlocal
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo Node.js nao foi encontrado neste computador.
  echo Instale o Node.js e tente novamente.
  pause
  exit /b 1
)

start "Ariel Surf - servidor local" /min cmd /k "npm.cmd run dev"
timeout /t 2 /nobreak >nul
start "" "http://localhost:4173"

echo Site aberto em http://localhost:4173
echo Para encerrar o servidor, feche a janela minimizada "Ariel Surf - servidor local".
timeout /t 4 /nobreak >nul
endlocal
