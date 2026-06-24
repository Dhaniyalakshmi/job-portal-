@echo off
cd /d C:\Users\ELCOT\Downloads\job-portal-with-search
C:\Progra~1\Git\cmd\git.exe config user.name ELCOT
C:\Progra~1\Git\cmd\git.exe config user.email elcot@example.com
C:\Progra~1\Git\cmd\git.exe add .
C:\Progra~1\Git\cmd\git.exe commit -m "Initial commit"
exit /b %ERRORLEVEL%
