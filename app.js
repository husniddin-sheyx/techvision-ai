/**
 * TECHVISION AI - ASOSIY BOSHQARUV SKRIPTI
 * Multimediya Texnologiyalari fani loyihasi
 */

// Global State
let currentStream = null;
let currentFacingMode = 'environment';
let isScanning = false;
let currentDevice = null;
let currentQuizIndex = 0;
let quizScore = 0;
let geminiApiKey = localStorage.getItem('techvision_gemini_key') || '';

// DOM Elements
const video = document.getElementById('cameraVideo');
const imagePreview = document.getElementById('imagePreview');
const cameraPlaceholder = document.getElementById('cameraPlaceholder');
const scanLaser = document.getElementById('scanLaser');
const reticle = document.getElementById('reticle');
const startCameraBtn = document.getElementById('startCameraBtn');
const captureBtn = document.getElementById('captureBtn');
const liveScanBtn = document.getElementById('liveScanBtn');
const switchCameraBtn = document.getElementById('switchCameraBtn');
const stopCameraBtn = document.getElementById('stopCameraBtn');
let liveScanTimer = null;
let isLiveScanning = false;
let lastLiveDeviceId = null;
const dropZone = document.getElementById('dropZone');
const fileInput = document.getElementById('fileInput');
const browseFileBtn = document.getElementById('browseFileBtn');
const emptyResult = document.getElementById('emptyResult');
const deviceResult = document.getElementById('deviceResult');
const speakBtn = document.getElementById('speakBtn');
const speakIcon = document.getElementById('speakIcon');
const speakText = document.getElementById('speakText');
const audioPulse = document.getElementById('audioPulse');
const canvas = document.getElementById('captureCanvas');
const toastMsg = document.getElementById('toastMsg');
const settingsModal = document.getElementById('settingsModal');
const openSettingsBtn = document.getElementById('openSettingsBtn');
const closeSettingsBtn = document.getElementById('closeSettingsBtn');
const saveApiKeyBtn = document.getElementById('saveApiKeyBtn');
const geminiApiKeyInput = document.getElementById('geminiApiKeyInput');
const printReportBtn = document.getElementById('printReportBtn');
const catalogList = document.getElementById('catalogList');
const catalogSearchInput = document.getElementById('catalogSearchInput');

// Web Audio API for Futuristic Sound Effects (No external audio files needed!)
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function playSound(type) {
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.connect(gain);
  gain.connect(audioCtx.destination);

  const now = audioCtx.currentTime;

  if (type === 'beep') {
    osc.type = 'sine';
    osc.frequency.setValueAtTime(800, now);
    osc.frequency.exponentialRampToValueAtTime(1200, now + 0.1);
    gain.gain.setValueAtTime(0.2, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.15);
    osc.start(now);
    osc.stop(now + 0.15);
  } else if (type === 'scan') {
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(300, now);
    osc.frequency.linearRampToValueAtTime(900, now + 0.3);
    gain.gain.setValueAtTime(0.25, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.4);
    osc.start(now);
    osc.stop(now + 0.4);
  } else if (type === 'success') {
    osc.type = 'sine';
    osc.frequency.setValueAtTime(523.25, now); // C5
    osc.frequency.setValueAtTime(659.25, now + 0.1); // E5
    osc.frequency.setValueAtTime(783.99, now + 0.2); // G5
    gain.gain.setValueAtTime(0.3, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.4);
    osc.start(now);
    osc.stop(now + 0.4);
  }
}

// Toast Notification
function showToast(text, duration = 3000) {
  toastMsg.textContent = text;
  toastMsg.style.display = 'block';
  setTimeout(() => {
    toastMsg.style.display = 'none';
  }, duration);
}

// ---------------- TAB NAVIGATION ----------------
const tabBtns = document.querySelectorAll('.tab-btn');
tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    tabBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const tabName = btn.getAttribute('data-tab');

    document.getElementById('tabContent-camera').style.display = (tabName === 'camera') ? 'block' : 'none';
    document.getElementById('tabContent-upload').style.display = (tabName === 'upload') ? 'block' : 'none';
    document.getElementById('tabContent-catalog').style.display = (tabName === 'catalog') ? 'block' : 'none';
    document.getElementById('tabContent-quiz').style.display = (tabName === 'quiz') ? 'block' : 'none';
    const resistorTab = document.getElementById('tabContent-resistor-calc');
    if (resistorTab) resistorTab.style.display = (tabName === 'resistor-calc') ? 'block' : 'none';

    if (tabName === 'catalog') {
      renderCatalog();
    } else if (tabName === 'quiz') {
      loadQuizQuestion();
    } else if (tabName === 'resistor-calc') {
      updateResistorCalc();
    }
  });
});

// ---------------- CAMERA HANDLING ----------------
async function startCamera() {
  playSound('beep');
  try {
    if (currentStream) {
      currentStream.getTracks().forEach(track => track.stop());
    }
    const constraints = {
      video: {
        facingMode: currentFacingMode,
        width: { ideal: 1280 },
        height: { ideal: 720 }
      }
    };
    currentStream = await navigator.mediaDevices.getUserMedia(constraints);
    video.srcObject = currentStream;
    video.style.display = 'block';
    imagePreview.style.display = 'none';
    cameraPlaceholder.style.display = 'none';
    scanLaser.style.display = 'block';
    reticle.style.display = 'block';

    startCameraBtn.style.display = 'none';
    captureBtn.style.display = 'inline-flex';
    if (liveScanBtn) liveScanBtn.style.display = 'inline-flex';
    switchCameraBtn.style.display = 'inline-flex';
    stopCameraBtn.style.display = 'inline-flex';
    showToast("Kamera muvaffaqiyatli yoqildi!");
  } catch (err) {
    console.error("Kamera xatosi:", err);
    showToast("Kamerani yoqib bo'lmadi. Ruxsat berilganligini tekshiring.");
  }
}

function stopCamera() {
  stopLiveScan();
  if (currentStream) {
    currentStream.getTracks().forEach(track => track.stop());
    currentStream = null;
  }
  video.style.display = 'none';
  scanLaser.style.display = 'none';
  reticle.style.display = 'none';
  cameraPlaceholder.style.display = 'block';

  startCameraBtn.style.display = 'inline-flex';
  captureBtn.style.display = 'none';
  if (liveScanBtn) liveScanBtn.style.display = 'none';
  switchCameraBtn.style.display = 'none';
  stopCameraBtn.style.display = 'none';
}

