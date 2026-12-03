@echo off
chcp 65001 >nul
echo ====================================================
echo   TECHVISION AI - DATASET YUKLASH VA MODEL O'QITISH
echo ====================================================
echo.

cd /d "%~dp0"

python --version >nul 2>&1
if errorlevel 1 (
    echo [XATO] Kompyuterda Python topilmadi!
    echo Iltimos, python.org saytidan Python 3.10 yoki 3.11 o'rnating
    echo va o'rnatishda "Add Python to PATH" katakchasini belgilang.
    pause
    exit /b 1
)

echo [1/4] Kerakli kutubxonalar o'rnatilmoqda...
pip install -r requirements.txt

echo.
echo [2/4] Qurilma rasmlari (Dataset) yuklanmoqda...
python download_dataset.py

echo.
echo [3/4] Neyron tarmoq (MobileNetV2) o'qitilmoqda...
python train_model.py

echo.
echo [4/4] Python AI API serveri ishga tushirilmoqda...
python api_server.py
pause

