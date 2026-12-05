# -*- coding: utf-8 -*-
"""
TECHVISION AI - PYTHON MODEL API VA WEB SERVERI (Render & Lokal uchun tayyor)
Ham web-interfeysni (index.html, 3D maketlar), ham /predict AI API ni bitta serverda ishlatadi.
Ishga tushirish (lokal): python api_server.py
"""

import base64
import io
import json
import os
import urllib.request
import urllib.error
from pathlib import Path

import numpy as np
from PIL import Image
from flask import Flask, jsonify, request, send_from_directory
from flask_cors import CORS

try:
    import tensorflow as tf
    HAS_TF = True
except ImportError:
    tf = None
    HAS_TF = False

BASE_DIR = Path(__file__).resolve().parent
ROOT_DIR = BASE_DIR.parent
MODEL_PATH = BASE_DIR / "device_model.keras"
CLASSES_PATH = BASE_DIR / "class_names.json"
IMG_SIZE = (224, 224)

app = Flask(__name__, static_folder=str(ROOT_DIR), static_url_path="")
CORS(app)

model = None
class_names = []


def load_trained_model():
    global model, class_names
    if not HAS_TF:
        print("⚠️ TensorFlow o'rnatilmagan. Web-ilova brauzer AI (MobileNet / Gemini) rejimida ishlaydi.")
        return

    if MODEL_PATH.exists() and CLASSES_PATH.exists():
        print("🧠 O'qitilgan Python modeli yuklanmoqda...")
        model = tf.keras.models.load_model(MODEL_PATH)
        with open(CLASSES_PATH, "r", encoding="utf-8") as f:
            class_names = json.load(f)
        print(f"✅ Model tayyor! Sinflar: {class_names}")
    else:
        print("⚠️ 'device_model.keras' topilmadi. Avval 'python train_model.py' ni ishga tushiring.")


@app.route("/")
def serve_index():
    return send_from_directory(str(ROOT_DIR), "index.html")


@app.route("/health", methods=["GET"])
def health():
    return jsonify({
        "status": "ok",
        "tensorflow_available": HAS_TF,
        "model_loaded": model is not None,
        "classes": class_names,
    })


@app.route("/predict", methods=["POST"])
def predict():
    if model is None:
        return jsonify({"error": "Python model yuklanmagan (brauzer AI ishlatiladi)"}), 503

    data = request.get_json(silent=True) or {}
    image_b64 = data.get("image", "")
    if not image_b64:
        return jsonify({"error": "Rasm yuborilmadi"}), 400

    if "," in image_b64:
        image_b64 = image_b64.split(",", 1)[1]

    img_bytes = base64.b64decode(image_b64)
    img = Image.open(io.BytesIO(img_bytes)).convert("RGB").resize(IMG_SIZE)
    arr = np.expand_dims(np.array(img, dtype=np.float32), axis=0)

    preds = model.predict(arr, verbose=0)[0]
    best_idx = int(np.argmax(preds))
    confidence = float(preds[best_idx])
    predicted_id = class_names[best_idx]

    return jsonify({
        "id": predicted_id,
        "confidence": round(confidence, 4),
    })


@app.route("/api/gemini-status", methods=["GET"])
def gemini_status():
    has_key = bool(os.environ.get("GEMINI_API_KEY", "").strip())
    return jsonify({"configured": has_key})


@app.route("/api/gemini", methods=["POST"])
def gemini_proxy():
    api_key = os.environ.get("GEMINI_API_KEY", "").strip()
    if not api_key:
        return jsonify({"error": "Serverda GEMINI_API_KEY sozlanmagan"}), 503

    payload = request.get_json(silent=True) or {}
    url = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key={api_key}"
    req = urllib.request.Request(
        url,
        data=json.dumps(payload).encode("utf-8"),
        headers={"Content-Type": "application/json"},
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=30) as resp:
            return jsonify(json.loads(resp.read().decode("utf-8")))
    except urllib.error.HTTPError as e:
        return jsonify({"error": e.read().decode("utf-8", errors="ignore")}), e.code
    except Exception as e:
        return jsonify({"error": str(e)}), 500


load_trained_model()

if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))
    print(f"🌐 Server ishga tushdi: http://127.0.0.1:{port}")
    app.run(host="0.0.0.0", port=port, debug=False)