function stopLiveScan() {
  isLiveScanning = false;
  lastLiveDeviceId = null;
  if (liveScanTimer) {
    clearInterval(liveScanTimer);
    liveScanTimer = null;
  }
  if (liveScanBtn) {
    liveScanBtn.classList.remove('btn-live-active');
    liveScanBtn.innerHTML = '<i data-lucide="radio" class="icon-sm"></i><span>Jonli AI: O\'chiq</span>';
    if (window.lucide) lucide.createIcons();
  }
}

if (liveScanBtn) {
  liveScanBtn.addEventListener('click', () => {
    if (isLiveScanning) {
      stopLiveScan();
      showToast("Jonli AI kuzatuv to'xtatildi.");
      return;
    }
    isLiveScanning = true;
    liveScanBtn.classList.add('btn-live-active');
    liveScanBtn.innerHTML = '<i data-lucide="radio" class="icon-sm"></i><span>Jonli AI: Yoniq</span>';
    if (window.lucide) lucide.createIcons();
    showToast("Jonli AI kuzatuv yoqildi! Qurilmani kameraga tuting.");

    liveScanTimer = setInterval(async () => {
      if (!isLiveScanning || !video.videoWidth || isScanning) return;
      isScanning = true;
      try {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        canvas.getContext('2d').drawImage(video, 0, 0, canvas.width, canvas.height);
        const frameUrl = canvas.toDataURL('image/jpeg', 0.75);
        await analyzeImage(frameUrl, true);
      } finally {
        isScanning = false;
      }
    }, 1800);
  });
}

switchCameraBtn.addEventListener('click', () => {
  currentFacingMode = (currentFacingMode === 'environment') ? 'user' : 'environment';
  startCamera();
});

startCameraBtn.addEventListener('click', startCamera);
stopCameraBtn.addEventListener('click', stopCamera);

// ---------------- CAPTURE & ANALYZE ----------------
captureBtn.addEventListener('click', () => {
  if (!video.videoWidth) return;
  playSound('scan');

  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  const ctx = canvas.getContext('2d');
  ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

  const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
  analyzeImage(dataUrl);
});

// ---------------- FILE UPLOAD & DRAG DROP ----------------
browseFileBtn.addEventListener('click', () => fileInput.click());
dropZone.addEventListener('click', () => fileInput.click());

fileInput.addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (file) handleImageFile(file);
});

dropZone.addEventListener('dragover', (e) => {
  e.preventDefault();
  dropZone.classList.add('dragover');
});
dropZone.addEventListener('dragleave', () => dropZone.classList.remove('dragover'));
dropZone.addEventListener('drop', (e) => {
  e.preventDefault();
  dropZone.classList.remove('dragover');
  const file = e.dataTransfer.files[0];
  if (file && file.type.startsWith('image/')) {
    handleImageFile(file);
  }
});

function handleImageFile(file) {
  const reader = new FileReader();
  reader.onload = (e) => {
    const dataUrl = e.target.result;
    // Show image on camera tab as well
    document.querySelector('[data-tab="camera"]').click();
    stopCamera();
    imagePreview.onload = () => {
      analyzeImage(dataUrl);
    };
    imagePreview.src = dataUrl;
    imagePreview.style.display = 'block';
    cameraPlaceholder.style.display = 'none';
    scanLaser.style.display = 'block';
    reticle.style.display = 'block';
  };
  reader.readAsDataURL(file);
}

// ---------------- MOBILE-NET TENSORFLOW LOADER ----------------
let mobilenetModel = null;
async function initMobileNet() {
  if (window.mobilenet) {
    try {
      mobilenetModel = await window.mobilenet.load({ version: 2, alpha: 1.0 });
      console.log("MobileNet v2 neyron tarmog'i yuklandi!");
    } catch (e) {
      console.warn("MobileNet yuklashda xatolik:", e);
    }
  }
}
window.addEventListener('load', () => {
  setTimeout(initMobileNet, 1200);
});

// ---------------- AI & HEURISTIC RECOGNITION ----------------
// ImageNet sinflarini TechVision qurilmalariga aqlli moslash
function mapImageNetToDevice(label) {
  if (!label) return null;
  const s = label.toLowerCase();
  const synonymMap = [
    { keys: ['mouse', 'computer mouse'], id: 'mouse' },
    { keys: ['monitor', 'screen', 'crt', 'television', 'desktop computer'], id: 'monitor' },
    { keys: ['keyboard', 'space bar', 'typewriter'], id: 'keyboard' },
    { keys: ['laptop', 'notebook'], id: 'laptop' },
    { keys: ['printer', 'photocopier'], id: 'printer' },
    { keys: ['projector'], id: 'projector' },
    { keys: ['scanner'], id: 'scanner' },
    { keys: ['joystick', 'gamepad'], id: 'gamepad' },
    { keys: ['cellular telephone', 'mobile phone', 'smartphone', 'iphone'], id: 'smartphone' },
    { keys: ['loudspeaker', 'speaker', 'subwoofer', 'cassette player'], id: 'speaker' },
    { keys: ['headphone', 'headset', 'earphone'], id: 'headphones' },
    { keys: ['microphone', 'mike'], id: 'microphone' },
    { keys: ['webcam', 'web camera', 'reflex camera', 'polaroid'], id: 'webcam' },
    { keys: ['usb', 'flash', 'ipod', 'lighter', 'remote control'], id: 'usb_flash' },
    { keys: ['modem', 'router'], id: 'router' },
    { keys: ['oscilloscope'], id: 'oscilloscope' },
    { keys: ['hard disc', 'hard drive'], id: 'ssd' },
    { keys: ['circuit', 'motherboard', 'arduino', 'chip'], id: 'motherboard' }
  ];
  for (const entry of synonymMap) {
    if (entry.keys.some(k => s.includes(k))) {
      const found = DEVICES_DATABASE.find(d => d.id === entry.id);
      if (found) return found;
    }
  }
  return findDeviceByKeyword(s);
}

