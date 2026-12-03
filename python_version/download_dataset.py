# -*- coding: utf-8 -*-
"""
TECHVISION AI - DATASET YUKLAB OLISH SKRIPTI
Har bir tashqi kompyuter qurilmasi uchun rasmlarni avtomatik yuklab,
'dataset/' papkasiga joylashtiradi va buzilgan rasmlarni tozalaydi.
"""

import os
from pathlib import Path
from PIL import Image

try:
    from icrawler.builtin import BingImageCrawler
except ImportError:
    print("❌ 'icrawler' kutubxonasi topilmadi!")
    print("O'rnatish uchun: pip install icrawler pillow")
    raise SystemExit(1)

BASE_DIR = Path(__file__).resolve().parent
DATASET_DIR = BASE_DIR / "dataset"

# Har bir sinf (papka nomi = devices_data.js dagi id) va qidiruv so'rovi
DEVICE_QUERIES = {
    "mouse": "computer optical mouse product photo",
    "monitor": "computer desktop monitor display screen",
    "keyboard": "computer mechanical keyboard product",
    "printer": "office laser inkjet printer",
    "laptop": "modern laptop notebook computer",
    "speaker": "desktop computer speakers",
    "headphones": "over ear headphones headset",
    "usb_flash": "usb flash drive pendrive",
    "webcam": "usb desktop webcam camera",
    "microphone": "usb condenser desktop microphone",
}

IMAGES_PER_CLASS = 40  # Har bir qurilma uchun rasmlar soni


def clean_corrupted_images(folder: Path) -> int:
    """Buzilgan yoki ochilmaydigan rasm fayllarini o'chiradi."""
    removed = 0
    for img_path in folder.iterdir():
        if not img_path.is_file():
            continue
        try:
            with Image.open(img_path) as img:
                img.verify()
        except Exception:
            img_path.unlink(missing_ok=True)
            removed += 1
    return removed


def main():
    DATASET_DIR.mkdir(parents=True, exist_ok=True)
    print(f"📁 Dataset papkasi: {DATASET_DIR}")
    print(f"⬇️ Har bir qurilmadan {IMAGES_PER_CLASS} tadan rasm yuklanmoqda...\n")

    for class_id, query in DEVICE_QUERIES.items():
        class_dir = DATASET_DIR / class_id
        class_dir.mkdir(parents=True, exist_ok=True)

        existing = len([p for p in class_dir.iterdir() if p.is_file()])
        if existing >= IMAGES_PER_CLASS:
            print(f"✅ [{class_id}] allaqachon {existing} ta rasm mavjud, o'tkazib yuborildi.")
            continue

        print(f"🔍 [{class_id}] yuklanmoqda: '{query}'...")
        crawler = BingImageCrawler(
            storage={"root_dir": str(class_dir)},
            log_level=40,  # faqat xatolarni ko'rsatish
        )
        crawler.crawl(keyword=query, max_num=IMAGES_PER_CLASS, file_idx_offset="auto")

        removed = clean_corrupted_images(class_dir)
        total = len([p for p in class_dir.iterdir() if p.is_file()])
        print(f"   ✔️ Tayyor: {total} ta yaroqli rasm (tozalandi: {removed} ta)\n")

    print("🎉 Dataset yuklash yakunlandi! Endi 'python train_model.py' ni ishga tushiring.")


if __name__ == "__main__":
    main()

