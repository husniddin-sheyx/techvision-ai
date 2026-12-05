/**
 * TECHVISION AI - INTERAKTIV 3D MAKET GENERATORI (Three.js)
 * Qurilma aniqlanganda uning 360° interaktiv 3D modelini chizib beradi.
 */

(function () {
  let scene, camera, renderer, currentGroup, gridHelper;
  let animFrameId = null;
  let isAutoRotating = true;
  let isWireframe = false;
  let isExploded = false;
  let isARMode = false;
  let arStream = null;
  let isDragging = false;
  let prevMouse = { x: 0, y: 0 };
  let targetRotX = 0.35;
  let targetRotY = 0.5;
  let targetZoom = 6.2;
  let animatedParts = [];
  let isInitialized = false;

  function init3DViewer() {
    if (isInitialized) return true;
    const container = document.getElementById('model3dContainer');
    if (!container) return false;
    if (typeof THREE === 'undefined') {
      container.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:100%;color:#a1a1aa;font-size:0.82rem;text-align:center;padding:16px;">3D dvijok (Three.js) yuklanmoqda... Internet aloqasini tekshiring.</div>';
      return false;
    }

    const width = container.clientWidth || 460;
    const height = container.clientHeight || 280;

    scene = new THREE.Scene();

    camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 1.2, targetZoom);
    camera.lookAt(0, 0, 0);

    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Studio Lighting (Hemisphere + Key + Rim lights for crisp 3D depth)
    const hemi = new THREE.HemisphereLight(0xe0f2fe, 0x18181b, 0.9);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.15);
    keyLight.position.set(5, 8, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 0.65);
    rimLight.position.set(-5, 4, -5);
    scene.add(rimLight);

    const fillLight = new THREE.PointLight(0xffffff, 0.5, 25);
    fillLight.position.set(0, -3, 5);
    scene.add(fillLight);

    // Subtle cyber grid floor
    gridHelper = new THREE.GridHelper(10, 16, 0x38bdf8, 0x1e293b);
    gridHelper.position.y = -1.35;
    gridHelper.material.opacity = 0.35;
    gridHelper.material.transparent = true;
    scene.add(gridHelper);

    // Mouse & Touch Orbit Controls
    const dom = renderer.domElement;
    dom.style.cursor = 'grab';
    dom.style.touchAction = 'none';

    dom.addEventListener('pointerdown', (e) => {
      isDragging = true;
      prevMouse = { x: e.clientX, y: e.clientY };
      dom.style.cursor = 'grabbing';
    });

    window.addEventListener('pointermove', (e) => {
      if (!isDragging) return;
      const dx = e.clientX - prevMouse.x;
      const dy = e.clientY - prevMouse.y;
      targetRotY += dx * 0.012;
      targetRotX = Math.max(-1.3, Math.min(1.3, targetRotX + dy * 0.012));
      prevMouse = { x: e.clientX, y: e.clientY };
    });

    window.addEventListener('pointerup', () => {
      isDragging = false;
      dom.style.cursor = 'grab';
    });

    dom.addEventListener('wheel', (e) => {
      e.preventDefault();
      targetZoom = Math.max(2.8, Math.min(11, targetZoom + e.deltaY * 0.004));
    }, { passive: false });

    // Resize observer
    window.addEventListener('resize', () => {
      if (!container || !renderer || !camera) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w > 0 && h > 0) {
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    });

    // Control buttons
    const autoBtn = document.getElementById('btn3dAutoRotate');
    const explodeBtn = document.getElementById('btn3dExplode');
    const wireBtn = document.getElementById('btn3dWireframe');
    const zoomInBtn = document.getElementById('btn3dZoomIn');
    const zoomOutBtn = document.getElementById('btn3dZoomOut');
    const resetBtn = document.getElementById('btn3dReset');
    const arBtn = document.getElementById('btn3dAR');
    const arVideo = document.getElementById('arVideoBackground');
    const fullBtn = document.getElementById('btn3dFullscreen');
    const card3d = document.querySelector('.model3d-card');

    function resize3D() {
      if (!container || !renderer || !camera) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w > 0 && h > 0) {
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    }

    if (zoomInBtn) {
      zoomInBtn.addEventListener('click', () => {
        targetZoom = Math.max(2.6, targetZoom - 0.8);
      });
    }

    if (zoomOutBtn) {
      zoomOutBtn.addEventListener('click', () => {
        targetZoom = Math.min(11, targetZoom + 0.8);
      });
    }

    if (arBtn && arVideo) {
      arBtn.addEventListener('click', async () => {
        if (isARMode) {
          isARMode = false;
          arBtn.classList.remove('active');
          arVideo.style.display = 'none';
          if (arStream) {
            arStream.getTracks().forEach(t => t.stop());
            arStream = null;
          }
          if (gridHelper) gridHelper.visible = true;
          return;
        }
        try {
          const mainCam = document.getElementById('cameraVideo');
          if (mainCam && mainCam.srcObject) {
            arVideo.srcObject = mainCam.srcObject;
          } else {
            arStream = await navigator.mediaDevices.getUserMedia({
              video: { facingMode: 'environment' }
            });
            arVideo.srcObject = arStream;
          }
          arVideo.style.display = 'block';
          isARMode = true;
          arBtn.classList.add('active');
          if (gridHelper) gridHelper.visible = false;
        } catch (err) {
          alert("AR rejimi uchun kamera ruxsati kerak!");
        }
      });
    }

    if (fullBtn && card3d) {
      fullBtn.addEventListener('click', () => {
        const isFull = card3d.classList.toggle('is-fullscreen');
        fullBtn.classList.toggle('active', isFull);
        renderer.domElement.style.display = 'none';
        requestAnimationFrame(() => {
          resize3D();
          renderer.domElement.style.display = 'block';
        });
      });
    }

    if (autoBtn) {
      autoBtn.addEventListener('click', () => {
        isAutoRotating = !isAutoRotating;
        autoBtn.classList.toggle('active', isAutoRotating);
      });
    }

    if (explodeBtn) {
      explodeBtn.addEventListener('click', () => {
        isExploded = !isExploded;
        explodeBtn.classList.toggle('active', isExploded);
      });
    }

    if (wireBtn) {
      wireBtn.addEventListener('click', () => {
        isWireframe = !isWireframe;
        wireBtn.classList.toggle('active', isWireframe);
        applyWireframe(currentGroup, isWireframe);
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        targetRotX = 0.35;
        targetRotY = 0.5;
        targetZoom = 6.2;
        isExploded = false;
        if (explodeBtn) explodeBtn.classList.remove('active');
      });
    }

    isInitialized = true;
    animate();
    return true;
  }

  function applyWireframe(group, enabled) {
    if (!group) return;
    group.traverse((obj) => {
      if (obj.isMesh && obj.material) {
        if (Array.isArray(obj.material)) {
          obj.material.forEach((m) => (m.wireframe = enabled));
        } else {
          obj.material.wireframe = enabled;
        }
      }
    });
  }

  function animate() {
    animFrameId = requestAnimationFrame(animate);
    if (currentGroup) {
      if (isAutoRotating && !isDragging) {
        targetRotY += 0.008;
      }
      currentGroup.rotation.y += (targetRotY - currentGroup.rotation.y) * 0.12;
      currentGroup.rotation.x += (targetRotX - currentGroup.rotation.x) * 0.12;
      if (currentGroup.scale.x < 0.999) {
        const s = currentGroup.scale.x + (1 - currentGroup.scale.x) * 0.14;
        currentGroup.scale.set(s, s, s);
      }
      currentGroup.children.forEach((child) => {
        if (child.userData && child.userData.basePos && child.userData.explodeOffset) {
          const factor = isExploded ? 1 : 0;
          const tx = child.userData.basePos.x + child.userData.explodeOffset.x * factor;
          const ty = child.userData.basePos.y + child.userData.explodeOffset.y * factor;
          const tz = child.userData.basePos.z + child.userData.explodeOffset.z * factor;
          child.position.x += (tx - child.position.x) * 0.12;
          child.position.y += (ty - child.position.y) * 0.12;
          child.position.z += (tz - child.position.z) * 0.12;
        }
      });
    }
    if (camera) {
      camera.position.z += (targetZoom - camera.position.z) * 0.12;
    }
    animatedParts.forEach((part) => {
      if (part.axis === 'z') part.mesh.rotation.z += part.speed;
      if (part.axis === 'y') part.mesh.rotation.y += part.speed;
    });
    if (renderer && scene && camera) {
      renderer.render(scene, camera);
    }
  }

  // Helper material & mesh builders
  function mat(color, metalness = 0.3, roughness = 0.4, emissive = 0x000000) {
    return new THREE.MeshStandardMaterial({
      color,
      metalness,
      roughness,
      emissive,
      wireframe: isWireframe
    });
  }

  function addBox(group, w, h, d, x, y, z, material) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
    mesh.position.set(x, y, z);
    group.add(mesh);
    return mesh;
  }

  // Smooth rounded & beveled box (no Minecraft sharp corners)
  function addRoundedBox(group, w, h, d, r, x, y, z, material) {
    const bevel = Math.min(r * 0.35, h * 0.28, 0.08);
    const hw = Math.max(0.02, w / 2 - bevel);
    const hd = Math.max(0.02, d / 2 - bevel);
    const rad = Math.min(r, hw * 0.9, hd * 0.9);
    const shape = new THREE.Shape();
    shape.moveTo(-hw + rad, -hd);
    shape.lineTo(hw - rad, -hd);
    shape.quadraticCurveTo(hw, -hd, hw, -hd + rad);
    shape.lineTo(hw, hd - rad);
    shape.quadraticCurveTo(hw, hd, hw - rad, hd);
    shape.lineTo(-hw + rad, hd);
    shape.quadraticCurveTo(-hw, hd, -hw, hd - rad);
    shape.lineTo(-hw, -hd + rad);
    shape.quadraticCurveTo(-hw, -hd, -hw + rad, -hd);

    const extrudeDepth = Math.max(0.01, h - bevel * 2);
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: extrudeDepth,
      bevelEnabled: true,
      bevelSegments: 4,
      steps: 1,
      bevelSize: bevel,
      bevelThickness: bevel,
      curveSegments: 12
    });
    geo.rotateX(Math.PI / 2);
    geo.translate(0, extrudeDepth / 2, 0);
    const mesh = new THREE.Mesh(geo, material);
    mesh.position.set(x, y, z);
    group.add(mesh);
    return mesh;
  }

  function addCurvedCable(group, pts, radius, material) {
    const curve = new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(p[0], p[1], p[2])));
    const geo = new THREE.TubeGeometry(curve, 24, radius, 10, false);
    const mesh = new THREE.Mesh(geo, material);
    group.add(mesh);
    return mesh;
  }

  function createCodeScreenTexture() {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 288;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#09090b';
    ctx.fillRect(0, 0, 512, 288);
    // Top bar
    ctx.fillStyle = '#18181b';
    ctx.fillRect(0, 0, 512, 26);
    ['#ef4444', '#f59e0b', '#10b981'].forEach((col, i) => {
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.arc(16 + i * 16, 13, 4.5, 0, Math.PI * 2);
      ctx.fill();
    });
    // Sidebar
    ctx.fillStyle = '#111114';
    ctx.fillRect(0, 26, 95, 262);
    ctx.fillStyle = '#27272a';
    for (let i = 0; i < 6; i++) {
      ctx.fillRect(14, 44 + i * 24, 58 - (i % 2) * 14, 8);
    }
    // Code lines
    const lines = [
      { w: 180, c: '#38bdf8', indent: 0 },
      { w: 240, c: '#a855f7', indent: 1 },
      { w: 210, c: '#10b981', indent: 2 },
      { w: 270, c: '#e4e4e7', indent: 2 },
      { w: 160, c: '#f59e0b', indent: 1 },
      { w: 230, c: '#38bdf8', indent: 2 },
      { w: 190, c: '#10b981', indent: 2 },
      { w: 130, c: '#71717a', indent: 0 }
    ];
    lines.forEach((ln, idx) => {
      ctx.fillStyle = ln.c;
      ctx.fillRect(118 + ln.indent * 22, 46 + idx * 24, ln.w, 9);
    });
    // Terminal bar at bottom
    ctx.fillStyle = '#111114';
    ctx.fillRect(95, 240, 417, 48);
    ctx.fillStyle = '#10b981';
    ctx.fillRect(115, 258, 140, 8);

    const tex = new THREE.CanvasTexture(c);
    tex.needsUpdate = true;
    return new THREE.MeshStandardMaterial({
      map: tex,
      roughness: 0.2,
      metalness: 0.1,
      emissive: 0x111827,
      emissiveMap: tex,
      emissiveIntensity: 0.75,
      wireframe: isWireframe
    });
  }

  function addCyl(group, rt, rb, h, x, y, z, material, seg = 20) {
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), material);
    mesh.position.set(x, y, z);
    group.add(mesh);
    return mesh;
  }

  function createFan(radius, blades = 7) {
    const fanGroup = new THREE.Group();
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.28, radius * 0.28, 0.14, 16), mat(0x38bdf8, 0.6, 0.3));
    hub.rotation.x = Math.PI / 2;
    fanGroup.add(hub);
    const bladeMat = mat(0x94a3b8, 0.4, 0.4);
    for (let i = 0; i < blades; i++) {
      const b = new THREE.Mesh(new THREE.BoxGeometry(radius * 0.72, 0.12, 0.03), bladeMat);
      const angle = (i / blades) * Math.PI * 2;
      b.position.set(Math.cos(angle) * radius * 0.52, Math.sin(angle) * radius * 0.52, 0);
      b.rotation.z = angle + 0.35;
      fanGroup.add(b);
    }
    return fanGroup;
  }

  // Resolve device ID from object or keywords
  function resolveModelType(device) {
    if (!device) return 'generic';
    if (device.id) return device.id;
    const text = `${device.name || ''} ${device.en_name || ''} ${device.category || ''}`.toLowerCase();
    if (text.includes('sichqoncha') || text.includes('mouse') || text.includes('mishka')) return 'mouse';
    if (text.includes('monitor') || text.includes('ekran')) return 'monitor';
    if (text.includes('klaviatura') || text.includes('keyboard')) return 'keyboard';
    if (text.includes('printer')) return 'printer';
    if (text.includes('veb-kamera') || text.includes('webcam')) return 'webcam';
    if (text.includes('kalonka') || text.includes('karnay') || text.includes('speaker')) return 'speaker';
    if (text.includes('quloqchin') || text.includes('naushnik') || text.includes('headphone') || text.includes('headset')) return 'headphones';
    if (text.includes('fleshka') || text.includes('flash drive')) return 'usb_flash';
    if (text.includes('noutbuk') || text.includes('laptop') || text.includes('notebook')) return 'laptop';
    if (text.includes('mikrofon') || text.includes('microphone')) return 'microphone';
    if (text.includes('skaner') || text.includes('scanner')) return 'scanner';
    if (text.includes('proyektor') || text.includes('projector')) return 'projector';
    if (text.includes('tizim bloki') || text.includes('system unit') || text.includes('desktop pc')) return 'system_unit';
    if (text.includes('planshet') || text.includes('graphics tablet') || text.includes('wacom')) return 'graphics_tablet';
    if (text.includes('geympad') || text.includes('gamepad') || text.includes('joystick')) return 'gamepad';
    if (text.includes('ups') || text.includes('uzluksiz quvvat')) return 'ups';
    if (text.includes('kommutator') || text.includes('network switch')) return 'network_switch';
    if (text.includes('smartfon') || text.includes('smartphone')) return 'smartphone';
    if (text.includes('tashqi qattiq') || text.includes('external')) return 'external_hdd';
    if (text.includes('usb hub') || text.includes('dock')) return 'usb_hub';
    if (text.includes('kuler') || text.includes('cooler')) return 'cpu_cooler';
    if (text.includes('qattiq disk') || text.includes('hdd')) return 'hdd';
    if (text.includes('tarmoq kabeli') || text.includes('ethernet') || text.includes('rj45')) return 'ethernet_cable';
    if (text.includes('vr') || text.includes('virtual')) return 'vr_headset';
    if (text.includes('3d printer')) return 'printer_3d';
    if (text.includes('power bank')) return 'power_bank';
    if (text.includes('wi-fi adapter') || text.includes('wifi adapter')) return 'wifi_adapter';
    if (text.includes('server')) return 'server_rack';
    if (text.includes('aqlli soat') || text.includes('smartwatch')) return 'smartwatch';
    if (text.includes('arduino')) return 'arduino_uno';
    if (text.includes('raspberry')) return 'raspberry_pi';
    if (text.includes('ona plata') || text.includes('motherboard')) return 'motherboard';
    if (text.includes('protsessor') || text.includes('cpu') || text.includes('ryzen') || text.includes('intel')) return 'cpu';
    if (text.includes('ram') || text.includes('operativ') || text.includes('ddr')) return 'ram';
    if (text.includes('video') || text.includes('gpu') || text.includes('rtx') || text.includes('gtx')) return 'gpu';
    if (text.includes('ssd') || text.includes('nvme') || text.includes('xotira')) return 'ssd';
    if (text.includes('quvvat') || text.includes('pitaniya') || text.includes('power supply') || text.includes('psu')) return 'power_supply';
    if (text.includes('multimetr') || text.includes('multimeter')) return 'multimeter';
    if (text.includes('rezistor') || text.includes('resistor')) return 'resistor';
    if (text.includes('kondensator') || text.includes('capacitor')) return 'capacitor';
    if (text.includes('tranzistor') || text.includes('transistor')) return 'transistor';
    if (text.includes('esp32') || text.includes('esp8266')) return 'esp32';
    if (text.includes('ultrason') || text.includes('masofa')) return 'ultrasonic_sensor';
    if (text.includes('router') || text.includes('wi-fi')) return 'router';
    if (text.includes('kavshar') || text.includes('payalnik') || text.includes('solder')) return 'soldering_iron';
    if (text.includes('ossillograf') || text.includes('oscilloscope')) return 'oscilloscope';
    if (text.includes('oled') || text.includes('displey') || text.includes('monitor')) return 'oled_display';
    if (text.includes('rele') || text.includes('relay')) return 'relay_module';
    if (text.includes('dht') || text.includes('harorat')) return 'dht11';
    if (text.includes('motor') || text.includes('l298')) return 'motor_driver';
    return 'generic';
  }

  function buildDeviceModel(type) {
    const g = new THREE.Group();
    animatedParts = [];

    const mDarkChip = mat(0x111827, 0.2, 0.5);
    const mSilver = mat(0xcbd5e1, 0.85, 0.2);
    const mGold = mat(0xf59e0b, 0.9, 0.25);
    const mBlackPlastic = mat(0x1e293b, 0.1, 0.7);
    const mCopper = mat(0xd97706, 0.8, 0.3);

    switch (type) {
      case 'arduino_uno': {
        addBox(g, 3.2, 0.12, 2.2, 0, 0, 0, mat(0x0284c7, 0.2, 0.45)); // Blue PCB
        addBox(g, 0.65, 0.45, 0.55, -1.35, 0.28, -0.5, mSilver); // USB-B
        addBox(g, 0.55, 0.38, 0.42, -1.35, 0.25, 0.65, mBlackPlastic); // DC Jack
        addBox(g, 1.4, 0.16, 0.35, 0.3, 0.14, 0.35, mDarkChip); // ATmega328P
        addBox(g, 2.1, 0.22, 0.14, 0.2, 0.17, -0.92, mBlackPlastic); // Digital header
        addBox(g, 1.4, 0.22, 0.14, 0.55, 0.17, 0.92, mBlackPlastic); // Analog/Power header
        addCyl(g, 0.12, 0.12, 0.22, -0.7, 0.17, 0.2, mSilver); // Cap 1
        addCyl(g, 0.12, 0.12, 0.22, -0.4, 0.17, 0.2, mSilver); // Cap 2
        addBox(g, 0.25, 0.12, 0.12, -0.5, 0.12, -0.2, mSilver); // 16MHz crystal
        addBox(g, 0.18, 0.1, 0.18, -1.2, 0.11, -0.9, mat(0xef4444, 0.2, 0.4)); // Reset btn
        break;
      }

      case 'raspberry_pi': {
        addBox(g, 3.1, 0.1, 2.1, 0, 0, 0, mat(0x16a34a, 0.2, 0.5)); // Green PCB
        addBox(g, 0.6, 0.42, 0.6, 1.3, 0.26, -0.55, mSilver); // Ethernet
        addBox(g, 0.55, 0.45, 0.45, 1.3, 0.27, 0.1, mSilver); // USB 3
        addBox(g, 0.55, 0.45, 0.45, 1.3, 0.27, 0.65, mSilver); // USB 2
        addBox(g, 0.6, 0.12, 0.6, -0.2, 0.11, 0, mSilver); // Broadcom SoC
        addBox(g, 2.2, 0.2, 0.22, -0.1, 0.15, -0.82, mBlackPlastic); // 40-pin GPIO
        for (let i = -1.0; i <= 0.9; i += 0.12) {
          addCyl(g, 0.02, 0.02, 0.18, i, 0.28, -0.86, mGold, 8);
          addCyl(g, 0.02, 0.02, 0.18, i, 0.28, -0.78, mGold, 8);
        }
        break;
      }

      case 'motherboard': {
        addBox(g, 3.2, 0.12, 3.4, 0, 0, 0, mat(0x0f172a, 0.3, 0.5)); // ATX PCB
        addBox(g, 0.9, 0.18, 0.9, -0.2, 0.15, -0.5, mSilver); // CPU Socket
        addBox(g, 0.65, 0.08, 0.65, -0.2, 0.26, -0.5, mBlackPlastic);
        // 4 RAM slots
        for (let i = 0; i < 4; i++) {
          addBox(g, 0.09, 0.22, 1.5, 0.65 + i * 0.18, 0.17, -0.5, i % 2 === 0 ? mat(0x38bdf8, 0.3, 0.4) : mBlackPlastic);
        }
        // PCIe slots
        addBox(g, 1.8, 0.2, 0.14, -0.2, 0.16, 0.65, mSilver);
        addBox(g, 1.8, 0.2, 0.14, -0.2, 0.16, 1.05, mBlackPlastic);
        // VRM heatsinks
        addBox(g, 0.28, 0.4, 1.1, -1.0, 0.26, -0.5, mat(0x475569, 0.7, 0.3));
        addBox(g, 0.9, 0.35, 0.25, -0.2, 0.23, -1.25, mat(0x475569, 0.7, 0.3));
        // CMOS battery
        addCyl(g, 0.22, 0.22, 0.08, 0.9, 0.1, 0.9, mSilver);
        // Rear I/O
        addBox(g, 0.45, 0.55, 1.5, -1.38, 0.32, -0.4, mSilver);
        break;
      }

      case 'cpu': {
        addBox(g, 2.2, 0.12, 2.2, 0, 0, 0, mat(0x15803d, 0.3, 0.45)); // Substrate
        addBox(g, 1.7, 0.22, 1.7, 0, 0.17, 0, mSilver); // IHS Heatspreader
        addBox(g, 1.9, 0.08, 1.2, 0, 0.1, 0, mSilver);
        // Gold contact grid underneath
        for (let x = -0.8; x <= 0.8; x += 0.2) {
          for (let z = -0.8; z <= 0.8; z += 0.2) {
            addBox(g, 0.1, 0.04, 0.1, x, -0.07, z, mGold);
          }
        }
        break;
      }

      case 'ram': {
        addBox(g, 3.8, 0.95, 0.1, 0, 0, 0, mat(0x064e3b, 0.3, 0.5)); // Green/dark PCB
        addBox(g, 3.85, 0.75, 0.18, 0, 0.15, 0, mat(0x1e293b, 0.7, 0.3)); // Heatspreader
        addBox(g, 3.85, 0.12, 0.2, 0, 0.55, 0, mat(0x38bdf8, 0.4, 0.2, 0x0ea5e9)); // RGB top bar
        // Gold pins at bottom
        for (let x = -1.75; x <= 1.75; x += 0.14) {
          if (Math.abs(x - 0.1) > 0.12) {
            addBox(g, 0.08, 0.14, 0.11, x, -0.48, 0, mGold);
          }
        }
        break;
      }

      case 'gpu': {
        addBox(g, 3.8, 0.35, 1.7, 0, 0, 0, mat(0x1e293b, 0.6, 0.35)); // Shroud
        addBox(g, 3.6, 0.25, 1.5, 0, -0.15, 0, mSilver); // Heatsink fins
        addBox(g, 3.7, 0.06, 1.6, 0, -0.32, 0, mDarkChip); // Backplate
        addBox(g, 1.4, 0.12, 0.08, -0.6, -0.25, 0.88, mGold); // PCIe fingers
        // Dual spinning fans
        const f1 = createFan(0.62);
        f1.rotation.x = -Math.PI / 2;
        f1.position.set(-0.9, 0.2, 0);
        g.add(f1);
        const f2 = createFan(0.62);
        f2.rotation.x = -Math.PI / 2;
        f2.position.set(0.9, 0.2, 0);
        g.add(f2);
        animatedParts.push({ mesh: f1, axis: 'z', speed: 0.15 }, { mesh: f2, axis: 'z', speed: 0.15 });
        break;
      }

      case 'ssd': {
        // M.2 NVMe SSD
        addBox(g, 3.2, 0.08, 1.0, 0, 0, 0, mat(0x0f172a, 0.3, 0.5));
        addBox(g, 0.6, 0.12, 0.6, -0.8, 0.09, 0, mSilver); // Controller
        addBox(g, 0.85, 0.1, 0.75, 0.15, 0.08, 0, mDarkChip); // NAND 1
        addBox(g, 0.85, 0.1, 0.75, 1.05, 0.08, 0, mDarkChip); // NAND 2
        for (let z = -0.4; z <= 0.4; z += 0.1) {
          addBox(g, 0.18, 0.09, 0.06, -1.62, 0, z, mGold);
        }
        break;
      }

      case 'power_supply': {
        addBox(g, 2.4, 1.4, 2.2, 0, 0, 0, mat(0x1e293b, 0.65, 0.35));
        const psuFan = createFan(0.75);
        psuFan.rotation.x = -Math.PI / 2;
        psuFan.position.set(0, 0.72, 0);
        g.add(psuFan);
        animatedParts.push({ mesh: psuFan, axis: 'z', speed: 0.09 });
        addBox(g, 0.45, 0.35, 0.1, -0.6, 0, 1.12, mBlackPlastic); // AC socket
        addBox(g, 0.22, 0.28, 0.1, 0.3, 0, 1.12, mat(0xef4444, 0.2, 0.4)); // Switch
        break;
      }

      case 'multimeter': {
        addBox(g, 1.6, 2.7, 0.55, 0, 0, 0, mat(0xeab308, 0.2, 0.5)); // Yellow bumper
        addBox(g, 1.4, 2.5, 0.58, 0, 0, 0.02, mDarkChip); // Inner body
        addBox(g, 1.1, 0.65, 0.08, 0, 0.75, 0.3, mat(0x94a3b8, 0.2, 0.2, 0x0f172a)); // LCD
        addCyl(g, 0.48, 0.48, 0.14, 0, -0.1, 0.32, mBlackPlastic); // Dial
        const dialKnob = addBox(g, 0.12, 0.85, 0.16, 0, -0.1, 0.36, mat(0x38bdf8, 0.4, 0.4));
        dialKnob.rotation.z = 0.5;
        addCyl(g, 0.1, 0.1, 0.1, -0.42, -0.9, 0.3, mat(0xef4444));
        addCyl(g, 0.1, 0.1, 0.1, 0, -0.9, 0.3, mBlackPlastic);
        addCyl(g, 0.1, 0.1, 0.1, 0.42, -0.9, 0.3, mat(0xef4444));
        break;
      }

      case 'resistor': {
        const body = addCyl(g, 0.45, 0.45, 1.8, 0, 0, 0, mat(0xd4a373, 0.1, 0.6));
        body.rotation.z = Math.PI / 2;
        const cap1 = addCyl(g, 0.52, 0.52, 0.4, -0.8, 0, 0, mat(0xd4a373, 0.1, 0.6));
        cap1.rotation.z = Math.PI / 2;
        const cap2 = addCyl(g, 0.52, 0.52, 0.4, 0.8, 0, 0, mat(0xd4a373, 0.1, 0.6));
        cap2.rotation.z = Math.PI / 2;
        const bands = [
          { x: -0.5, c: 0x78350f },
          { x: -0.15, c: 0x111827 },
          { x: 0.2, c: 0xf97316 },
          { x: 0.55, c: 0xfacc15 }
        ];
        bands.forEach((b) => {
          const band = addCyl(g, 0.47, 0.47, 0.14, b.x, 0, 0, mat(b.c, 0.2, 0.4));
          band.rotation.z = Math.PI / 2;
        });
        const lead1 = addCyl(g, 0.06, 0.06, 1.4, -1.6, 0, 0, mSilver);
        lead1.rotation.z = Math.PI / 2;
        const lead2 = addCyl(g, 0.06, 0.06, 1.4, 1.6, 0, 0, mSilver);
        lead2.rotation.z = Math.PI / 2;
        break;
      }

      case 'capacitor': {
        addCyl(g, 0.65, 0.65, 1.7, 0, 0.2, 0, mat(0x1d4ed8, 0.3, 0.35));
        addCyl(g, 0.63, 0.63, 0.05, 0, 1.06, 0, mSilver);
        addCyl(g, 0.05, 0.05, 1.1, -0.22, -1.1, 0, mSilver);
        addCyl(g, 0.05, 0.05, 1.3, 0.22, -1.2, 0, mSilver);
        break;
      }

      case 'transistor': {
        addBox(g, 0.9, 0.9, 0.38, 0, 0.2, 0, mDarkChip);
        addBox(g, 0.9, 0.55, 0.12, 0, 0.85, -0.13, mSilver);
        addCyl(g, 0.14, 0.14, 0.15, 0, 0.9, -0.13, mBlackPlastic);
        for (let i = -1; i <= 1; i++) {
          addBox(g, 0.08, 1.1, 0.06, i * 0.26, -0.75, 0, mSilver);
        }
        break;
      }

      case 'esp32': {
        addBox(g, 2.6, 0.1, 1.4, 0, 0, 0, mat(0x1e293b, 0.3, 0.5));
        addBox(g, 0.9, 0.22, 0.9, -0.4, 0.16, 0, mSilver); // RF shield
        addBox(g, 0.45, 0.1, 0.9, -1.05, 0.08, 0, mBlackPlastic); // PCB Antenna
        addBox(g, 0.35, 0.15, 0.45, 1.15, 0.12, 0, mSilver); // Micro-USB
        for (let x = -1.1; x <= 1.1; x += 0.18) {
          addCyl(g, 0.025, 0.025, 0.35, x, -0.2, -0.6, mGold, 8);
          addCyl(g, 0.025, 0.025, 0.35, x, -0.2, 0.6, mGold, 8);
        }
        break;
      }

      case 'ultrasonic_sensor': {
        addBox(g, 2.8, 1.25, 0.12, 0, 0, 0, mat(0x0284c7, 0.25, 0.45));
        const eye1 = addCyl(g, 0.48, 0.48, 0.75, -0.72, 0, 0.42, mSilver);
        eye1.rotation.x = Math.PI / 2;
        const eye2 = addCyl(g, 0.48, 0.48, 0.75, 0.72, 0, 0.42, mSilver);
        eye2.rotation.x = Math.PI / 2;
        addBox(g, 0.55, 0.18, 0.18, 0, 0.42, 0.15, mSilver); // Crystal
        for (let i = -1.5; i <= 1.5; i += 1) {
          addCyl(g, 0.03, 0.03, 0.4, i * 0.15, -0.75, 0, mGold, 8);
        }
        break;
      }

      case 'router': {
        addBox(g, 2.8, 0.42, 1.8, 0, 0, 0, mat(0x0f172a, 0.4, 0.4));
        addBox(g, 2.6, 0.08, 0.15, 0, 0.1, 0.9, mat(0x38bdf8, 0.5, 0.2, 0x0284c7)); // LED strip
        [-1.1, -0.4, 0.4, 1.1].forEach((x) => {
          const ant = addCyl(g, 0.05, 0.08, 1.8, x, 0.9, -0.8, mBlackPlastic);
          ant.rotation.x = -0.15;
        });
        break;
      }

      case 'soldering_iron': {
        const handle = addCyl(g, 0.25, 0.2, 1.8, -0.8, 0, 0, mat(0x0284c7, 0.2, 0.6));
        handle.rotation.z = Math.PI / 2;
        const barrel = addCyl(g, 0.1, 0.12, 1.3, 0.75, 0, 0, mSilver);
        barrel.rotation.z = Math.PI / 2;
        const tip = addCyl(g, 0.01, 0.09, 0.55, 1.65, 0, 0, mCopper);
        tip.rotation.z = Math.PI / 2;
        break;
      }

      case 'oscilloscope': {
        addBox(g, 3.2, 1.9, 1.4, 0, 0, 0, mat(0xe2e8f0, 0.2, 0.5));
        addBox(g, 1.7, 1.25, 0.1, -0.5, 0.1, 0.72, mat(0x064e3b, 0.2, 0.2, 0x059669)); // CRT/LCD
        for (let r = 0; r < 3; r++) {
          for (let c = 0; c < 2; c++) {
            const knob = addCyl(g, 0.13, 0.13, 0.18, 0.75 + c * 0.42, 0.45 - r * 0.42, 0.75, mBlackPlastic);
            knob.rotation.x = Math.PI / 2;
          }
        }
        break;
      }

      case 'oled_display': {
        addBox(g, 1.9, 1.9, 0.1, 0, 0, 0, mat(0x0284c7, 0.25, 0.45));
        addBox(g, 1.65, 1.15, 0.12, 0, -0.1, 0.1, mat(0x020617, 0.8, 0.1, 0x0ea5e9));
        for (let x = -0.45; x <= 0.45; x += 0.3) {
          addCyl(g, 0.03, 0.03, 0.35, x, 0.8, -0.15, mGold, 8);
        }
        break;
      }

      case 'relay_module': {
        addBox(g, 2.2, 0.12, 1.6, 0, 0, 0, mat(0x0284c7, 0.25, 0.45));
        addBox(g, 0.75, 0.65, 0.9, -0.45, 0.38, 0, mat(0x2563eb, 0.2, 0.4));
        addBox(g, 0.75, 0.65, 0.9, 0.45, 0.38, 0, mat(0x2563eb, 0.2, 0.4));
        addBox(g, 1.6, 0.35, 0.32, 0, 0.22, 0.62, mat(0x16a34a, 0.2, 0.5)); // Terminal blocks
        break;
      }

      case 'dht11': {
        addBox(g, 1.3, 1.6, 0.5, 0, 0.2, 0, mat(0x0ea5e9, 0.2, 0.4));
        for (let i = -0.35; i <= 0.35; i += 0.23) {
          addCyl(g, 0.03, 0.03, 0.75, i, -0.95, 0, mSilver, 8);
        }
        break;
      }

      case 'motor_driver': {
        addBox(g, 2.1, 0.12, 2.1, 0, 0, 0, mat(0xdc2626, 0.3, 0.45)); // Red L298N PCB
        addBox(g, 0.9, 0.85, 0.45, 0, 0.48, -0.4, mSilver); // Big Heatsink
        addBox(g, 0.7, 0.35, 0.35, -0.7, 0.22, 0.6, mat(0x2563eb, 0.2, 0.5)); // Terminal A
        addBox(g, 0.7, 0.35, 0.35, 0.7, 0.22, 0.6, mat(0x2563eb, 0.2, 0.5)); // Terminal B
        break;
      }

      case 'mouse': {
        // Sculpted Ergonomic Mouse (Smooth curves, no Minecraft blocks)
        const bodyGeo = new THREE.SphereGeometry(0.95, 36, 24);
        bodyGeo.scale(0.82, 0.46, 1.38);
        const body = new THREE.Mesh(bodyGeo, mat(0x27272a, 0.25, 0.32));
        body.position.set(0, 0.05, 0.05);
        g.add(body);

        // Smooth rounded rubberized base
        addRoundedBox(g, 1.48, 0.16, 2.48, 0.68, 0, -0.14, 0.04, mat(0x18181b, 0.2, 0.6));

        // Subtle glowing base ring
        addRoundedBox(g, 1.52, 0.05, 2.52, 0.7, 0, -0.22, 0.04, mat(0x38bdf8, 0.4, 0.2, 0x0284c7));

        // Recessed center groove for scroll wheel
        const wheelGeo = new THREE.TorusGeometry(0.14, 0.06, 14, 24);
        const wheel = new THREE.Mesh(wheelGeo, mat(0x38bdf8, 0.6, 0.25, 0x0284c7));
        wheel.rotation.y = Math.PI / 2;
        wheel.position.set(0, 0.44, -0.62);
        g.add(wheel);

        // Sculpted side thumb buttons (pill-shaped)
        addRoundedBox(g, 0.1, 0.1, 0.34, 0.04, -0.74, 0.06, -0.18, mat(0x38bdf8, 0.5, 0.3));
        addRoundedBox(g, 0.1, 0.1, 0.34, 0.04, -0.74, 0.06, 0.24, mat(0x38bdf8, 0.5, 0.3));

        // Curved braided USB cable
        addCurvedCable(g, [[0, -0.1, -1.2], [0, -0.12, -1.85], [0.25, -0.16, -2.35], [0.6, -0.18, -2.6]], 0.04, mBlackPlastic);
        break;
      }

      case 'monitor': {
        // Ultra-thin Beveled Monitor with Real IDE Screen Texture
        addRoundedBox(g, 3.88, 2.24, 0.12, 0.12, 0, 0.48, -0.02, mat(0x18181b, 0.45, 0.35));
        const screenMesh = new THREE.Mesh(new THREE.PlaneGeometry(3.62, 1.98), createCodeScreenTexture());
        screenMesh.position.set(0, 0.48, 0.05);
        g.add(screenMesh);

        // Sleek brushed aluminum stand neck & rounded base
        addRoundedBox(g, 0.26, 0.98, 0.14, 0.06, 0, -0.76, -0.14, mSilver);
        addRoundedBox(g, 1.65, 0.08, 1.05, 0.2, 0, -1.24, 0.05, mSilver);
        break;
      }

      case 'keyboard': {
        // Sculpted Aluminum Mechanical Keyboard
        addRoundedBox(g, 4.15, 0.22, 1.58, 0.14, 0, -0.1, 0, mat(0x18181b, 0.6, 0.35));
        addRoundedBox(g, 3.92, 0.06, 1.36, 0.08, 0, 0.02, 0, mat(0x38bdf8, 0.3, 0.3, 0x0284c7));
        // Tapered trapezoidal keycaps
        for (let r = 0; r < 4; r++) {
          for (let c = 0; c < 11; c++) {
            if (r === 3 && (c === 4 || c === 6)) continue;
            const isSpace = (r === 3 && c === 5);
            const isAccent = (r === 0 && c === 0) || (r === 2 && c === 10);
            const kMat = isAccent ? mat(0x0284c7, 0.3, 0.4) : mat(0x09090b, 0.2, 0.45);
            if (isSpace) {
              addRoundedBox(g, 0.92, 0.14, 0.24, 0.05, -1.65 + c * 0.33, 0.12, -0.46 + r * 0.31, kMat);
            } else {
              const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.15, 0.14, 4), kMat);
              cap.rotation.y = Math.PI / 4;
              cap.position.set(-1.65 + c * 0.33, 0.12, -0.46 + r * 0.31);
              g.add(cap);
            }
          }
        }
        addCurvedCable(g, [[-1.4, -0.1, -0.78], [-1.4, -0.12, -1.2], [-1.0, -0.15, -1.5]], 0.04, mBlackPlastic);
        break;
      }

      case 'printer': {
        addRoundedBox(g, 2.8, 1.05, 2.0, 0.2, 0, -0.2, 0, mat(0xe4e4e7, 0.15, 0.45));
        addRoundedBox(g, 2.65, 0.12, 1.85, 0.15, 0, 0.38, 0, mat(0x27272a, 0.25, 0.4));
        addRoundedBox(g, 1.45, 0.03, 0.9, 0.02, 0, -0.45, 1.15, mat(0xffffff, 0.05, 0.8));
        const topPaper = addRoundedBox(g, 1.45, 0.65, 0.04, 0.02, 0, 0.58, -0.75, mat(0xffffff, 0.05, 0.8));
        topPaper.rotation.x = -0.25;
        addRoundedBox(g, 0.68, 0.22, 0.08, 0.05, 0.78, 0.15, 1.0, mat(0x38bdf8, 0.3, 0.3, 0x0284c7));
        break;
      }

      case 'webcam': {
        addRoundedBox(g, 1.9, 0.62, 0.72, 0.28, 0, 0.35, 0, mat(0x18181b, 0.35, 0.35));
        const lensOuter = addCyl(g, 0.26, 0.28, 0.22, 0, 0.35, 0.38, mSilver, 32);
        lensOuter.rotation.x = Math.PI / 2;
        const lensGlass = new THREE.Mesh(new THREE.SphereGeometry(0.18, 24, 16), mat(0x0284c7, 0.9, 0.1, 0x0ea5e9));
        lensGlass.scale.set(1, 1, 0.4);
        lensGlass.position.set(0, 0.35, 0.47);
        g.add(lensGlass);
        addRoundedBox(g, 0.7, 0.12, 0.85, 0.06, 0, -0.15, -0.1, mBlackPlastic);
        addRoundedBox(g, 0.7, 0.42, 0.12, 0.06, 0, -0.35, -0.48, mBlackPlastic);
        break;
      }

      case 'speaker': {
        [-0.95, 0.95].forEach((x) => {
          addRoundedBox(g, 1.15, 2.1, 1.1, 0.18, x, 0, 0, mat(0x18181b, 0.3, 0.45));
          const woofer = addCyl(g, 0.4, 0.26, 0.14, x, -0.25, 0.54, mDarkChip, 32);
          woofer.rotation.x = Math.PI / 2;
          const ring = new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.04, 12, 32), mat(0x38bdf8, 0.5, 0.3));
          ring.position.set(x, -0.25, 0.56);
          g.add(ring);
          const tweeter = new THREE.Mesh(new THREE.SphereGeometry(0.18, 24, 16), mSilver);
          tweeter.scale.set(1, 1, 0.4);
          tweeter.position.set(x, 0.55, 0.55);
          g.add(tweeter);
        });
        break;
      }

      case 'headphones': {
        const band = new THREE.Mesh(
          new THREE.TorusGeometry(1.05, 0.11, 16, 40, Math.PI),
          mat(0x18181b, 0.3, 0.45)
        );
        band.position.y = 0.25;
        g.add(band);
        [-1.08, 1.08].forEach((x) => {
          const cup = new THREE.Mesh(new THREE.SphereGeometry(0.55, 28, 20), mat(0x18181b, 0.4, 0.35));
          cup.scale.set(0.48, 1, 1);
          cup.position.set(x, -0.2, 0);
          g.add(cup);
          const cushion = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.12, 14, 28), mat(0x27272a, 0.1, 0.8));
          cushion.rotation.y = Math.PI / 2;
          cushion.position.set(x > 0 ? x - 0.15 : x + 0.15, -0.2, 0);
          g.add(cushion);
          const accent = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.03, 12, 28), mat(0x38bdf8, 0.5, 0.2, 0x0284c7));
          accent.rotation.y = Math.PI / 2;
          accent.position.set(x > 0 ? x + 0.24 : x - 0.24, -0.2, 0);
          g.add(accent);
        });
        break;
      }

      case 'usb_flash': {
        addRoundedBox(g, 2.2, 0.34, 0.85, 0.24, -0.3, 0, 0, mat(0x27272a, 0.5, 0.35));
        addRoundedBox(g, 0.8, 0.22, 0.6, 0.04, 1.18, 0, 0, mSilver);
        const ringLoop = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.05, 12, 24), mSilver);
        ringLoop.rotation.x = Math.PI / 2;
        ringLoop.position.set(-1.45, 0, 0);
        g.add(ringLoop);
        break;
      }

      case 'laptop': {
        // Sleek Aluminum Unibody Laptop + Code Screen
        addRoundedBox(g, 3.25, 0.12, 2.2, 0.14, 0, -0.5, 0.3, mSilver);
        addRoundedBox(g, 2.7, 0.03, 1.0, 0.05, 0, -0.43, -0.1, mDarkChip);
        addRoundedBox(g, 0.95, 0.02, 0.58, 0.06, 0, -0.43, 0.84, mat(0x52525b, 0.5, 0.25));
        const lidGroup = new THREE.Group();
        lidGroup.position.set(0, -0.43, -0.78);
        lidGroup.rotation.x = -0.22;
        addRoundedBox(lidGroup, 3.25, 2.0, 0.07, 0.12, 0, 1.0, 0, mSilver);
        const lapScreen = new THREE.Mesh(new THREE.PlaneGeometry(2.96, 1.76), createCodeScreenTexture());
        lapScreen.position.set(0, 1.0, 0.045);
        lidGroup.add(lapScreen);
        g.add(lidGroup);
        break;
      }

      case 'microphone': {
        addCyl(g, 0.75, 0.8, 0.12, 0, -1.1, 0, mDarkChip); // Stand base
        addCyl(g, 0.08, 0.08, 1.1, 0, -0.5, 0, mSilver); // Stem
        addCyl(g, 0.42, 0.38, 1.0, 0, 0.2, 0, mat(0x1e293b, 0.5, 0.4)); // Mic body
        const capsule = new THREE.Mesh(new THREE.SphereGeometry(0.42, 20, 16), mat(0x94a3b8, 0.7, 0.3));
        capsule.position.set(0, 0.75, 0);
        g.add(capsule);
        break;
      }

      case 'scanner': {
        addRoundedBox(g, 2.5, 0.32, 3.2, 0.15, 0, -0.2, 0, mat(0x18181b, 0.3, 0.45));
        addRoundedBox(g, 2.1, 0.04, 2.75, 0.05, 0, -0.02, 0, mat(0x38bdf8, 0.8, 0.1, 0x0284c7)); // Scan glass
        const lid = new THREE.Group();
        lid.position.set(0, -0.02, -1.55);
        lid.rotation.x = -0.35;
        addRoundedBox(lid, 2.5, 0.1, 3.2, 0.15, 0, 0.05, 1.55, mat(0x27272a, 0.3, 0.4));
        g.add(lid);
        break;
      }

      case 'projector': {
        addRoundedBox(g, 2.6, 0.75, 2.0, 0.22, 0, 0, 0, mat(0xe4e4e7, 0.2, 0.4));
        const pLens = addCyl(g, 0.34, 0.36, 0.35, -0.65, 0, 1.05, mDarkChip, 32);
        pLens.rotation.x = Math.PI / 2;
        const pGlass = new THREE.Mesh(new THREE.SphereGeometry(0.28, 24, 16), mat(0x38bdf8, 0.9, 0.1, 0x0ea5e9));
        pGlass.scale.set(1, 1, 0.4);
        pGlass.position.set(-0.65, 0, 1.2);
        g.add(pGlass);
        addRoundedBox(g, 1.1, 0.45, 0.06, 0.04, 0.55, 0, 1.0, mBlackPlastic); // Vent
        break;
      }

      case 'system_unit': {
        // Tempered Glass Gaming/Dev PC Tower
        addRoundedBox(g, 1.45, 2.8, 2.5, 0.12, 0, 0, 0, mat(0x18181b, 0.4, 0.4));
        addRoundedBox(g, 0.04, 2.5, 2.2, 0.06, -0.73, 0, 0, mat(0x0f172a, 0.8, 0.1)); // Glass side
        // Front RGB fans
        [-0.75, 0, 0.75].forEach((y) => {
          const f = createFan(0.36);
          f.position.set(0, y, 1.26);
          g.add(f);
          animatedParts.push({ mesh: f, axis: 'z', speed: 0.12 });
        });
        break;
      }

      case 'graphics_tablet': {
        addRoundedBox(g, 3.2, 0.12, 2.2, 0.15, 0, -0.1, 0, mat(0x18181b, 0.3, 0.4));
        addRoundedBox(g, 2.5, 0.03, 1.7, 0.06, 0.2, -0.02, 0, mat(0x27272a, 0.2, 0.6));
        for (let i = 0; i < 4; i++) {
          addRoundedBox(g, 0.18, 0.05, 0.26, 0.03, -1.3, -0.02, -0.5 + i * 0.34, mat(0x38bdf8, 0.3, 0.4));
        }
        const pen = addCyl(g, 0.05, 0.03, 1.8, 0.2, 0.2, 0.2, mBlackPlastic);
        pen.rotation.z = 1.1;
        pen.rotation.y = 0.4;
        break;
      }

      case 'gamepad': {
        addRoundedBox(g, 2.4, 0.45, 1.35, 0.45, 0, 0, 0, mat(0x18181b, 0.3, 0.4));
        const gripL = addCyl(g, 0.28, 0.22, 1.1, -1.0, -0.35, 0.45, mat(0x18181b, 0.3, 0.4));
        gripL.rotation.x = 0.45; gripL.rotation.z = 0.25;
        const gripR = addCyl(g, 0.28, 0.22, 1.1, 1.0, -0.35, 0.45, mat(0x18181b, 0.3, 0.4));
        gripR.rotation.x = 0.45; gripR.rotation.z = -0.25;
        addCyl(g, 0.2, 0.2, 0.18, -0.55, 0.28, -0.15, mat(0x38bdf8, 0.4, 0.3)); // Left stick
        addCyl(g, 0.2, 0.2, 0.18, 0.35, 0.28, 0.25, mat(0x38bdf8, 0.4, 0.3)); // Right stick
        [0x10b981, 0xef4444, 0x3b82f6, 0xf59e0b].forEach((c, i) => {
          const ang = (i / 4) * Math.PI * 2;
          addCyl(g, 0.09, 0.09, 0.1, 0.65 + Math.cos(ang) * 0.24, 0.26, -0.15 + Math.sin(ang) * 0.24, mat(c, 0.3, 0.4));
        });
        break;
      }

      case 'ups': {
        addRoundedBox(g, 1.2, 1.9, 2.5, 0.12, 0, 0, 0, mat(0x18181b, 0.35, 0.45));
        addRoundedBox(g, 0.7, 0.45, 0.06, 0.04, 0, 0.45, 1.26, mat(0x0284c7, 0.3, 0.2, 0x0ea5e9)); // LCD
        addCyl(g, 0.1, 0.1, 0.08, 0, -0.1, 1.26, mat(0x10b981, 0.3, 0.3, 0x10b981)); // Power btn
        break;
      }

      case 'network_switch': {
        addRoundedBox(g, 3.6, 0.45, 1.4, 0.08, 0, 0, 0, mat(0x1e293b, 0.5, 0.35));
        for (let i = 0; i < 8; i++) {
          addBox(g, 0.24, 0.2, 0.1, -1.4 + i * 0.38, -0.04, 0.71, mDarkChip);
          addBox(g, 0.08, 0.05, 0.05, -1.4 + i * 0.38, 0.12, 0.71, mat(0x10b981, 0.4, 0.2, 0x10b981));
        }
        break;
      }

      case 'smartphone': {
        addRoundedBox(g, 1.25, 2.5, 0.14, 0.18, 0, 0, 0, mat(0x18181b, 0.6, 0.25));
        const phoneScreen = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 2.28), createCodeScreenTexture());
        phoneScreen.position.set(0, 0, 0.075);
        g.add(phoneScreen);
        addRoundedBox(g, 0.45, 0.48, 0.05, 0.08, -0.3, 0.85, -0.09, mDarkChip); // Camera bump
        break;
      }

      case 'external_hdd': {
        addRoundedBox(g, 1.8, 0.28, 2.6, 0.15, 0, 0, 0, mat(0x18181b, 0.4, 0.4));
        addRoundedBox(g, 1.6, 0.06, 2.2, 0.1, 0, 0.15, 0, mat(0x27272a, 0.5, 0.35));
        addBox(g, 0.25, 0.08, 0.08, 0, 0.16, 0.9, mat(0x38bdf8, 0.5, 0.2, 0x0ea5e9));
        break;
      }

      case 'usb_hub': {
        addRoundedBox(g, 2.6, 0.24, 0.85, 0.12, 0.2, 0, 0, mSilver);
        for (let i = 0; i < 4; i++) {
          addBox(g, 0.3, 0.12, 0.1, -0.6 + i * 0.5, 0, 0.43, mDarkChip);
        }
        addCurvedCable(g, [[-1.1, 0, 0], [-1.7, -0.05, 0.2], [-2.1, -0.1, 0.5]], 0.04, mBlackPlastic);
        break;
      }

      case 'cpu_cooler': {
        addRoundedBox(g, 1.5, 1.5, 0.9, 0.08, 0, 0.2, 0, mSilver); // Fins
        const cFan = createFan(0.65);
        cFan.position.set(0, 0.2, 0.52);
        g.add(cFan);
        animatedParts.push({ mesh: cFan, axis: 'z', speed: 0.14 });
        addBox(g, 0.9, 0.16, 0.9, 0, -0.7, 0, mCopper); // Copper base
        break;
      }

      case 'hdd': {
        addRoundedBox(g, 2.0, 0.38, 2.8, 0.1, 0, 0, 0, mSilver);
        addCyl(g, 0.72, 0.72, 0.08, 0, 0.2, -0.25, mDarkChip, 32);
        addCyl(g, 0.22, 0.22, 0.12, 0, 0.22, -0.25, mSilver, 24);
        break;
      }

      case 'ethernet_cable': {
        addRoundedBox(g, 0.7, 0.45, 0.9, 0.08, -0.9, 0, 0, mat(0x38bdf8, 0.2, 0.3));
        addRoundedBox(g, 0.7, 0.45, 0.9, 0.9, 0, 0, 0, mat(0x38bdf8, 0.2, 0.3));
        addCurvedCable(g, [[-0.5, 0, 0], [0, 0.45, 0.3], [0.5, 0, 0]], 0.08, mat(0x0284c7, 0.2, 0.5));
        break;
      }

      case 'vr_headset': {
        addRoundedBox(g, 2.3, 1.05, 1.1, 0.35, 0, 0, 0.25, mat(0xe4e4e7, 0.2, 0.35));
        addRoundedBox(g, 2.1, 0.85, 0.15, 0.3, 0, 0, 0.78, mat(0x09090b, 0.7, 0.15));
        const strap = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.09, 12, 32, Math.PI), mBlackPlastic);
        strap.rotation.x = Math.PI / 2;
        strap.rotation.z = Math.PI;
        strap.position.set(0, 0, -0.15);
        g.add(strap);
        break;
      }

      case 'printer_3d': {
        addRoundedBox(g, 2.4, 0.22, 2.4, 0.1, 0, -1.0, 0, mDarkChip); // Base
        addBox(g, 0.15, 2.4, 0.15, -1.05, 0.2, 0, mDarkChip); // Left gantry
        addBox(g, 0.15, 2.4, 0.15, 1.05, 0.2, 0, mDarkChip); // Right gantry
        addBox(g, 2.25, 0.15, 0.15, 0, 1.4, 0, mDarkChip); // Top bar
        addRoundedBox(g, 1.8, 0.08, 1.8, 0.06, 0, -0.82, 0, mSilver); // Heatbed
        addRoundedBox(g, 0.45, 0.45, 0.45, 0.06, 0, 0.35, 0, mat(0x0284c7, 0.3, 0.4)); // Extruder
        break;
      }

      case 'power_bank': {
        addRoundedBox(g, 1.35, 0.38, 2.5, 0.2, 0, 0, 0, mat(0x18181b, 0.4, 0.4));
        addBox(g, 0.5, 0.05, 0.2, 0, 0.2, -0.8, mat(0x10b981, 0.4, 0.2, 0x10b981));
        break;
      }

      case 'wifi_adapter': {
        addRoundedBox(g, 0.85, 0.25, 1.3, 0.1, 0, -0.3, 0, mDarkChip);
        addBox(g, 0.5, 0.12, 0.45, 0, -0.3, 0.8, mSilver);
        addCyl(g, 0.06, 0.08, 1.6, 0, 0.55, -0.4, mBlackPlastic);
        break;
      }

      case 'server_rack': {
        addRoundedBox(g, 2.2, 2.8, 2.2, 0.1, 0, 0, 0, mat(0x09090b, 0.4, 0.45));
        for (let y = -0.9; y <= 0.9; y += 0.45) {
          addRoundedBox(g, 1.9, 0.32, 0.1, 0.04, 0, y, 1.12, mat(0x1e293b, 0.5, 0.35));
          addBox(g, 0.15, 0.06, 0.05, 0.7, y, 1.18, mat(0x38bdf8, 0.4, 0.2, 0x0ea5e9));
        }
        break;
      }

      case 'smartwatch': {
        addRoundedBox(g, 1.1, 1.3, 0.25, 0.25, 0, 0, 0, mSilver);
        const wScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.88, 1.08), createCodeScreenTexture());
        wScreen.position.set(0, 0, 0.13);
        g.add(wScreen);
        addRoundedBox(g, 0.65, 2.5, 0.1, 0.1, 0, 0, -0.05, mat(0x1e293b, 0.1, 0.7));
        break;
      }

      default: {
        // Universal Futuristic Hardware 3D Maket
        addBox(g, 2.6, 0.14, 2.2, 0, 0, 0, mat(0x0f172a, 0.4, 0.4));
        addBox(g, 1.1, 0.26, 1.1, 0, 0.2, 0, mDarkChip);
        addBox(g, 0.7, 0.3, 0.7, 0, 0.24, 0, mat(0x38bdf8, 0.6, 0.2, 0x0284c7));
        for (let i = -0.9; i <= 0.9; i += 0.3) {
          addBox(g, 0.12, 0.16, 0.2, i, 0.15, 0.85, mGold);
          addBox(g, 0.12, 0.16, 0.2, i, 0.15, -0.85, mGold);
        }
        break;
      }
    }

    // Assign explode offsets so "Ajratish" separates components cleanly in 3D
    g.children.forEach((child, idx) => {
      child.userData.basePos = child.position.clone();
      const dir = child.position.clone();
      if (dir.lengthSq() < 0.01) {
        dir.set(0, (idx % 2 === 0 ? 1 : -1) * 0.45, 0);
      } else {
        dir.normalize().multiplyScalar(0.7);
        dir.y += (idx % 3 - 1) * 0.22;
      }
      child.userData.explodeOffset = dir;
    });

    return g;
  }

  window.render3DDeviceModel = function (device) {
    const ok = init3DViewer();
    if (!ok) return;

    if (currentGroup) {
      scene.remove(currentGroup);
    }

    const modelType = resolveModelType(device);
    currentGroup = buildDeviceModel(modelType);
    currentGroup.scale.set(0.84, 0.84, 0.84);
    scene.add(currentGroup);

    if (isWireframe) {
      applyWireframe(currentGroup, true);
    }

    const label = document.getElementById('model3dLabel');
    if (label && device && device.name) {
      label.textContent = `${device.name} — 3D Maket`;
    }

    // Faqat mavjud .glb fayllar ro'yxati (keshdan eski fayl yuklanmasligi uchun)
    const availableGlb = ['keyboard', 'laptop', 'speaker'];
    if (window.location.protocol !== 'file:' && typeof THREE.GLTFLoader === 'function' && availableGlb.includes(modelType)) {
      const loader = new THREE.GLTFLoader();
      const glbPath = `models/${modelType}.glb`;
      loader.load(
        glbPath,
        (gltf) => {
          const loaded = gltf.scene;
          const wrapper = new THREE.Group();
          wrapper.add(loaded);

          const box = new THREE.Box3().setFromObject(loaded);
          const size = box.getSize(new THREE.Vector3());
          const maxDim = Math.max(size.x, size.y, size.z) || 1;
          const scale = 3.2 / maxDim;
          loaded.scale.setScalar(scale);

          const scaledBox = new THREE.Box3().setFromObject(loaded);
          const center = scaledBox.getCenter(new THREE.Vector3());
          loaded.position.sub(center);

          loaded.traverse((obj) => {
            if (obj.isMesh) {
              obj.userData.basePos = obj.position.clone();
              const d = obj.position.clone();
              obj.userData.explodeOffset = d.lengthSq() > 0.001
                ? d.normalize().multiplyScalar(0.5)
                : new THREE.Vector3(0, 0.3, 0);
            }
          });

          if (currentGroup) scene.remove(currentGroup);
          currentGroup = wrapper;
          scene.add(currentGroup);

          if (isWireframe) {
            applyWireframe(currentGroup, true);
          }
          if (label && device && device.name) {
            label.textContent = `${device.name} — 3D Model (.glb)`;
          }
        },
        undefined,
        () => {
          // .glb fayl topilmasa, Three.js 3D maketi ko'rinib turaveradi
        }
      );
    }
  };
})();
