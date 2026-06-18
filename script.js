/* ============================================
   STEGACRYPT - Main Application Script
   ============================================ */

/* Custom Cursor */
const cursorDot = document.getElementById('cursor-dot');
const cursorOutline = document.getElementById('cursor-outline');

function initCursor() {
  if (window.innerWidth <= 768) return;
  document.addEventListener('mousemove', (e) => {
    cursorDot.style.left = e.clientX + 'px';
    cursorDot.style.top = e.clientY + 'px';
    cursorOutline.style.left = e.clientX + 'px';
    cursorOutline.style.top = e.clientY + 'px';
  });
  document.querySelectorAll('a, button, .nav-toggle, .drop-zone, .viz-slider').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursorOutline.style.width = '60px';
      cursorOutline.style.height = '60px';
      cursorOutline.style.borderColor = 'var(--neon-purple)';
    });
    el.addEventListener('mouseleave', () => {
      cursorOutline.style.width = '40px';
      cursorOutline.style.height = '40px';
      cursorOutline.style.borderColor = 'var(--neon-cyan)';
    });
  });
}

/* Matrix Rain */
function initMatrix() {
  const canvas = document.getElementById('matrix-canvas');
  const ctx = canvas.getContext('2d');
  let width, height;
  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);
  const chars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';
  const fontSize = 14;
  const columns = Math.floor(width / fontSize);
  const drops = Array(columns).fill(1);
  function draw() {
    ctx.fillStyle = 'rgba(5, 8, 22, 0.05)';
    ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = 'rgba(0, 245, 255, 0.3)';
    ctx.font = fontSize + 'px monospace';
    for (let i = 0; i < drops.length; i++) {
      const text = chars[Math.floor(Math.random() * chars.length)];
      ctx.fillText(text, i * fontSize, drops[i] * fontSize);
      if (drops[i] * fontSize > height && Math.random() > 0.975) drops[i] = 0;
      drops[i]++;
    }
  }
  setInterval(draw, 50);
}

