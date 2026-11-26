@echo off
cd /d "%~dp0"
echo Olympia website - local preview
echo Open http://127.0.0.1:4175 in your browser.
echo Keep this window open while viewing the website.
node server.mjs
pause