async function analyzeImage(dataUrl, silentLive = false) {
  if (!silentLive) {
    showToast("Tasvir tahlil qilinmoqda...");
    playSound('scan');
  }

  // 0. Agar o'qitilgan Python AI serveri (api_server.py) ishlab turgan bo'lsa:
  try {
    const predictUrl = window.location.protocol === 'file:'
      ? 'http://127.0.0.1:5000/predict'
      : '/predict';
    const pyRes = await fetch(predictUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ image: dataUrl })
    });
    if (pyRes.ok) {
      const pyData = await pyRes.json();
      const matched = DEVICES_DATABASE.find(d => d.id === pyData.id);
      if (matched && (!silentLive || pyData.confidence >= 0.45)) {
        if (!silentLive || lastLiveDeviceId !== matched.id) {
          lastLiveDeviceId = matched.id;
          playSound('success');
          displayDeviceDetails(matched, `Python AI • ${Math.round(pyData.confidence * 100)}%`);
          showToast(`Python AI tanidi: ${matched.name} (${Math.round(pyData.confidence * 100)}%)`);
        }
        return;
      }
    }
  } catch (e) {
    // Python server ishlamayotgan bo'lsa, keyingisiga o'tadi
  }

  // 1. Agar foydalanuvchi yoki serverda Gemini API ulangan bo'lsa:
  if ((geminiApiKey || serverHasGemini) && !silentLive) {
    try {
      const res = await callGeminiVision(dataUrl);
      if (res) {
        playSound('success');
        displayDeviceDetails(res, 'Gemini Vision AI');
        showToast("Gemini Vision AI orqali aniqlandi!");
        return;
      }
    } catch (err) {
      console.warn("Gemini API xatosi, oflayn modelga o'tilmoqda:", err);
      showToast("Online AI xatosi, lokal modeldan foydalanilmoqda.");
    }
  }

  // 2. Agar MobileNet brauzerda yuklangan bo'lsa (Lokal neyron tarmoq):
  if (!mobilenetModel && window.mobilenet && !silentLive) {
    showToast("AI modeli yuklanmoqda, biroz kuting...");
    await initMobileNet();
  }
  if (mobilenetModel) {
    try {
      let imgElement = (!silentLive && imagePreview.style.display !== 'none') ? imagePreview : canvas;
      const predictions = await mobilenetModel.classify(imgElement, 5);
      if (predictions && predictions.length > 0) {
        console.log("MobileNet top-5:", predictions);
        for (const pred of predictions) {
          const match = mapImageNetToDevice(pred.className);
          if (match) {
            if (!silentLive || lastLiveDeviceId !== match.id) {
              lastLiveDeviceId = match.id;
              playSound('success');
              displayDeviceDetails(match, `MobileNet AI • ${Math.round(pred.probability * 100)}%`);
              showToast(`Lokal AI tanidi: ${match.name} (${Math.round(pred.probability * 100)}%)`);
            }
            return;
          }
        }
      }
    } catch (e) {
      console.warn("MobileNet classify xatosi:", e);
    }
  }

  if (silentLive) return;

  showToast("Qurilma aniq tanilmadi. Aniqroq rasm yuklang yoki Gemini API kalitini kiriting.", 4500);
}

let serverHasGemini = false;
async function checkServerGemini() {
  if (window.location.protocol === 'file:') return;
  try {
    const r = await fetch('/api/gemini-status');
    if (r.ok) {
      const d = await r.json();
      serverHasGemini = Boolean(d.configured);
      updateApiBtnStatus();
    }
  } catch (e) {}
}

async function fetchGeminiAPI(requestBody) {
  const url = geminiApiKey
    ? `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${geminiApiKey}`
    : '/api/gemini';
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(requestBody)
  });
  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`Gemini API xatosi (${response.status}): ${errText}`);
  }
  return response.json();
}

// Call Google Gemini Vision API
async function callGeminiVision(dataUrl) {
  const base64Data = dataUrl.split(',')[1];

  const prompt = `Siz texnik qurilmalar, kompyuter jihozlari va elektronika bo'yicha kuchli mutaxassissiz. 
Ushbu rasmdagi texnik qurilma yoki elektron komponentni aniqlang.
Javobni FAQAT quyidagi JSON formatida qaytaring:
{
  "id": "agar quyidagilardan biri bo'lsa aniq ID sini yozing, bo'lmasa 'generic': mouse, monitor, keyboard, printer, laptop, speaker, headphones, usb_flash, webcam, microphone, scanner, projector, system_unit, graphics_tablet, gamepad, ups, network_switch, smartphone, arduino_uno, raspberry_pi, motherboard, cpu, ram, gpu, multimeter, resistor, capacitor, transistor, esp32, ultrasonic_sensor, ssd, power_supply, router, oscilloscope, oled_display",
  "name": "Qurilmaning nomi (masalan: Kompyuter Sichqonchasi, Monitor, Arduino Uno)",
  "category": "Kategoriya (masalan: Tashqi Kompyuter Qurilmalari, Elektron komponentlar)",
  "en_name": "Inglizcha nomi",
  "purpose": "Ushbu qurilma nima qilishi va uning asosiy vazifasi (o'zbek tilida 2-3 ta batafsil jumla)",
  "how_it_works": "Qanday ishlashi va ishlash prinsipi (o'zbek tilida)",
  "structure": [
    {"part": "Qism nomi", "desc": "Bu qism nima vazifa bajaradi"},
    {"part": "Qism nomi 2", "desc": "Bu qism nima vazifa bajaradi"}
  ],
  "specs": {
    "Xarakteristika 1": "Qiymati",
    "Xarakteristika 2": "Qiymati"
  },
  "applications": "Qaysi sohalarda qo'llanilishi",
  "wiring": "Kompyuterga qanday interfeys/protokol orqali ulanishi (masalan: USB HID, HDMI, UVC, Bluetooth)",
  "code_sample": "Dasturchilar uchun ushbu qurilma bilan ishlaydigan qisqa Python yoki JavaScript kod namunasi"
}`;

  const requestBody = {
    contents: [{
      parts: [
        { text: prompt },
        { inlineData: { mimeType: "image/jpeg", data: base64Data } }
      ]
    }]
  };

  const json = await fetchGeminiAPI(requestBody);
  const textOutput = json.candidates[0].content.parts[0].text;
  const cleaned = textOutput.replace(/```json/g, '').replace(/```/g, '').trim();
  return JSON.parse(cleaned);
}

