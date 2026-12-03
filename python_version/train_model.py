# -*- coding: utf-8 -*-
"""
TECHVISION AI - PYTHON MODEL O'QITISH SKRIPTI (Transfer Learning: MobileNetV2)
'dataset/' papkasidagi rasmlarni o'qitib, 'device_model.keras' va 'class_names.json' saqlaydi.
"""

import json
from pathlib import Path
import tensorflow as tf
from tensorflow.keras import layers, models
from tensorflow.keras.applications import MobileNetV2
from tensorflow.keras.applications.mobilenet_v2 import preprocess_input

BASE_DIR = Path(__file__).resolve().parent
DATASET_DIR = BASE_DIR / "dataset"
MODEL_PATH = BASE_DIR / "device_model.keras"
CLASSES_PATH = BASE_DIR / "class_names.json"

IMG_SIZE = (224, 224)
BATCH_SIZE = 16
EPOCHS = 12


def main():
    if not DATASET_DIR.exists():
        print(f"❌ Dataset papkasi topilmadi: {DATASET_DIR}")
        print("Avval 'python download_dataset.py' ni ishga tushiring.")
        return

    print("📦 Dataset yuklanmoqda...")
    train_ds = tf.keras.utils.image_dataset_from_directory(
        DATASET_DIR,
        validation_split=0.2,
        subset="training",
        seed=42,
        image_size=IMG_SIZE,
        batch_size=BATCH_SIZE,
    )

    val_ds = tf.keras.utils.image_dataset_from_directory(
        DATASET_DIR,
        validation_split=0.2,
        subset="validation",
        seed=42,
        image_size=IMG_SIZE,
        batch_size=BATCH_SIZE,
    )

    class_names = train_ds.class_names
    num_classes = len(class_names)
    print(f"🏷️ Topilgan qurilma sinflari ({num_classes} ta): {class_names}")

    with open(CLASSES_PATH, "w", encoding="utf-8") as f:
        json.dump(class_names, f, ensure_ascii=False, indent=2)

    AUTOTUNE = tf.data.AUTOTUNE
    train_ds = train_ds.prefetch(buffer_size=AUTOTUNE)
    val_ds = val_ds.prefetch(buffer_size=AUTOTUNE)

    # Data Augmentation (rasmlarni burish/yaqinlashtirish orqali aniqlikni oshirish)
    data_augmentation = tf.keras.Sequential([
        layers.RandomFlip("horizontal"),
        layers.RandomRotation(0.15),
        layers.RandomZoom(0.15),
    ])

    # MobileNetV2 tayanch modeli (Transfer Learning)
    base_model = MobileNetV2(
        input_shape=IMG_SIZE + (3,),
        include_top=False,
        weights="imagenet",
    )
    base_model.trainable = False

    inputs = tf.keras.Input(shape=IMG_SIZE + (3,))
    x = data_augmentation(inputs)
    x = preprocess_input(x)
    x = base_model(x, training=False)
    x = layers.GlobalAveragePooling2D()(x)
    x = layers.Dropout(0.3)(x)
    outputs = layers.Dense(num_classes, activation="softmax")(x)

    model = models.Model(inputs, outputs)
    model.compile(
        optimizer=tf.keras.optimizers.Adam(learning_rate=0.001),
        loss="sparse_categorical_crossentropy",
        metrics=["accuracy"],
    )

    print("\n🚀 Modelni o'qitish boshlandi...")
    history = model.fit(
        train_ds,
        validation_data=val_ds,
        epochs=EPOCHS,
    )

    val_acc = history.history["val_accuracy"][-1] * 100
    model.save(MODEL_PATH)
    print(f"\n✅ O'qitish yakunlandi! Tekshiruv aniqligi: {val_acc:.1f}%")
    print(f"💾 Model saqlandi: {MODEL_PATH}")
    print(f"💾 Sinflar saqlandi: {CLASSES_PATH}")
    print("Endi 'python api_server.py' ni ishga tushirib, web-ilovaga ulashingiz mumkin.")


if __name__ == "__main__":
    main()