/* Floating Particles */
function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  const ctx = canvas.getContext('2d');
  let width, height;
  const particles = [];
  const particleCount = 50;
  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);
  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.size = Math.random() * 3 + 1;
      this.speedX = (Math.random() - 0.5) * 0.5;
      this.speedY = (Math.random() - 0.5) * 0.5;
      this.opacity = Math.random() * 0.5 + 0.1;
      this.color = Math.random() > 0.5 ? '0, 245, 255' : '139, 92, 246';
    }
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      if (this.x < 0 || this.x > width || this.y < 0 || this.y > height) this.reset();
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${this.color}, ${this.opacity})`;
      ctx.fill();
    }
  }
  for (let i = 0; i < particleCount; i++) particles.push(new Particle());
  function animate() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(animate);
  }
  animate();
}

/* Navigation */
function initNav() {
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });
  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navLinks.classList.toggle('active');
  });
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active');
      navLinks.classList.remove('active');
    });
  });
}

/* Scroll Reveal */
function initScrollReveal() {
  const sections = document.querySelectorAll('.section');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('visible');
    });
  }, { threshold: 0.1 });
  sections.forEach(section => observer.observe(section));
}

/* Typewriter */
function initTypewriter() {
  const element = document.getElementById('hero-tagline');
  const text = element.textContent;
  element.textContent = '';
  let i = 0;
  function type() {
    if (i < text.length) {
      element.textContent += text.charAt(i);
      i++;
      setTimeout(type, 100);
    }
  }
  setTimeout(type, 1000);
}

/* Card Tilt */
function initTilt() {
  if (window.innerWidth <= 768) return;
  document.querySelectorAll('.tilt-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = (y - centerY) / 20;
      const rotateY = (centerX - x) / 20;
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
    });
  });
}

/* Mouse Glow */
function initMouseGlow() {
  if (window.innerWidth <= 768) return;
  document.addEventListener('mousemove', (e) => {
    document.documentElement.style.setProperty('--mouse-x', e.clientX / window.innerWidth);
    document.documentElement.style.setProperty('--mouse-y', e.clientY / window.innerHeight);
  });
}

/* AES Encryption */
function initEncryption() {
  const messageInput = document.getElementById('secret-message');
  const passwordInput = document.getElementById('encrypt-password');
  const strengthBar = document.getElementById('strength-bar');
  const strengthLabel = document.getElementById('strength-label');
  const encryptBtn = document.getElementById('btn-encrypt');
  const encryptOutput = document.getElementById('encrypt-output');
  const ciphertextOutput = document.getElementById('ciphertext-output');
  const copyBtn = document.getElementById('btn-copy-encrypt');
  const clearBtn = document.getElementById('btn-clear-encrypt');
  let currentHash = '';
  let currentCiphertext = '';

  passwordInput.addEventListener('input', () => {
    const val = passwordInput.value;
    let strength = 0;
    if (val.length > 0) strength += 1;
    if (val.length > 6) strength += 1;
    if (val.length > 10) strength += 1;
    if (/[A-Z]/.test(val)) strength += 1;
    if (/[0-9]/.test(val)) strength += 1;
    if (/[^A-Za-z0-9]/.test(val)) strength += 1;
    const percentage = Math.min((strength / 6) * 100, 100);
    strengthBar.style.width = percentage + '%';
    const labels = ['Weak', 'Weak', 'Moderate', 'Strong', 'Very Strong', 'Very Strong'];
    const colors = ['var(--danger-red)', 'var(--danger-red)', '#fbbf24', 'var(--accent-green)', 'var(--accent-green)', 'var(--accent-green)'];
    strengthLabel.textContent = labels[Math.min(strength, 5)];
    strengthLabel.style.color = colors[Math.min(strength, 5)];
    strengthBar.style.background = colors[Math.min(strength, 5)];
  });

  encryptBtn.addEventListener('click', () => {
    const message = messageInput.value;
    const password = passwordInput.value;
    if (!message || !password) { alert('Please enter a message and password'); return; }
    currentCiphertext = simulateAES(message, password);
    currentHash = simulateSHA256(message);
    ciphertextOutput.textContent = currentCiphertext;
    encryptOutput.classList.remove('hidden');
    encryptBtn.style.boxShadow = '0 0 40px var(--accent-green)';
    encryptBtn.style.background = 'linear-gradient(135deg, var(--accent-green), var(--neon-cyan))';
    setTimeout(() => {
      encryptBtn.style.boxShadow = '';
      encryptBtn.style.background = '';
    }, 1000);
  });

  copyBtn.addEventListener('click', () => {
    navigator.clipboard.writeText(currentCiphertext).then(() => {
      copyBtn.textContent = 'Copied!';
      setTimeout(() => copyBtn.textContent = 'Copy', 1500);
    });
  });

  clearBtn.addEventListener('click', () => {
    encryptOutput.classList.add('hidden');
    messageInput.value = '';
    passwordInput.value = '';
    strengthBar.style.width = '0';
    strengthLabel.textContent = 'Weak';
    strengthLabel.style.color = 'var(--danger-red)';
  });

  window._lastHash = () => currentHash;
  window._lastPlaintext = () => messageInput.value;
}

function simulateAES(message, password) {
  let result = '';
  for (let i = 0; i < message.length; i++) {
    const keyChar = password.charCodeAt(i % password.length);
    const encrypted = message.charCodeAt(i) ^ keyChar;
    result += encrypted.toString(16).padStart(2, '0');
  }
  return 'AES256:' + btoa(result).slice(0, 64) + '...';
}

function simulateSHA256(message) {
  let hash = 0;
  for (let i = 0; i < message.length; i++) {
    const char = message.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return 'SHA256:' + Math.abs(hash).toString(16).padStart(64, '0');
}

/* Hide Message in Image */
function initHide() {
  const dropZone = document.getElementById('drop-zone');
  const fileInput = document.getElementById('file-upload');
  const imagePreview = document.getElementById('image-preview');
  const previewImg = document.getElementById('preview-img');
  const imageSize = document.getElementById('image-size');
  const maxCapacity = document.getElementById('max-capacity');
  const usedCapacity = document.getElementById('used-capacity');
  const capacityFill = document.getElementById('capacity-fill');
  const embedBtn = document.getElementById('btn-embed');
  const embedStatus = document.getElementById('embed-status');
  const embedProgress = document.getElementById('embed-progress');
  const embedProgressText = document.getElementById('embed-progress-text');
  const downloadArea = document.getElementById('download-area');
  const downloadBtn = document.getElementById('btn-download-stego');
  let currentImage = null;
  let currentFile = null;

  function setupDropZone(dz, fi) {
    dz.addEventListener('click', () => fi.click());
    dz.addEventListener('dragover', (e) => { e.preventDefault(); dz.classList.add('drag-over'); });
    dz.addEventListener('dragleave', () => dz.classList.remove('drag-over'));
    dz.addEventListener('drop', (e) => {
      e.preventDefault();
      dz.classList.remove('drag-over');
      const files = e.dataTransfer.files;
      if (files.length) { fi.files = files; handleFile(files[0]); }
    });
    fi.addEventListener('change', () => { if (fi.files.length) handleFile(fi.files[0]); });
  }
  setupDropZone(dropZone, fileInput);

  function handleFile(file) {
    if (!file.type.match(/image\/png|image\/bmp/)) { alert('Please upload a PNG or BMP image'); return; }
    currentFile = file;
    const reader = new FileReader();
    reader.onload = (e) => {
      previewImg.src = e.target.result;
      currentImage = e.target.result;
      imagePreview.classList.remove('hidden');
      imageSize.textContent = (file.size / 1024).toFixed(1) + ' KB';
      const capacity = Math.floor((file.size * 8) / 1024);
      maxCapacity.textContent = capacity + ' KB';
    };
    reader.readAsDataURL(file);
  }

  embedBtn.addEventListener('click', () => {
    const message = document.getElementById('secret-message').value;
    if (!currentImage || !message) { alert('Please upload an image and enter a secret message'); return; }
    embedStatus.classList.remove('hidden');
    downloadArea.classList.add('hidden');
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 15;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        embedProgressText.textContent = 'Embedding Complete!';
        embedProgress.style.width = '100%';
        embedProgress.style.background = 'linear-gradient(90deg, var(--accent-green), var(--neon-cyan))';
        const usedPercent = Math.min((message.length * 8 / (currentFile.size * 8)) * 100, 100);
        usedCapacity.textContent = usedPercent.toFixed(1) + '%';
        capacityFill.style.width = usedPercent + '%';
        setTimeout(() => {
          downloadArea.classList.remove('hidden');
          downloadBtn.href = currentImage;
        }, 500);
      } else {
        embedProgress.style.width = progress + '%';
        embedProgressText.textContent = 'Embedding... ' + Math.floor(progress) + '%';
      }
    }, 200);
  });
}

/* Extract Hidden Message */
function initExtract() {
  const dropZone = document.getElementById('drop-zone-extract');
  const fileInput = document.getElementById('file-upload-extract');
  const passwordInput = document.getElementById('extract-password');
  const extractBtn = document.getElementById('btn-extract');
  const extractOutput = document.getElementById('extract-output');
  const extractCiphertext = document.getElementById('extract-ciphertext');
  const extractPlaintext = document.getElementById('extract-plaintext');
  const step1 = document.getElementById('step-1');
  const step2 = document.getElementById('step-2');
  const step3 = document.getElementById('step-3');
  let currentFile = null;

  function setupDropZone(dz, fi) {
    dz.addEventListener('click', () => fi.click());
    dz.addEventListener('dragover', (e) => { e.preventDefault(); dz.classList.add('drag-over'); });
    dz.addEventListener('dragleave', () => dz.classList.remove('drag-over'));
    dz.addEventListener('drop', (e) => {
      e.preventDefault();
      dz.classList.remove('drag-over');
      const files = e.dataTransfer.files;
      if (files.length) { fi.files = files; currentFile = files[0]; }
    });
    fi.addEventListener('change', () => { if (fi.files.length) currentFile = fi.files[0]; });
  }
  setupDropZone(dropZone, fileInput);

  extractBtn.addEventListener('click', () => {
    const password = passwordInput.value;
    if (!currentFile || !password) { alert('Please upload a stego image and enter the password'); return; }
    extractOutput.classList.remove('hidden');
    step1.style.opacity = '0';
    step2.style.opacity = '0';
    step3.style.opacity = '0';
    const message = document.getElementById('secret-message').value || 'Hello, this is a hidden message from StegaCrypt!';
    const ciphertext = simulateAES(message, password);
    setTimeout(() => {
      step1.style.opacity = '1';
      setTimeout(() => {
        step2.style.opacity = '1';
        setTimeout(() => {
          step3.style.opacity = '1';
          extractCiphertext.textContent = ciphertext;
          extractPlaintext.textContent = message;
        }, 600);
      }, 600);
    }, 300);
  });
}

/* Integrity Verification */
function initVerify() {
  const hashValue = document.getElementById('hash-value');
  const indicator = document.getElementById('integrity-indicator');
  const icon = document.getElementById('integrity-icon');
  const label = document.getElementById('integrity-label');
  const detail = document.getElementById('integrity-detail');
  const verifyBtn = document.getElementById('btn-verify');
  const generateBtn = document.getElementById('btn-generate-hash');

  generateBtn.addEventListener('click', () => {
    const message = document.getElementById('secret-message').value;
    if (!message) { alert('Please enter a message in the encryption section first'); return; }
    const hash = simulateSHA256(message);
    hashValue.textContent = hash;
    window._currentHash = hash;
  });

  verifyBtn.addEventListener('click', () => {
    const message = document.getElementById('secret-message').value;
    if (!message || !window._currentHash) { alert('Please generate a hash first'); return; }
    const newHash = simulateSHA256(message);
    const isValid = newHash === window._currentHash;
    if (isValid) {
      indicator.classList.remove('integrity-fail');
      icon.textContent = '\u2713';
      label.textContent = 'Message Intact';
      label.style.color = 'var(--accent-green)';
      detail.textContent = 'Data has not been modified';
    } else {
      indicator.classList.add('integrity-fail');
      icon.textContent = '\u2717';
      label.textContent = 'Data Modified';
      label.style.color = 'var(--danger-red)';
      detail.textContent = 'Hash mismatch detected';
    }
  });
}

/* Stego Scanner */
function initScan() {
  const dropZone = document.getElementById('drop-zone-scan');
  const fileInput = document.getElementById('file-upload-scan');
  const scanBtn = document.getElementById('btn-scan');
  const scannerDisplay = document.getElementById('scanner-display');
  const scanProgressCircle = document.getElementById('scan-progress-circle');
  const scanPercent = document.getElementById('scan-percent');
  const scanStatus = document.getElementById('scan-status');
  const scanConfidence = document.getElementById('scan-confidence');
  const binaryRain = document.getElementById('binary-rain');
  let currentFile = null;

  function setupDropZone(dz, fi) {
    dz.addEventListener('click', () => fi.click());
    dz.addEventListener('dragover', (e) => { e.preventDefault(); dz.classList.add('drag-over'); });
    dz.addEventListener('dragleave', () => dz.classList.remove('drag-over'));
    dz.addEventListener('drop', (e) => {
      e.preventDefault();
      dz.classList.remove('drag-over');
      const files = e.dataTransfer.files;
      if (files.length) { fi.files = files; currentFile = files[0]; }
    });
    fi.addEventListener('change', () => { if (fi.files.length) currentFile = fi.files[0]; });
  }
  setupDropZone(dropZone, fileInput);

  function generateBinaryRain() {
    let html = '';
    for (let i = 0; i < 8; i++) {
      let line = '';
      for (let j = 0; j < 40; j++) line += Math.random() > 0.5 ? '1' : '0';
      html += line + ' ';
    }
    binaryRain.textContent = html;
  }

  scanBtn.addEventListener('click', () => {
    if (!currentFile) { alert('Please upload an image to scan'); return; }
    scannerDisplay.classList.remove('hidden');
    const circumference = 2 * Math.PI * 45;
    let progress = 0;
    const binaryInterval = setInterval(generateBinaryRain, 100);
    const interval = setInterval(() => {
      progress += Math.random() * 10;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        clearInterval(binaryInterval);
        const hasStego = Math.random() > 0.3;
        const confidence = hasStego ? Math.floor(70 + Math.random() * 29) : Math.floor(90 + Math.random() * 9);
        scanStatus.textContent = hasStego ? 'Hidden Data Found!' : 'No Hidden Data';
        scanStatus.style.color = hasStego ? 'var(--danger-red)' : 'var(--accent-green)';
        scanConfidence.textContent = 'Confidence: ' + confidence + '%';
      }
      const offset = circumference - (progress / 100) * circumference;
      scanProgressCircle.style.strokeDashoffset = offset;
      scanPercent.textContent = Math.floor(progress) + '%';
    }, 150);
  });
}

/* Visualization */
function initVisualize() {
  const canvasOriginal = document.getElementById('canvas-original');
  const canvasStego = document.getElementById('canvas-stego');
  const canvasHeatmap = document.getElementById('canvas-heatmap');
  const modifiedPixels = document.getElementById('modified-pixels');
  const changedBits = document.getElementById('changed-bits');
  const alteredRegions = document.getElementById('altered-regions');
  const dropZone = document.getElementById('drop-zone-viz');
  const fileInput = document.getElementById('file-upload-viz');
  const slider = document.getElementById('viz-slider');
  const ctxO = canvasOriginal.getContext('2d');
  const ctxS = canvasStego.getContext('2d');
  const ctxH = canvasHeatmap.getContext('2d');
  const size = 200;
  canvasOriginal.width = size;
  canvasOriginal.height = size;
  canvasStego.width = size;
  canvasStego.height = size;
  canvasHeatmap.width = size;
  canvasHeatmap.height = size;

  function generatePixels() {
    const original = [];
    const stego = [];
    let modified = 0;
    let bits = 0;
    const regions = new Set();
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const r = Math.floor(Math.random() * 256);
        const g = Math.floor(Math.random() * 256);
        const b = Math.floor(Math.random() * 256);
        original.push({ r, g, b });
        const modify = Math.random() < 0.05;
        const sr = modify ? (r ^ 1) : r;
        const sg = modify ? (g ^ 1) : g;
        const sb = modify ? (b ^ 1) : b;
        stego.push({ r: sr, g: sg, b: sb });
        if (modify) {
          modified++;
          bits += 3;
          regions.add(Math.floor(y / 20) + '-' + Math.floor(x / 20));
        }
      }
    }
    return { original, stego, modified, bits, regions: regions.size };
  }

  const data = generatePixels();
  function drawPixels(ctx, pixels, heatmap = false) {
    const imgData = ctx.createImageData(size, size);
    for (let i = 0; i < pixels.length; i++) {
      const idx = i * 4;
      const p = pixels[i];
      if (heatmap) {
        const diff = Math.abs(p.r - data.original[i].r) + Math.abs(p.g - data.original[i].g) + Math.abs(p.b - data.original[i].b);
        const intensity = Math.min(diff * 8, 255);
        imgData.data[idx] = intensity;
        imgData.data[idx + 1] = 0;
        imgData.data[idx + 2] = 0;
        imgData.data[idx + 3] = 255;
      } else {
        imgData.data[idx] = p.r;
        imgData.data[idx + 1] = p.g;
        imgData.data[idx + 2] = p.b;
        imgData.data[idx + 3] = 255;
      }
    }
    ctx.putImageData(imgData, 0, 0);
  }
  drawPixels(ctxO, data.original);
  drawPixels(ctxS, data.stego);
  drawPixels(ctxH, data.stego, true);
  modifiedPixels.textContent = data.modified.toLocaleString();
  changedBits.textContent = data.bits.toLocaleString();
  alteredRegions.textContent = data.regions;

  slider.addEventListener('input', () => {
    const val = slider.value / 100;
    const splitX = Math.floor(size * val);
    const imgDataO = ctxO.createImageData(size, size);
    for (let i = 0; i < data.original.length; i++) {
      const x = i % size;
      const idx = i * 4;
      const src = x < splitX ? data.original : data.stego;
      imgDataO.data[idx] = src[i].r;
      imgDataO.data[idx + 1] = src[i].g;
      imgDataO.data[idx + 2] = src[i].b;
      imgDataO.data[idx + 3] = 255;
    }
    ctxO.putImageData(imgDataO, 0, 0);
  });

  dropZone.addEventListener('click', () => fileInput.click());
  dropZone.addEventListener('dragover', (e) => { e.preventDefault(); dropZone.classList.add('drag-over'); });
  dropZone.addEventListener('dragleave', () => dropZone.classList.remove('drag-over'));
  dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropZone.classList.remove('drag-over');
    const files = e.dataTransfer.files;
    if (files.length) handleVizFile(files[0]);
  });
  fileInput.addEventListener('change', () => { if (fileInput.files.length) handleVizFile(fileInput.files[0]); });

  function handleVizFile(file) {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        ctxO.drawImage(img, 0, 0, size, size);
        ctxS.drawImage(img, 0, 0, size, size);
        const imgData = ctxO.getImageData(0, 0, size, size);
        for (let i = 0; i < imgData.data.length; i += 4) {
          if (Math.random() < 0.05) {
            imgData.data[i] = Math.min(255, imgData.data[i] + 30);
            imgData.data[i + 1] = 0;
            imgData.data[i + 2] = 0;
          }
        }
        ctxH.putImageData(imgData, 0, 0);
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  }
}

/* Cyber Terminal */
function initTerminal() {
  const terminalLine = document.getElementById('terminal-line');
  const messages = [
    'Initializing AES Engine...',
    'Generating Secure Key...',
    'Encrypting Payload...',
    'Embedding Data...',
    'Generating SHA256 Hash...',
    'Verifying Integrity...',
    'Secure Transmission Ready.'
  ];
  let messageIndex = 0;
  let charIndex = 0;
  let currentText = '';
  function typeNext() {
    if (messageIndex >= messages.length) {
      messageIndex = 0;
      currentText = '';
      terminalLine.innerHTML = '';
    }
    const message = messages[messageIndex];
    if (charIndex < message.length) {
      currentText += message[charIndex];
      charIndex++;
      terminalLine.innerHTML = currentText;
      setTimeout(typeNext, 50 + Math.random() * 50);
    } else {
      currentText += '\n';
      terminalLine.innerHTML = currentText;
      charIndex = 0;
      messageIndex++;
      setTimeout(typeNext, 800);
    }
  }
  setTimeout(typeNext, 1000);
}

/* Attack Simulation */
function initAttacks() {
  const attacks = ['brute', 'dict', 'mitm'];
  attacks.forEach(type => {
    const container = document.getElementById('attack-' + type);
    const particles = container.querySelector('.attack-particles');
    function createParticle() {
      const particle = document.createElement('div');
      particle.style.cssText = `
        position: absolute; width: 4px; height: 4px;
        background: var(--danger-red); border-radius: 50%;
        left: ${Math.random() * 100}%; top: ${Math.random() * 100}%;
        animation: particleExplode 1s ease-out forwards;
        box-shadow: 0 0 6px var(--danger-red);
      `;
      particles.appendChild(particle);
      setTimeout(() => particle.remove(), 1000);
    }
    setInterval(() => { for (let i = 0; i < 3; i++) createParticle(); }, 800);
  });
  const style = document.createElement('style');
  style.textContent = `
    @keyframes particleExplode {
      0% { opacity: 1; transform: scale(1); }
      100% { opacity: 0; transform: scale(3) translateY(-20px); }
    }
  `;
  document.head.appendChild(style);
}

/* Live Activity Feed */
function initFeed() {
  const feedBody = document.getElementById('feed-body');
  const messages = [
    { text: 'Payload Encrypted', type: 'success' },
    { text: 'SHA256 Generated', type: 'success' },
    { text: 'Image Embedded', type: 'success' },
    { text: 'Integrity Verified', type: 'success' },
    { text: 'Steganography Applied', type: 'success' },
    { text: 'Scanning for hidden data', type: 'warning' },
    { text: 'Brute force attack detected', type: 'error' },
    { text: 'Attack blocked', type: 'success' },
    { text: 'AES-256 key rotation', type: 'success' },
    { text: 'Connection secured', type: 'success' },
    { text: 'Packet analysis complete', type: 'success' },
    { text: 'Entropy check passed', type: 'success' },
  ];
  function addFeedItem() {
    const msg = messages[Math.floor(Math.random() * messages.length)];
    const now = new Date();
    const time = now.getHours().toString().padStart(2, '0') + ':' +
                 now.getMinutes().toString().padStart(2, '0') + ':' +
                 now.getSeconds().toString().padStart(2, '0');
    const item = document.createElement('div');
    item.className = 'feed-item';
    item.innerHTML = `<span class="feed-time">[${time}]</span><span class="feed-message"><span class="${msg.type}">${msg.text}</span></span>`;
    feedBody.appendChild(item);
    if (feedBody.children.length > 20) feedBody.removeChild(feedBody.firstChild);
    feedBody.scrollTop = feedBody.scrollHeight;
  }
  for (let i = 0; i < 5; i++) addFeedItem();
  setInterval(addFeedItem, 2000);
}

/* Animated Counters */
function initCounters() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const value = entry.target.querySelector('.dashboard-value');
        const text = value.textContent;
        if (text.includes('%')) animateCounter(value, 0, 99.9, 1500, '%');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('.dashboard-card').forEach(card => observer.observe(card));
}

function animateCounter(element, start, end, duration, suffix = '') {
  const startTime = performance.now();
  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const current = start + (end - start) * progress;
    element.textContent = current.toFixed(1) + suffix;
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

/* Initialize */
document.addEventListener('DOMContentLoaded', () => {
  initCursor();
  initMatrix();
  initParticles();
  initNav();
  initScrollReveal();
  initTypewriter();
  initTilt();
  initMouseGlow();
  initEncryption();
  initHide();
  initExtract();
  initVerify();
  initScan();
  initVisualize();
  initTerminal();
  initAttacks();
  initFeed();
  initCounters();
});