// ---------------- DISPLAY RESULT IN RIGHT PANEL ----------------
function displayDeviceDetails(device, aiSourceLabel = '') {
  currentDevice = device;
  saveToHistory(device);

  const aiBadge = document.getElementById('resAiBadge');
  if (aiBadge) {
    if (aiSourceLabel) {
      aiBadge.textContent = aiSourceLabel;
      aiBadge.style.display = 'inline-block';
    } else {
      aiBadge.style.display = 'none';
    }
  }

  emptyResult.style.display = 'none';
  deviceResult.style.display = 'block';

  if (typeof window.render3DDeviceModel === 'function') {
    window.render3DDeviceModel(device);
  }

  const iconMap = {
    mouse: 'mouse', monitor: 'monitor', keyboard: 'keyboard', printer: 'printer',
    laptop: 'laptop', speaker: 'speaker', headphones: 'headphones', usb_flash: 'hard-drive',
    webcam: 'webcam', microphone: 'mic', scanner: 'scan-line', projector: 'projector',
    system_unit: 'pc-case', graphics_tablet: 'pen-tool', gamepad: 'gamepad-2',
    ups: 'battery-charging', network_switch: 'network', smartphone: 'smartphone',
    arduino_uno: 'cpu', raspberry_pi: 'circuit-board',
    motherboard: 'server', cpu: 'cpu', ram: 'memory-stick', gpu: 'tv',
    multimeter: 'gauge', resistor: 'activity', capacitor: 'battery-charging',
    transistor: 'sliders', esp32: 'wifi', ultrasonic_sensor: 'radar',
    router: 'router', ssd: 'hard-drive', power_supply: 'zap', oled_display: 'monitor'
  };
  const lucideName = iconMap[device.id] || 'cpu';
  document.getElementById('resIcon').innerHTML = `<i data-lucide="${lucideName}" class="icon-lg"></i>`;
  if (window.lucide) lucide.createIcons();
  document.getElementById('resTitle').textContent = device.name;
  document.getElementById('resCategory').textContent = device.category || 'Elektronika';
  document.getElementById('resEnTitle').textContent = device.en_name || '';

  document.getElementById('resPurpose').textContent = device.purpose || "Vazifasi kiritilmagan.";
  document.getElementById('resHowItWorks').textContent = device.how_it_works || "Ishlash prinsipi haqida ma'lumot mavjud.";

  // Structure Parts
  const structContainer = document.getElementById('resStructure');
  structContainer.innerHTML = '';
  if (device.structure && Array.isArray(device.structure)) {
    device.structure.forEach(item => {
      const el = document.createElement('div');
      el.className = 'part-item';
      el.innerHTML = `
        <div class="part-name">${item.part}</div>
        <div class="part-desc">${item.desc}</div>
      `;
      structContainer.appendChild(el);
    });
  }

  // Specs Table
  const specsTableBody = document.querySelector('#resSpecsTable tbody');
  specsTableBody.innerHTML = '';
  if (device.specs) {
    for (const [key, val] of Object.entries(device.specs)) {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td class="spec-key">${key}</td>
        <td class="spec-value">${val}</td>
      `;
      specsTableBody.appendChild(row);
    }
  }

  document.getElementById('resApplications').textContent = device.applications || "Turli xil sohalarda keng qo'llaniladi.";

  // Wiring and Connection Guide
  const wiringSection = document.getElementById('resWiringSection');
  const wiringText = document.getElementById('resWiringText');
  if (device.wiring) {
    wiringSection.style.display = 'block';
    wiringText.textContent = device.wiring;
  } else {
    wiringSection.style.display = 'none';
  }

  // Code Snippet
  const codeSection = document.getElementById('resCodeSection');
  const codeBlock = document.getElementById('resCodeBlock');
  if (device.code_sample) {
    codeSection.style.display = 'block';
    codeBlock.textContent = device.code_sample;
  } else {
    codeSection.style.display = 'none';
  }

  // Reset speech button state
  stopSpeaking();
}

// Copy Code Button
const copyCodeBtn = document.getElementById('copyCodeBtn');
if (copyCodeBtn) {
  copyCodeBtn.addEventListener('click', () => {
    const code = document.getElementById('resCodeBlock').textContent;
    if (code) {
      navigator.clipboard.writeText(code);
      showToast("📋 Kod muvaffaqiyatli nusxalandi!");
      playSound('beep');
    }
  });
}

// ---------------- AUDIO VISUALIZER (MULTIMEDIA EQUALIZER) ----------------
const visualizerCanvas = document.getElementById('audioVisualizer');
const vCtx = visualizerCanvas ? visualizerCanvas.getContext('2d') : null;
let animFrameId = null;

function startVisualizer() {
  if (!visualizerCanvas || !vCtx) return;
  visualizerCanvas.style.display = 'block';
  
  function drawBars() {
    if (!isSpeaking) {
      vCtx.clearRect(0, 0, visualizerCanvas.width, visualizerCanvas.height);
      visualizerCanvas.style.display = 'none';
      return;
    }
    vCtx.clearRect(0, 0, visualizerCanvas.width, visualizerCanvas.height);
    const bars = 7;
    const barWidth = 8;
    const gap = 5;
    for (let i = 0; i < bars; i++) {
      const height = Math.random() * (visualizerCanvas.height - 6) + 4;
      const x = i * (barWidth + gap) + 6;
      const y = visualizerCanvas.height - height;
      const grad = vCtx.createLinearGradient(0, y, 0, visualizerCanvas.height);
      grad.addColorStop(0, '#06b6d4');
      grad.addColorStop(1, '#10b981');
      vCtx.fillStyle = grad;
      vCtx.fillRect(x, y, barWidth, height);
    }
    animFrameId = requestAnimationFrame(drawBars);
  }
  drawBars();
}

function stopVisualizer() {
  if (animFrameId) cancelAnimationFrame(animFrameId);
  if (visualizerCanvas && vCtx) {
    vCtx.clearRect(0, 0, visualizerCanvas.width, visualizerCanvas.height);
    visualizerCanvas.style.display = 'none';
  }
}

// ---------------- MULTIMEDIA AUDIO / SPEECH SYNTHESIS ----------------
let synth = window.speechSynthesis;
let cachedVoices = [];
let speechQueue = [];
let isSpeaking = false;

if (synth) {
  cachedVoices = synth.getVoices();
  synth.onvoiceschanged = () => {
    cachedVoices = synth.getVoices();
  };
}

function adaptUzbekForTurkishVoice(text) {
  return text
    .replace(/o['‘’`]/gi, 'ö')
    .replace(/g['‘’`]/gi, 'ğ')
    .replace(/sh/gi, 'ş')
    .replace(/ch/gi, 'ç')
    .replace(/x/gi, 'h');
}

function speakNextChunk(voice, isTurkish) {
  if (!isSpeaking || speechQueue.length === 0) {
    stopSpeaking();
    return;
  }
  const chunk = speechQueue.shift();
  const utter = new SpeechSynthesisUtterance(isTurkish ? adaptUzbekForTurkishVoice(chunk) : chunk);
  utter.rate = 0.96;
  utter.pitch = 1.0;
  if (voice) {
    utter.voice = voice;
    utter.lang = voice.lang;
  }
  utter.onend = () => speakNextChunk(voice, isTurkish);
  utter.onerror = () => stopSpeaking();
  synth.speak(utter);
}

function toggleSpeech() {
  if (!currentDevice || !synth) return;

  if (isSpeaking) {
    stopSpeaking();
    return;
  }

  if (synth.speaking) {
    synth.cancel();
  }

  let voiceText = `Qurilma: ${currentDevice.name}. `;
  voiceText += `Vazifasi: ${currentDevice.purpose}. `;
  voiceText += `Ishlash prinsipi: ${currentDevice.how_it_works}. `;
  if (currentDevice.structure && currentDevice.structure.length > 0) {
    voiceText += `Asosiy qismlari: `;
    currentDevice.structure.slice(0, 4).forEach(part => {
      voiceText += `${part.part}. `;
    });
  }

  const voices = cachedVoices.length ? cachedVoices : synth.getVoices();
  const uzVoice = voices.find(v => v.lang.toLowerCase().startsWith('uz'));
  const trVoice = voices.find(v => v.lang.toLowerCase().startsWith('tr'));
  const enVoice = voices.find(v => v.lang.toLowerCase().startsWith('en'));
  const chosenVoice = uzVoice || trVoice || enVoice || null;
  const isTurkish = !uzVoice && Boolean(trVoice);

  speechQueue = voiceText
    .split(/(?<=[.!?])\s+/)
    .map(s => s.trim())
    .filter(Boolean);

  isSpeaking = true;
  speakIcon.innerHTML = '<i data-lucide="pause" class="icon-sm"></i>';
  if (window.lucide) lucide.createIcons();
  speakText.textContent = "To'xtatish";
  audioPulse.classList.add('playing');
  startVisualizer();

  speakNextChunk(chosenVoice, isTurkish);
}

function stopSpeaking() {
  speechQueue = [];
  if (synth && synth.speaking) {
    synth.cancel();
  }
  isSpeaking = false;
  speakIcon.innerHTML = '<i data-lucide="volume-2" class="icon-sm"></i>';
  if (window.lucide) lucide.createIcons();
  speakText.textContent = 'Tinglash';
  audioPulse.classList.remove('playing');
  stopVisualizer();
}

speakBtn.addEventListener('click', toggleSpeech);

// ---------------- QUICK SAMPLES CHIPS ----------------
document.querySelectorAll('.sample-chip').forEach(btn => {
  btn.addEventListener('click', () => {
    const id = btn.getAttribute('data-id');
    const dev = DEVICES_DATABASE.find(d => d.id === id);
    if (dev) {
      playSound('beep');
      displayDeviceDetails(dev);
      showToast(`Tanlandi: ${dev.name}`);
    }
  });
});

// ---------------- CATALOG RENDERING ----------------
let activeCatalogCategory = 'all';

function renderCatalog(filterText = '') {
  catalogList.innerHTML = '';
  const externalSet = ['monitor', 'keyboard', 'laptop', 'mouse', 'printer', 'scanner', 'projector', 'system_unit', 'graphics_tablet', 'gamepad', 'speaker', 'headphones', 'usb_flash', 'webcam', 'microphone', 'smartphone', 'external_hdd', 'usb_hub', 'vr_headset', 'printer_3d', 'smartwatch'];
  const internalSet = ['motherboard', 'cpu', 'ram', 'gpu', 'ssd', 'hdd', 'cpu_cooler', 'power_supply', 'ups', 'power_bank'];

  const filtered = DEVICES_DATABASE.filter(d => {
    if (activeCatalogCategory === 'external' && !externalSet.includes(d.id)) return false;
    if (activeCatalogCategory === 'internal' && !internalSet.includes(d.id)) return false;
    if (activeCatalogCategory === 'iot' && (externalSet.includes(d.id) || internalSet.includes(d.id))) return false;
    const q = filterText.toLowerCase();
    return d.name.toLowerCase().includes(q) ||
           d.en_name.toLowerCase().includes(q) ||
           d.category.toLowerCase().includes(q);
  });

  const externalIds = ['monitor', 'keyboard', 'laptop', 'mouse', 'printer', 'speaker', 'headphones', 'usb_flash', 'webcam', 'microphone', 'scanner', 'projector', 'system_unit', 'graphics_tablet', 'gamepad', 'ups', 'network_switch', 'smartphone'];
  filtered.sort((a, b) => {
    const ia = externalIds.indexOf(a.id);
    const ib = externalIds.indexOf(b.id);
    if (ia !== -1 && ib !== -1) return ia - ib;
    if (ia !== -1) return -1;
    if (ib !== -1) return 1;
    return 0;
  });

  const iconMap = {
    mouse: 'mouse', monitor: 'monitor', keyboard: 'keyboard', printer: 'printer',
    laptop: 'laptop', speaker: 'speaker', headphones: 'headphones', usb_flash: 'hard-drive',
    webcam: 'webcam', microphone: 'mic', scanner: 'scan-line', projector: 'projector',
    system_unit: 'pc-case', graphics_tablet: 'pen-tool', gamepad: 'gamepad-2',
    ups: 'battery-charging', network_switch: 'network', smartphone: 'smartphone',
    arduino_uno: 'cpu', raspberry_pi: 'circuit-board',
    motherboard: 'server', cpu: 'cpu', ram: 'memory-stick', gpu: 'tv',
    multimeter: 'gauge', resistor: 'activity', capacitor: 'battery-charging',
    transistor: 'sliders', esp32: 'wifi', ultrasonic_sensor: 'radar',
    router: 'router', ssd: 'hard-drive', power_supply: 'zap', oled_display: 'monitor'
  };

  filtered.forEach(d => {
    const item = document.createElement('div');
    item.className = 'catalog-item';
    const lucideIcon = iconMap[d.id] || 'cpu';
    item.innerHTML = `
      <div class="catalog-icon"><i data-lucide="${lucideIcon}" class="icon-lg"></i></div>
      <div class="catalog-name">${d.name}</div>
      <div class="catalog-category">${d.category}</div>
    `;
    item.addEventListener('click', () => {
      displayDeviceDetails(d);
      playSound('beep');
      showToast(`Katalogdan ochildi: ${d.name}`);
    });
    catalogList.appendChild(item);
  });
  if (window.lucide) lucide.createIcons();

  if (filterText && filterText.trim().length >= 2) {
    const onlineBtn = document.createElement('button');
    onlineBtn.className = 'btn btn-primary';
    onlineBtn.style.cssText = 'grid-column: 1 / -1; justify-content: center; margin-top: 6px;';
    onlineBtn.innerHTML = `<i data-lucide="globe" class="icon-sm"></i><span>"${filterText.trim()}" ni Onlayn (Wikipedia / AI) dan topish</span>`;
    onlineBtn.addEventListener('click', () => searchOnlineDevice(filterText.trim()));
    catalogList.appendChild(onlineBtn);
    if (window.lucide) lucide.createIcons();
  }
}

async function searchOnlineDevice(query) {
  showToast(`"${query}" bo'yicha onlayn ma'lumot qidirilmoqda...`);

  // 1. Agar Gemini API ulangan bo'lsa, to'liq o'zbekcha pasport yaratish
  if (geminiApiKey || serverHasGemini) {
    try {
      const prompt = `Siz texnik qurilmalar va IT bo'yicha mutaxassissiz. "${query}" qurilmasi haqida FAQAT JSON formatida javob bering:
{
  "id": "generic",
  "name": "${query}",
  "category": "Texnik / Kompyuter Qurilmasi",
  "en_name": "${query}",
  "purpose": "Vazifasi (o'zbek tilida 2-3 jumla)",
  "how_it_works": "Ishlash prinsipi (o'zbek tilida)",
  "structure": [{"part": "Asosiy qism 1", "desc": "Vazifasi"}, {"part": "Asosiy qism 2", "desc": "Vazifasi"}],
  "specs": {"Tur": "IT / Elektronika", "Interfeys": "Standart"},
  "applications": "Qo'llanilish sohalari",
  "wiring": "Ulanish tartibi",
  "code_sample": "// ${query} uchun namuna"
}`;
      const json = await fetchGeminiAPI({ contents: [{ parts: [{ text: prompt }] }] });
      const txt = json.candidates[0].content.parts[0].text.replace(/```json/g, '').replace(/```/g, '').trim();
      const parsed = JSON.parse(txt);
      playSound('success');
      displayDeviceDetails(parsed, 'Gemini AI Qidiruv');
      return;
    } catch (e) {
      console.warn("Gemini search xatosi:", e);
    }
  }

  // 2. Kalitsiz bepul Wikipedia API (UZ -> EN)
  for (const lang of ['uz', 'en']) {
    try {
      const searchRes = await fetch(`https://${lang}.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(query)}&format=json&origin=*`);
      const searchJson = await searchRes.json();
      const topTitle = searchJson?.query?.search?.[0]?.title;
      if (!topTitle) continue;

      const sumRes = await fetch(`https://${lang}.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(topTitle)}`);
      if (!sumRes.ok) continue;
      const sum = await sumRes.json();
      if (sum && sum.extract) {
        playSound('success');
        displayDeviceDetails({
          id: query.toLowerCase(),
          name: sum.title || query,
          category: `Wikipedia (${lang.toUpperCase()}) Onlayn Baza`,
          en_name: topTitle,
          purpose: sum.extract,
          how_it_works: sum.description || "Wikipedia ochiq ensiklopediyasidan olingan texnik ma'lumot.",
          structure: [
            { part: "Manba", desc: `Wikipedia (${lang.toUpperCase()}) rasmiy maqolasi` },
            { part: "To'liq havola", desc: sum.content_urls?.desktop?.page || "-" }
          ],
          specs: { "Manba": `Wikipedia ${lang.toUpperCase()}`, "Turi": sum.description || "Texnologiya" },
          applications: "Ta'lim, tadqiqot va dasturlash amaliyoti."
        }, `Wikipedia (${lang.toUpperCase()})`);
        showToast(`Topildi: ${sum.title}`);
        return;
      }
    } catch (e) {
      console.warn(`Wikipedia (${lang}) xatosi:`, e);
    }
  }

  showToast(`"${query}" bo'yicha ma'lumot topilmadi.`);
}

catalogSearchInput.addEventListener('input', (e) => {
  renderCatalog(e.target.value);
});

document.querySelectorAll('.filter-pill').forEach(pill => {
  pill.addEventListener('click', () => {
    document.querySelectorAll('.filter-pill').forEach(p => p.classList.remove('active'));
    pill.classList.add('active');
    activeCatalogCategory = pill.getAttribute('data-cat') || 'all';
    renderCatalog(catalogSearchInput.value);
  });
});

// ---------------- INTERACTIVE QUIZ MODE ----------------
const QUIZ_QUESTIONS = [
  {
    q: "Elektronikada mikrokontrollerning ochiq kodli, ATmega328P chipli eng mashhur ko'k platasi qaysi?",
    options: ["Arduino Uno", "Raspberry Pi", "Videokarta", "Kondensator"],
    answer: 0
  },
  {
    q: "Kompyuterda barcha komponentlarni (CPU, RAM, GPU) bir-biriga bog'lovchi bosh plata nima deyiladi?",
    options: ["Quvvat bloki", "Ona plata (Motherboard)", "Router", "SSD"],
    answer: 1
  },
  {
    q: "Elektr zanjirida tok, kuchlanish va qarshilikni o'lchovchi universal asbob nima?",
    options: ["Kavsharlagich", "Ossillograf", "Raqamli Multimetr (Tester)", "L298N drayveri"],
    answer: 2
  },
  {
    q: "Elektr zaryadini to'plab, shovqin va pulsatsiyalarni tekislovchi detal nima?",
    options: ["Rezistor", "Kondensator", "Tranzistor", "Svetodiod"],
    answer: 1
  },
  {
    q: "Ultratovush to'lqinlari yordamida to'siqqacha bo'lgan masofani aniqlovchi datchik qaysi?",
    options: ["HC-SR04", "ESP32", "ATmega328", "LM317"],
    answer: 0
  },
  {
    q: "Ekrandagi kursorni boshqarish va buyruqlarni tanlash uchun ishlatiladigan kiritish qurilmasi qaysi?",
    options: ["Monitor", "Kompyuter Sichqonchasi", "Printer", "Kalonka"],
    answer: 1
  },
  {
    q: "Kompyuterdagi matn va rasmlarni qog'ozga chop etib chiqaruvchi tashqi qurilma nima?",
    options: ["Klaviatura", "Veb-kamera", "Printer", "USB Fleshka"],
    answer: 2
  },
  {
    q: "Kompyuterdan kelayotgan grafik va video ma'lumotlarni ekranda ko'rsatuvchi asosiy chiqarish qurilmasi qaysi?",
    options: ["Monitor", "Mikrofon", "Sichqoncha", "Quloqchin"],
    answer: 0
  },
  {
    q: "Sichqoncha va klaviatura kompyuterga odatda qaysi standart protokol orqali ulanadi?",
    options: ["SMTP", "USB HID", "FTP", "DNS"],
    answer: 1
  },
  {
    q: "Elektr toki o'chib qolganda kompyuterni darhol zaxira batareyadan quvvatlab turuvchi qurilma nima?",
    options: ["UPS", "Switch", "Skaner", "Geympad"],
    answer: 0
  },
  {
    q: "Lokal tarmoqdagi (LAN) kompyuterlarni MAC-manzil bo'yicha bog'laydigan qurilma qaysi?",
    options: ["Proyektor", "Tarmoq Kommutatori (Switch)", "Grafik planshet", "Kalonka"],
    answer: 1
  }
];

function loadQuizQuestion() {
  const current = QUIZ_QUESTIONS[currentQuizIndex];
  document.getElementById('quizQuestion').textContent = `${currentQuizIndex + 1}-Savol: ${current.q}`;

  const optContainer = document.getElementById('quizOptions');
  optContainer.innerHTML = '';

  current.options.forEach((opt, idx) => {
    const btn = document.createElement('button');
    btn.className = 'quiz-opt-btn';
    btn.textContent = `${['A', 'B', 'C', 'D'][idx]}) ${opt}`;
    btn.addEventListener('click', () => checkAnswer(idx, btn));
    optContainer.appendChild(btn);
  });
}

function checkAnswer(chosenIdx, btnEl) {
  const current = QUIZ_QUESTIONS[currentQuizIndex];
  const allBtns = document.querySelectorAll('.quiz-opt-btn');
  allBtns.forEach(b => b.disabled = true);

  if (chosenIdx === current.answer) {
    btnEl.classList.add('correct');
    playSound('success');
    quizScore++;
  } else {
    btnEl.classList.add('wrong');
    allBtns[current.answer].classList.add('correct');
  }

  const scoreEl = document.getElementById('quizScoreText');
  if (scoreEl) scoreEl.textContent = `Ball: ${quizScore} / ${QUIZ_QUESTIONS.length}`;
}

document.getElementById('nextQuizBtn').addEventListener('click', () => {
  currentQuizIndex = (currentQuizIndex + 1) % QUIZ_QUESTIONS.length;
  loadQuizQuestion();
});

// ---------------- PRINT / REPORT ----------------
printReportBtn.addEventListener('click', () => {
  if (!currentDevice) {
    showToast("Avval biror qurilmani tanlang!");
    return;
  }
  window.print();
});

// ---------------- SETTINGS MODAL ----------------
openSettingsBtn.addEventListener('click', () => {
  geminiApiKeyInput.value = geminiApiKey;
  settingsModal.style.display = 'flex';
});

closeSettingsBtn.addEventListener('click', () => {
  settingsModal.style.display = 'none';
});

saveApiKeyBtn.addEventListener('click', () => {
  geminiApiKey = geminiApiKeyInput.value.trim();
  localStorage.setItem('techvision_gemini_key', geminiApiKey);
  settingsModal.style.display = 'none';
  updateApiBtnStatus();
  checkServerGemini();
  showToast(geminiApiKey ? "Gemini API kalit ulandi!" : "API kalit o'chirildi.");
});

function updateApiBtnStatus() {
  if (!openSettingsBtn) return;
  const label = openSettingsBtn.querySelector('span');
  if (geminiApiKey || serverHasGemini) {
    openSettingsBtn.classList.add('btn-live-active');
    if (label) label.textContent = serverHasGemini && !geminiApiKey ? 'Gemini AI: Server' : 'Gemini AI: Ulangan';
  } else {
    openSettingsBtn.classList.remove('btn-live-active');
    if (label) label.textContent = 'Gemini AI API';
  }
}

// ---------------- RESISTOR CALCULATOR LOGIC ----------------
const COLOR_HEX_MAP = {
  0: '#000000', // Qora
  1: '#8b5a2b', // Jigarrang
  2: '#ef4444', // Qizil
  3: '#ff7f00', // Apelsin
  4: '#facc15', // Sariq
  5: '#10b981', // Yashil
  6: '#3b82f6', // Moviy
  7: '#a855f7', // Binafsha
  8: '#6b7280', // Kulrang
  9: '#ffffff', // Oq
  gold: '#ffd700',
  silver: '#c0c0c0'
};

function updateResistorCalc() {
  const b1 = parseInt(document.getElementById('band1Select')?.value || 1);
  const b2 = parseInt(document.getElementById('band2Select')?.value || 0);
  const mult = parseFloat(document.getElementById('band3Select')?.value || 1000);
  const tol = document.getElementById('band4Select')?.value || '5';

  const rect1 = document.getElementById('svgBand1');
  const rect2 = document.getElementById('svgBand2');
  const rect3 = document.getElementById('svgBand3');
  const rect4 = document.getElementById('svgBand4');

  if (rect1) rect1.setAttribute('fill', COLOR_HEX_MAP[b1] || '#8b5a2b');
  if (rect2) rect2.setAttribute('fill', COLOR_HEX_MAP[b2] || '#000000');
  
  let multKey = 0;
  if (mult === 1) multKey = 0;
  else if (mult === 10) multKey = 1;
  else if (mult === 100) multKey = 2;
  else if (mult === 1000) multKey = 3;
  else if (mult === 10000) multKey = 4;
  else if (mult === 100000) multKey = 5;
  else if (mult === 1000000) multKey = 6;
  if (rect3) rect3.setAttribute('fill', COLOR_HEX_MAP[multKey] || '#ff7f00');

  if (rect4) rect4.setAttribute('fill', tol === '5' ? COLOR_HEX_MAP.gold : COLOR_HEX_MAP.silver);

  const totalOhms = (b1 * 10 + b2) * mult;
  let formatted = '';
  if (totalOhms >= 1000000) {
    formatted = (totalOhms / 1000000).toFixed(1).replace('.0', '') + ' MΩ';
  } else if (totalOhms >= 1000) {
    formatted = (totalOhms / 1000).toFixed(1).replace('.0', '') + ' kΩ';
  } else {
    formatted = totalOhms + ' Ω';
  }

  const resultEl = document.getElementById('calcResValue');
  if (resultEl) {
    resultEl.textContent = `${formatted} ±${tol}%`;
  }
}

['band1Select', 'band2Select', 'band3Select', 'band4Select'].forEach(id => {
  const el = document.getElementById(id);
  if (el) el.addEventListener('change', updateResistorCalc);
});

// ---------------- RECENT HISTORY (LOCALSTORAGE) ----------------
const HISTORY_KEY = 'techvision_history_v1';
let deviceHistory = [];
try {
  deviceHistory = JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]');
} catch (e) {
  deviceHistory = [];
}

function saveToHistory(device) {
  if (!device || !device.name) return;
  deviceHistory = deviceHistory.filter(d => d.name !== device.name);
  deviceHistory.unshift(device);
  if (deviceHistory.length > 8) deviceHistory.pop();
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(deviceHistory));
  } catch (e) {}
  renderHistory();
}

function renderHistory() {
  const bar = document.getElementById('historyBar');
  const chips = document.getElementById('historyChips');
  if (!bar || !chips) return;
  if (deviceHistory.length === 0) {
    bar.style.display = 'none';
    return;
  }
  bar.style.display = 'block';
  chips.innerHTML = '';
  deviceHistory.forEach(dev => {
    const btn = document.createElement('button');
    btn.className = 'sample-chip';
    btn.innerHTML = `<i data-lucide="history" class="icon-xs"></i> ${dev.name}`;
    btn.addEventListener('click', () => {
      playSound('beep');
      displayDeviceDetails(dev);
    });
    chips.appendChild(btn);
  });
  if (window.lucide) lucide.createIcons();
}

const clearHistoryBtn = document.getElementById('clearHistoryBtn');
if (clearHistoryBtn) {
  clearHistoryBtn.addEventListener('click', () => {
    deviceHistory = [];
    localStorage.removeItem(HISTORY_KEY);
    renderHistory();
    showToast("Tarix tozalandi.");
  });
}

// Initialize default view with external computer monitor
window.addEventListener('DOMContentLoaded', () => {
  updateApiBtnStatus();
  checkServerGemini();
  renderHistory();
  const defaultDev = DEVICES_DATABASE.find(d => d.id === 'monitor') || DEVICES_DATABASE[0];
  displayDeviceDetails(defaultDev);
  if (window.lucide) lucide.createIcons();
});

// ---------------- AI Q&A ASSISTANT ----------------
const aiChatInput = document.getElementById('aiChatInput');
const aiChatSendBtn = document.getElementById('aiChatSendBtn');
const aiChatAnswer = document.getElementById('aiChatAnswer');

async function askDeviceQuestion() {
  if (!currentDevice || !aiChatInput) return;
  const q = aiChatInput.value.trim();
  if (!q) return;

  aiChatAnswer.style.display = 'block';
  aiChatAnswer.textContent = "Javob tayyorlanmoqda...";

  if (geminiApiKey || serverHasGemini) {
    try {
      const prompt = `Foydalanuvchi "${currentDevice.name}" (${currentDevice.en_name || ''}) qurilmasi haqida so'ramoqda: "${q}". O'zbek tilida qisqa, aniq va amaliy (agar kerak bo'lsa dasturlash kodi bilan) javob bering.`;
      const json = await fetchGeminiAPI({ contents: [{ parts: [{ text: prompt }] }] });
      aiChatAnswer.textContent = json.candidates[0].content.parts[0].text;
      return;
    } catch (e) {
      console.warn("AI Chat xatosi:", e);
    }
  }

  // Lokal aqlli javob (kalit kiritilmagan bo'lsa)
  const lower = q.toLowerCase();
  if (lower.includes('kod') || lower.includes('python') || lower.includes('dastur')) {
    aiChatAnswer.textContent = currentDevice.code_sample
      ? `Kod namunasi:\n${currentDevice.code_sample}`
      : `${currentDevice.name} bilan ishlash uchun odatda ${currentDevice.wiring || 'USB / standart OS drayverlari'} ishlatiladi.`;
  } else if (lower.includes('ulan') || lower.includes('port') || lower.includes('kabel')) {
    aiChatAnswer.textContent = currentDevice.wiring || currentDevice.how_it_works;
  } else {
    aiChatAnswer.textContent = `${currentDevice.name}: ${currentDevice.purpose} (Batafsil AI javobi uchun tepadan Gemini AI kalitini ulang.)`;
  }
}

if (aiChatSendBtn) aiChatSendBtn.addEventListener('click', askDeviceQuestion);
if (aiChatInput) aiChatInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') askDeviceQuestion(); });

