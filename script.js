// ===== Romantic Scene Logic =====

// Generate cherry blossom petals for Scene 1
function generatePetals() {
  const container = document.getElementById('petalsContainer');
  for (let i = 0; i < 25; i++) {
    const petal = document.createElement('div');
    petal.className = 'petal';
    petal.innerHTML = '<svg viewBox="0 0 24 24"><path fill="' +
      (Math.random() > 0.5 ? '#ffb7c5' : '#ffc1cc') +
      '" d="M12 2C9 2 6 5 6 9c0 3 2 6 6 11 4-5 6-8 6-11 0-4-3-7-6-7z" opacity="0.8"/></svg>';
    petal.style.left = Math.random() * 100 + '%';
    petal.style.animationDuration = (Math.random() * 5 + 5) + 's';
    petal.style.animationDelay = (Math.random() * 8) + 's';
    petal.style.transform = 'scale(' + (0.6 + Math.random() * 0.8) + ')';
    container.appendChild(petal);
  }
}
generatePetals();

// Generate floating hearts for Scene 3
function generateFloatingHearts() {
  const container = document.getElementById('floatingHearts');
  const hearts = ['💕', '💖', '💗', '❤️', '🌸', '✨'];
  for (let i = 0; i < 15; i++) {
    const heart = document.createElement('div');
    heart.className = 'floating-heart';
    heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    heart.style.left = Math.random() * 100 + '%';
    heart.style.animationDuration = (Math.random() * 5 + 5) + 's';
    heart.style.animationDelay = (Math.random() * 6) + 's';
    heart.style.fontSize = (0.8 + Math.random() * 1) + 'rem';
    container.appendChild(heart);
  }
}

let envelopeOpened = false;

// Piano sound for romantic scene
function playPianoNote(freq, delay, duration) {
  try {
    const ctx = ensureAudioCtx();
    const osc = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();
    const gain2 = ctx.createGain();

    osc.connect(gain);
    osc2.connect(gain2);
    gain.connect(ctx.destination);
    gain2.connect(ctx.destination);

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, ctx.currentTime + delay);
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(freq, ctx.currentTime + delay);

    const dur = duration || 1.2;
    gain.gain.setValueAtTime(0, ctx.currentTime + delay);
    gain.gain.linearRampToValueAtTime(0.12, ctx.currentTime + delay + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + dur);

    gain2.gain.setValueAtTime(0, ctx.currentTime + delay);
    gain2.gain.linearRampToValueAtTime(0.04, ctx.currentTime + delay + 0.05);
    gain2.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + dur * 0.8);

    osc.start(ctx.currentTime + delay);
    osc.stop(ctx.currentTime + delay + dur);
    osc2.start(ctx.currentTime + delay);
    osc2.stop(ctx.currentTime + delay + dur * 0.8);
  } catch (e) {}
}

// Romantic piano melody
function playRomanticPiano() {
  // Gentle melody: C E G C' E' (arpeggiated, dreamy)
  const notes = [
    { freq: 262, delay: 0, dur: 2.0 },     // C4
    { freq: 330, delay: 0.4, dur: 1.8 },   // E4
    { freq: 392, delay: 0.8, dur: 1.6 },   // G4
    { freq: 523, delay: 1.2, dur: 1.8 },   // C5
    { freq: 659, delay: 1.6, dur: 2.0 },   // E5
    { freq: 523, delay: 2.4, dur: 1.5 },   // C5
    { freq: 392, delay: 3.0, dur: 1.8 },   // G4
    { freq: 440, delay: 3.5, dur: 2.0 },   // A4
    { freq: 523, delay: 4.0, dur: 2.5 },   // C5
    { freq: 494, delay: 4.8, dur: 1.5 },   // B4
    { freq: 440, delay: 5.3, dur: 1.8 },   // A4
    { freq: 392, delay: 5.8, dur: 2.0 },   // G4
    { freq: 330, delay: 6.5, dur: 2.5 },   // E4
    { freq: 349, delay: 7.2, dur: 1.5 },   // F4
    { freq: 392, delay: 7.8, dur: 2.0 },   // G4
    { freq: 523, delay: 8.5, dur: 3.0 },   // C5 (hold)
  ];
  notes.forEach(n => playPianoNote(n.freq, n.delay, n.dur));
}

// Soft envelope open sound
function playEnvelopeOpenSound() {
  try {
    const ctx = ensureAudioCtx();
    // Soft whoosh
    const bufSize = ctx.sampleRate * 0.6;
    const buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < bufSize; i++) {
      const t = i / ctx.sampleRate;
      data[i] = (Math.random() * 2 - 1) * 0.04 * Math.exp(-t * 4) * Math.sin(t * 800);
    }
    const source = ctx.createBufferSource();
    source.buffer = buf;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2000, ctx.currentTime);
    source.connect(filter);
    filter.connect(ctx.destination);
    source.start();

    // Gentle chime
    setTimeout(() => {
      playPianoNote(784, 0, 1.5); // G5
      playPianoNote(1047, 0.15, 1.2); // C6
    }, 300);
  } catch (e) {}
}

// Scene 1 → Scene 2 (open envelope) → Scene 3 (letter)
function openEnvelope() {
  if (envelopeOpened) return;
  envelopeOpened = true;

  ensureAudioCtx();
  playEnvelopeOpenSound();
  vibrate(100);

  // Open the flap
  const flap = document.getElementById('envelopeFlap');
  flap.classList.add('open');

  // Slide letter paper up
  setTimeout(() => {
    const paper = document.getElementById('letterPaper');
    paper.classList.add('slide-up');
  }, 600);

  // Start piano music
  setTimeout(() => {
    playRomanticPiano();
  }, 1000);

  // Transition to Scene 3 (the full letter)
  setTimeout(() => {
    const scene1 = document.getElementById('scene1');
    scene1.classList.add('hidden');

    setTimeout(() => {
      scene1.style.display = 'none';
      showLoveLetter();
    }, 800);
  }, 3000);
}

// Show Scene 3 – Love Letter with typewriter character-by-character effect
function showLoveLetter() {
  const scene3 = document.getElementById('scene3');
  generateFloatingHearts();

  // Force reflow then animate in
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      scene3.classList.add('active');
    });
  });

  const lines = document.querySelectorAll('.letter-line');
  const letterCard = document.getElementById('letterCard');
  const charSpeed = 40;      // ms per character
  const linePause = 400;     // pause between lines (ms)
  const blankLinePause = 250; // shorter pause for blank lines

  // Helper: scroll card so the current line stays visible near the center
  function scrollToLine(el) {
    if (!letterCard || !el) return;
    requestAnimationFrame(() => {
      const elRect = el.getBoundingClientRect();
      const cardRect = letterCard.getBoundingClientRect();
      const scrollTarget = letterCard.scrollTop + (elRect.top - cardRect.top) - cardRect.height * 0.55;
      letterCard.scrollTo({ top: Math.max(0, scrollTarget), behavior: 'smooth' });
    });
  }

  // Typewriter: type out one line character by character, returns a Promise
  function typewriteLine(line) {
    return new Promise((resolve) => {
      // Save original HTML content (may contain <span> children)
      const originalHTML = line.innerHTML;
      const isBlank = line.textContent.trim() === '' || line.innerHTML.trim() === '&nbsp;';

      // Show the line container
      line.style.display = 'block';
      line.style.opacity = '1';

      if (isBlank) {
        // Blank spacer line — just show and move on quickly
        line.innerHTML = '&nbsp;';
        setTimeout(resolve, blankLinePause);
        return;
      }

      // Extract plain text and any highlight/emoji spans for reconstruction
      // We'll type character by character using the plain text, then restore rich HTML at the end
      const fullText = line.textContent;
      line.textContent = '';

      // Create a blinking cursor
      const cursor = document.createElement('span');
      cursor.className = 'typewriter-cursor';
      cursor.textContent = '|';
      line.appendChild(cursor);

      let charIndex = 0;

      function typeNextChar() {
        if (charIndex < fullText.length) {
          // Insert character before cursor
          cursor.before(document.createTextNode(fullText[charIndex]));
          charIndex++;
          scrollToLine(line);
          setTimeout(typeNextChar, charSpeed);
        } else {
          // Typing done — restore original rich HTML (with highlights, emojis)
          line.innerHTML = originalHTML;
          scrollToLine(line);
          setTimeout(resolve, linePause);
        }
      }

      typeNextChar();
    });
  }

  // Type all lines sequentially
  async function typeAllLines() {
    // Small initial delay for scene transition
    await new Promise(r => setTimeout(r, 800));

    for (let i = 0; i < lines.length; i++) {
      await typewriteLine(lines[i]);
    }

    // Show signature with fade-in
    const signature = document.querySelector('.letter-signature');
    signature.style.transition = 'opacity 1.2s ease';
    signature.style.opacity = '1';
    scrollToLine(signature);

    // Show button after a pause
    await new Promise(r => setTimeout(r, 1200));
    const btnContainer = document.getElementById('letterBtnContainer');
    btnContainer.style.transition = 'opacity 0.8s ease';
    btnContainer.style.opacity = '1';
    scrollToLine(btnContainer);
  }

  typeAllLines();

  // Play piano music in rounds throughout the letter
  setTimeout(() => {
    playRomanticPiano();
  }, 2000);
  setTimeout(() => {
    playRomanticPiano();
  }, 12000);
}

// Scene 4 – Transition flash → reveal the wheel
function openGift() {
  playClickSound();
  vibrate(200);

  const scene3 = document.getElementById('scene3');
  const flash = document.getElementById('scene4Flash');

  // Fade out letter
  scene3.classList.remove('active');

  setTimeout(() => {
    scene3.style.display = 'none';

    // Show golden flash
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        flash.classList.add('active');
      });
    });

    // Play a magical transition sound
    playTing();

    setTimeout(() => {
      // Fade out flash
      flash.classList.add('fade-out');

      // Reveal the wheel
      const mainContainer = document.getElementById('mainContainer');
      const bgPattern = document.getElementById('bgPattern');
      const floatingCoins = document.getElementById('floatingCoins');
      const musicToggle = document.getElementById('musicToggle');

      mainContainer.classList.remove('hidden-initial');
      bgPattern.classList.remove('hidden-initial');
      floatingCoins.classList.remove('hidden-initial');
      musicToggle.classList.remove('hidden-initial');

      mainContainer.classList.add('reveal-anim');

      // Re-draw wheel & re-generate lights since container was hidden
      drawWheel(0);
      const lightsEl = document.getElementById("wheelLights");
      if (lightsEl.children.length === 0) generateLights();

      setTimeout(() => {
        flash.style.display = 'none';
        // Start festive music
        if (!musicInitialized) {
          createBgMusic();
        }
      }, 800);
    }, 2000);
  }, 800);
}

// ===== Wheel Configuration =====
const prizes = [
  {
    label: "10K",
    value: "10.000",
    color: "#D32F2F",
    textColor: "#FFE44D",
  },
  {
    label: "50K",
    value: "50.000",
    color: "#FFD700",
    textColor: "#8B0000",
  },
  {
    label: "999K",
    value: "999.000",
    color: "#FF1744",
    textColor: "#FFFFFF",
  },
  {
    label: "20K",
    value: "20.000",
    color: "#FFC107",
    textColor: "#8B0000",
  },
  {
    label: "100K",
    value: "100.000",
    color: "#C62828",
    textColor: "#FFE44D",
  },
  { label: "5K", value: "5.000", color: "#FFD700", textColor: "#8B0000" },
  {
    label: "200K",
    value: "200.000",
    color: "#B71C1C",
    textColor: "#FFE44D",
  },
  {
    label: "500K",
    value: "500.000",
    color: "#FFC107",
    textColor: "#8B0000",
  },
  { label: "1K", value: "1.000", color: "#D32F2F", textColor: "#FFE44D" },
  {
    label: "888K",
    value: "888.000",
    color: "#FFD700",
    textColor: "#8B0000",
  },
  {
    label: "30K",
    value: "30.000",
    color: "#C62828",
    textColor: "#FFE44D",
  },
  { label: "2K", value: "2.000", color: "#FFC107", textColor: "#8B0000" },
];

// The winning prize index (999K is at index 2)
const WINNING_INDEX = 2;

const canvas = document.getElementById("wheelCanvas");
const ctx = canvas.getContext("2d");
const totalSlices = prizes.length;
const sliceAngle = (2 * Math.PI) / totalSlices;
let currentAngle = 0;
let isSpinning = false;

// ===== Sound Effects (Web Audio API) =====
const AudioCtx = window.AudioContext || window.webkitAudioContext;
let audioCtx = null;

function ensureAudioCtx() {
  if (!audioCtx) audioCtx = new AudioCtx();
  return audioCtx;
}

// Tick sound - plays each time pointer passes a slice boundary
function playTick(volume) {
  try {
    const ctx = ensureAudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = "sine";
    osc.frequency.setValueAtTime(
      800 + Math.random() * 400,
      ctx.currentTime
    );
    gain.gain.setValueAtTime(volume || 0.15, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.06);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.06);
  } catch (e) {}
}

// Drumroll / suspense sound
function playDrumroll() {
  try {
    const ctx = ensureAudioCtx();
    const duration = 2.5;
    const bufferSize = ctx.sampleRate * duration;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    // Create a tremolo noise that builds up
    for (let i = 0; i < bufferSize; i++) {
      const t = i / ctx.sampleRate;
      const envelope =
        Math.min(t / 0.3, 1) *
        Math.max(0, 1 - (t - duration + 0.3) / 0.3);
      const tremolo =
        0.5 + 0.5 * Math.sin(2 * Math.PI * (15 + t * 5) * t);
      data[i] = (Math.random() * 2 - 1) * 0.08 * envelope * tremolo;
    }

    const source = ctx.createBufferSource();
    source.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(200, ctx.currentTime);
    filter.frequency.linearRampToValueAtTime(
      600,
      ctx.currentTime + duration
    );
    filter.Q.value = 1;

    source.connect(filter);
    filter.connect(ctx.destination);
    source.start();
  } catch (e) {}
}

// Win fanfare sound
function playFanfare() {
  try {
    const ctx = ensureAudioCtx();
    const notes = [523, 659, 784, 1047]; // C5, E5, G5, C6
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, ctx.currentTime + i * 0.15);
      gain.gain.setValueAtTime(0, ctx.currentTime + i * 0.15);
      gain.gain.linearRampToValueAtTime(
        0.2,
        ctx.currentTime + i * 0.15 + 0.05
      );
      gain.gain.exponentialRampToValueAtTime(
        0.001,
        ctx.currentTime + i * 0.15 + 0.5
      );
      osc.start(ctx.currentTime + i * 0.15);
      osc.stop(ctx.currentTime + i * 0.15 + 0.5);
    });

    // Shimmer effect
    setTimeout(() => {
      const osc2 = ctx.createOscillator();
      const gain2 = ctx.createGain();
      osc2.connect(gain2);
      gain2.connect(ctx.destination);
      osc2.type = "sine";
      osc2.frequency.setValueAtTime(1568, ctx.currentTime); // G6
      osc2.frequency.linearRampToValueAtTime(2093, ctx.currentTime + 0.3);
      gain2.gain.setValueAtTime(0.1, ctx.currentTime);
      gain2.gain.exponentialRampToValueAtTime(
        0.001,
        ctx.currentTime + 0.8
      );
      osc2.start();
      osc2.stop(ctx.currentTime + 0.8);
    }, 600);
  } catch (e) {}
}

// Click / button press sound
function playClickSound() {
  try {
    const ctx = ensureAudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = "sine";
    osc.frequency.setValueAtTime(600, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(
      900,
      ctx.currentTime + 0.1
    );
    gain.gain.setValueAtTime(0.2, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);
    osc.start();
    osc.stop(ctx.currentTime + 0.15);
  } catch (e) {}
}

// Countdown beep sound (ascending pitch)
function playCountdownBeep(num) {
  try {
    const ctx = ensureAudioCtx();
    const freq = num === 0 ? 1200 : 600 + (3 - num) * 100;
    const dur = num === 0 ? 0.3 : 0.15;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = num === 0 ? "square" : "sine";
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    if (num === 0)
      osc.frequency.linearRampToValueAtTime(1600, ctx.currentTime + dur);
    gain.gain.setValueAtTime(0.2, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
    osc.start();
    osc.stop(ctx.currentTime + dur);
  } catch (e) {}
}

// "Ting!" sparkle sound when winning
function playTing() {
  try {
    const ctx = ensureAudioCtx();
    // Multiple high-pitched sparkle tones
    [2637, 3136, 3520, 4186].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, ctx.currentTime + i * 0.08);
      gain.gain.setValueAtTime(0, ctx.currentTime + i * 0.08);
      gain.gain.linearRampToValueAtTime(
        0.15,
        ctx.currentTime + i * 0.08 + 0.01
      );
      gain.gain.exponentialRampToValueAtTime(
        0.001,
        ctx.currentTime + i * 0.08 + 0.6
      );
      osc.start(ctx.currentTime + i * 0.08);
      osc.stop(ctx.currentTime + i * 0.08 + 0.6);
    });
  } catch (e) {}
}

// Firework crackle sound
function playFireworkSound() {
  try {
    const ctx = ensureAudioCtx();
    // Series of pops
    for (let i = 0; i < 8; i++) {
      const delay = i * 0.12 + Math.random() * 0.08;
      const bufSize = ctx.sampleRate * 0.08;
      const buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let j = 0; j < bufSize; j++) {
        data[j] =
          (Math.random() * 2 - 1) * Math.exp(-j / (bufSize * 0.15));
      }
      const source = ctx.createBufferSource();
      source.buffer = buf;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.1, ctx.currentTime + delay);
      gain.gain.exponentialRampToValueAtTime(
        0.001,
        ctx.currentTime + delay + 0.1
      );
      source.connect(gain);
      gain.connect(ctx.destination);
      source.start(ctx.currentTime + delay);
    }
    // Whoosh up
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.connect(g);
    g.connect(ctx.destination);
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(100, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(
      2000,
      ctx.currentTime + 0.4
    );
    g.gain.setValueAtTime(0.05, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
    osc.start();
    osc.stop(ctx.currentTime + 0.5);
  } catch (e) {}
}

// Mobile vibration helper
function vibrate(pattern) {
  try {
    if (navigator.vibrate) navigator.vibrate(pattern);
  } catch (e) {}
}

let lastTickSlice = -1; // Track which slice the pointer was on

// ===== Draw Wheel =====
function drawWheel(rotation) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const centerX = canvas.width / 2;
  const centerY = canvas.height / 2;
  const radius = canvas.width / 2 - 4;

  for (let i = 0; i < totalSlices; i++) {
    const startAngle = rotation + i * sliceAngle;
    const endAngle = startAngle + sliceAngle;

    // Draw slice
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.arc(centerX, centerY, radius, startAngle, endAngle);
    ctx.closePath();
    ctx.fillStyle = prizes[i].color;
    ctx.fill();

    // Slice border
    ctx.strokeStyle = "rgba(255,255,255,0.3)";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Draw text
    ctx.save();
    ctx.translate(centerX, centerY);
    ctx.rotate(startAngle + sliceAngle / 2);
    ctx.fillStyle = prizes[i].textColor;
    ctx.font = 'bold 28px "Be Vietnam Pro", sans-serif';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    // Draw text along the radius
    const textRadius = radius * 0.65;
    ctx.fillText(prizes[i].label, textRadius, 0);

    // Draw small icon
    ctx.font = "18px serif";
    ctx.fillText("💰", radius * 0.38, 0);

    ctx.restore();
  }

  // Inner circle shadow
  ctx.beginPath();
  ctx.arc(centerX, centerY, 45, 0, 2 * Math.PI);
  ctx.fillStyle = "rgba(139, 0, 0, 0.3)";
  ctx.fill();
}

// ===== Initialize Wheel =====
drawWheel(0);

// ===== Generate Light Dots =====
function generateLights() {
  const container = document.getElementById("wheelLights");
  const numLights = 24;
  const lightContainer = container;
  const w = container.offsetWidth || 370;
  const r = w / 2;

  for (let i = 0; i < numLights; i++) {
    const angle = (i / numLights) * 2 * Math.PI - Math.PI / 2;
    const x = r + (r - 8) * Math.cos(angle) - 5;
    const y = r + (r - 8) * Math.sin(angle) - 5;

    const dot = document.createElement("div");
    dot.className = "light-dot";
    dot.style.left = x + "px";
    dot.style.top = y + "px";
    dot.style.animationDelay = i * 0.1 + "s";
    lightContainer.appendChild(dot);
  }
}
generateLights();

// ===== Countdown before spin =====
function startCountdown(callback) {
  const overlay = document.getElementById("countdownOverlay");
  const numEl = document.getElementById("countdownNumber");
  overlay.classList.add("active");

  let count = 3;
  numEl.textContent = count;
  numEl.className = "countdown-number";
  playCountdownBeep(count);
  vibrate(100);

  const countInterval = setInterval(() => {
    count--;
    if (count > 0) {
      numEl.textContent = count;
      // Re-trigger animation
      numEl.className = "";
      void numEl.offsetWidth;
      numEl.className = "countdown-number";
      playCountdownBeep(count);
      vibrate(100);
    } else if (count === 0) {
      numEl.textContent = "QUAY!";
      numEl.className = "";
      void numEl.offsetWidth;
      numEl.className = "countdown-go";
      playCountdownBeep(0);
      vibrate(200);
    } else {
      clearInterval(countInterval);
      overlay.classList.remove("active");
      callback();
    }
  }, 800);
}

// ===== Spin the Wheel =====
function spinWheel() {
  if (isSpinning) return;
  isSpinning = true;

  playClickSound();
  lastTickSlice = -1;

  const spinBtn = document.getElementById("spinBtn");
  spinBtn.disabled = true;
  spinBtn.textContent = "⏳ Chuẩn bị...";

  // Start countdown then spin
  startCountdown(() => {
    spinBtn.textContent = "🎰 Đang quay...";
    doSpin();
  });
}

function doSpin() {
  const wheelContainer = document.getElementById("wheelContainer");
  wheelContainer.classList.add("spinning");

  // Start continuous vibration pattern on mobile
  vibrate([50, 30, 50, 30, 50, 30, 50, 30, 50]);
  const vibInterval = setInterval(() => {
    if (!isSpinning) {
      clearInterval(vibInterval);
      return;
    }
    vibrate(30);
  }, 200);

  // Calculate target angle to land on 999K (index 2)
  const fullRotations = 5 + Math.floor(Math.random() * 5); // 5-9 full rotations
  const targetSliceMiddle = WINNING_INDEX * sliceAngle + sliceAngle / 2;

  const randomOffset = (Math.random() - 0.5) * sliceAngle * 0.6;
  const targetAngle = -(Math.PI / 2) - targetSliceMiddle + randomOffset;
  const totalRotation =
    fullRotations * 2 * Math.PI +
    (targetAngle - (currentAngle % (2 * Math.PI)));

  const startAngle = currentAngle;
  const duration = 6000 + Math.random() * 2000; // 6-8 seconds (longer for more suspense)
  const startTime = performance.now();

  // Enhanced ease-out: very smooth deceleration at the end
  function easeOutQuint(t) {
    return 1 - Math.pow(1 - t, 5);
  }

  const pointer = document.getElementById("wheelPointer");

  function animate(now) {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = easeOutQuint(progress);

    currentAngle = startAngle + totalRotation * eased;
    drawWheel(currentAngle);

    // Switch from shake to calm when slowing down
    if (progress > 0.6) {
      wheelContainer.classList.remove("spinning");
      wheelContainer.classList.add("slowing");
    }

    // Play tick sound + bounce pointer when crossing a slice boundary
    const pointerAngle = (-Math.PI / 2 - currentAngle) % (2 * Math.PI);
    const normalizedPointer =
      ((pointerAngle % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
    const currentSlice =
      Math.floor(normalizedPointer / sliceAngle) % totalSlices;

    if (currentSlice !== lastTickSlice) {
      lastTickSlice = currentSlice;
      // Volume & pitch change as wheel slows down
      const tickVolume = 0.08 + (1 - progress) * 0.15;
      playTick(tickVolume);

      // Visual pointer bounce
      pointer.classList.add("tick");
      setTimeout(() => pointer.classList.remove("tick"), 50);

      // Haptic feedback on each tick (mobile)
      if (progress > 0.7) vibrate(15);
    }

    if (progress < 1) {
      requestAnimationFrame(animate);
    } else {
      // Spin complete!
      wheelContainer.classList.remove("spinning", "slowing");
      clearInterval(vibInterval);
      isSpinning = false;
      vibrate(300); // Strong vibrate on stop
      showResult();
    }
  }

  requestAnimationFrame(animate);
}

// ===== Show Result → Cat Story Flow =====
let catSlideIndex = 0;
const totalCatSlides = 5;

function showResult() {
  // Short delay then start cat story
  setTimeout(() => {
    playTing();
    playFanfare();
    vibrate([100, 50, 100, 50, 200]);
    startConfetti();
    startFireworks();
    startEnvelopeRain();
    startCatStory();
  }, 800);
}

function startCatStory() {
  const overlay = document.getElementById('catStoryOverlay');
  overlay.classList.add('active');

  // Create dots
  const dotsContainer = document.getElementById('catDots');
  dotsContainer.innerHTML = '';
  for (let i = 0; i < totalCatSlides; i++) {
    const dot = document.createElement('div');
    dot.className = 'cat-dot';
    dotsContainer.appendChild(dot);
  }

  // Show slide 1
  catSlideIndex = 0;
  showCatSlide(0);

  // Click/tap to advance (but not on the final slide's buttons)
  overlay.onclick = function(e) {
    if (e.target.closest('.cat-btn')) return;
    advanceCatSlide();
  };
}

function showCatSlide(index) {
  // Hide all slides
  for (let i = 1; i <= totalCatSlides; i++) {
    const slide = document.getElementById('catSlide' + i);
    slide.classList.remove('active');
  }

  // Show current slide
  const current = document.getElementById('catSlide' + (index + 1));
  current.classList.remove('active');
  // Re-trigger animation
  void current.offsetWidth;
  current.classList.add('active');

  // Update dots
  const dots = document.querySelectorAll('.cat-dot');
  dots.forEach((d, i) => {
    d.classList.toggle('active', i === index);
  });

  // Hide tap hint on last slide
  const hint = document.getElementById('catTapHint');
  hint.style.display = index === totalCatSlides - 1 ? 'none' : 'block';

  // Play sounds per slide
  if (index === 1) {
    playClickSound();
  } else if (index === 2 || index === 3) {
    playTing();
  } else if (index === 4) {
    playRomanticPiano();
    playFireworkSound();
    vibrate(200);
  }
}

function advanceCatSlide() {
  if (catSlideIndex < totalCatSlides - 1) {
    catSlideIndex++;
    showCatSlide(catSlideIndex);
    // Activate runaway button on slide 5
    if (catSlideIndex === totalCatSlides - 1) {
      initRunawayButton();
    }
  }
}

// ===== Runaway Button =====
let runawayCount = 0;
const runawayMessages = [
  "Giữ nuôi 😼",
  "Hông được đâu 😜",
  "Bắt được thì mới nói 🏃",
  "Nhanh hơn nào~ 😏",
  "Ehe~ chạm thử đi 😆",
  "Gần rồi... hay chưa? 🤭",
  "Thôi bấm nút kia đi 💕",
];

function initRunawayButton() {
  const btn = document.getElementById('catBtnRunaway');
  if (!btn) return;

  runawayCount = 0;

  // Mouse hover → dodge
  btn.addEventListener('mouseenter', dodgeButton);
  // Touch → dodge
  btn.addEventListener('touchstart', dodgeButton, { passive: true });
}

function dodgeButton(e) {
  const btn = document.getElementById('catBtnRunaway');
  if (!btn) return;

  // Add runaway class on first dodge
  if (!btn.classList.contains('runaway')) {
    btn.classList.add('runaway');
  }

  runawayCount++;

  // Change button text for fun
  if (runawayCount < runawayMessages.length) {
    btn.textContent = runawayMessages[runawayCount];
  }

  // Play a tiny sound
  playTick();

  // Calculate random position within viewport
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const btnW = btn.offsetWidth;
  const btnH = btn.offsetHeight;
  const margin = 20;

  let newX, newY;
  let attempts = 0;

  // Get cursor / touch position
  let cursorX = vw / 2;
  let cursorY = vh / 2;
  if (e.type === 'mouseenter') {
    cursorX = e.clientX;
    cursorY = e.clientY;
  } else if (e.touches && e.touches.length > 0) {
    cursorX = e.touches[0].clientX;
    cursorY = e.touches[0].clientY;
  }

  // Find a position far from cursor
  do {
    newX = margin + Math.random() * (vw - btnW - margin * 2);
    newY = margin + Math.random() * (vh - btnH - margin * 2);
    attempts++;
  } while (
    Math.hypot(newX - cursorX, newY - cursorY) < 150 &&
    attempts < 20
  );

  btn.style.left = newX + 'px';
  btn.style.top = newY + 'px';

  // Slight random rotation for playfulness
  const rotate = (Math.random() - 0.5) * 20;
  btn.style.transform = `rotate(${rotate}deg)`;

  // Vibrate on mobile
  vibrate([30]);
}

// "Nuôi trọn đời" button - sweet ending
function catForever() {
  playTing();
  playFanfare();
  vibrate([100, 50, 200, 50, 300]);

  const slide5 = document.getElementById('catSlide5');
  const inner = slide5.querySelector('.cat-slide-inner');

  // Replace content with a sweet message
  inner.innerHTML = `
    <div style="font-size: 3.5rem; margin-bottom: 20px;">💕🐱💕</div>
    <div style="font-size: 1.4rem; color: #ffd700; font-weight: 700; margin-bottom: 15px;">
      Hợp đồng đã ký thành công!
    </div>
    <div style="font-size: 1.1rem; color: #fff; line-height: 1.8; margin-bottom: 20px;">
      "Mèo mê Boss" sẽ ở bên Boss<br>
      <span style="color: #ffd700; font-weight: 700;">trọn đời</span> ❤️
    </div>
    <div style="font-size: 0.9rem; color: rgba(255,255,255,0.5); margin-bottom: 25px;">
      Không hoàn trả. Không đổi. Không hủy. 😌
    </div>
    <button class="cat-btn primary" onclick="closeCatStory()" style="width: 100%;">
      Yêu anh nhiều hơn nha 💕
    </button>
  `;
}

function closeCatStory() {
  const overlay = document.getElementById('catStoryOverlay');
  overlay.classList.remove('active');
  stopConfetti();
  stopFireworks();
  stopEnvelopeRain();
}

// ===== Close Popup (legacy) =====
function closePopup() {
  document.getElementById("popupOverlay").classList.remove("active");
  stopConfetti();
  stopFireworks();
  stopEnvelopeRain();
}

// ===== Reset Game =====
function resetGame() {
  closeCatStory();
  closePopup();
  currentAngle = 0;
  drawWheel(0);
  const spinBtn = document.getElementById("spinBtn");
  spinBtn.disabled = false;
  spinBtn.textContent = "🎰 Quay Ngay";
}

// ===== Confetti Effect =====
const confettiCanvas = document.getElementById("confettiCanvas");
const confettiCtx = confettiCanvas.getContext("2d");
let confettiPieces = [];
let confettiAnimId = null;

function resizeConfetti() {
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
}
resizeConfetti();
window.addEventListener("resize", resizeConfetti);

class ConfettiPiece {
  constructor() {
    this.x = Math.random() * confettiCanvas.width;
    this.y =
      Math.random() * confettiCanvas.height - confettiCanvas.height;
    this.w = Math.random() * 12 + 5;
    this.h = Math.random() * 8 + 3;
    this.color = [
      "#FFD700",
      "#FF1744",
      "#FF6D00",
      "#FFE44D",
      "#FFFFFF",
      "#FF4081",
      "#FFC107",
    ][Math.floor(Math.random() * 7)];
    this.vy = Math.random() * 3 + 2;
    this.vx = Math.random() * 2 - 1;
    this.rotation = Math.random() * 360;
    this.rotationSpeed = Math.random() * 10 - 5;
    this.opacity = 1;
  }

  update() {
    this.y += this.vy;
    this.x += this.vx + Math.sin(this.y * 0.01) * 0.5;
    this.rotation += this.rotationSpeed;

    if (this.y > confettiCanvas.height) {
      this.y = -20;
      this.x = Math.random() * confettiCanvas.width;
    }
  }

  draw() {
    confettiCtx.save();
    confettiCtx.translate(this.x, this.y);
    confettiCtx.rotate((this.rotation * Math.PI) / 180);
    confettiCtx.fillStyle = this.color;
    confettiCtx.globalAlpha = this.opacity;
    confettiCtx.fillRect(-this.w / 2, -this.h / 2, this.w, this.h);
    confettiCtx.restore();
  }
}

function startConfetti() {
  confettiPieces = [];
  for (let i = 0; i < 150; i++) {
    confettiPieces.push(new ConfettiPiece());
  }
  animateConfetti();
}

function animateConfetti() {
  confettiCtx.clearRect(
    0,
    0,
    confettiCanvas.width,
    confettiCanvas.height
  );
  confettiPieces.forEach((p) => {
    p.update();
    p.draw();
  });
  confettiAnimId = requestAnimationFrame(animateConfetti);
}

function stopConfetti() {
  if (confettiAnimId) {
    cancelAnimationFrame(confettiAnimId);
    confettiAnimId = null;
  }
  confettiCtx.clearRect(
    0,
    0,
    confettiCanvas.width,
    confettiCanvas.height
  );
  confettiPieces = [];
}

// ===== Firework Effect =====
const fwCanvas = document.getElementById("fireworkCanvas");
const fwCtx = fwCanvas.getContext("2d");
let particles = [];
let fwAnimId = null;

function resizeFirework() {
  fwCanvas.width = window.innerWidth;
  fwCanvas.height = window.innerHeight;
}
resizeFirework();
window.addEventListener("resize", resizeFirework);

class Particle {
  constructor(x, y, color) {
    this.x = x;
    this.y = y;
    this.color = color;
    const angle = Math.random() * 2 * Math.PI;
    const speed = Math.random() * 5 + 2;
    this.vx = Math.cos(angle) * speed;
    this.vy = Math.sin(angle) * speed;
    this.life = 1;
    this.decay = Math.random() * 0.02 + 0.01;
    this.size = Math.random() * 3 + 1;
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.vy += 0.05; // gravity
    this.life -= this.decay;
  }

  draw() {
    fwCtx.beginPath();
    fwCtx.arc(this.x, this.y, this.size, 0, 2 * Math.PI);
    fwCtx.fillStyle = this.color;
    fwCtx.globalAlpha = this.life;
    fwCtx.fill();
    fwCtx.globalAlpha = 1;
  }
}

function createFirework() {
  const x = Math.random() * fwCanvas.width;
  const y = Math.random() * fwCanvas.height * 0.5;
  const colors = [
    "#FFD700",
    "#FF1744",
    "#FF6D00",
    "#FFE44D",
    "#FF4081",
    "#FFC107",
    "#FFFFFF",
  ];
  const color = colors[Math.floor(Math.random() * colors.length)];

  for (let i = 0; i < 40; i++) {
    particles.push(new Particle(x, y, color));
  }
}

let fwInterval = null;

function startFireworks() {
  particles = [];
  createFirework();
  fwInterval = setInterval(createFirework, 800);
  animateFireworks();
}

function animateFireworks() {
  fwCtx.clearRect(0, 0, fwCanvas.width, fwCanvas.height);

  particles = particles.filter((p) => p.life > 0);
  particles.forEach((p) => {
    p.update();
    p.draw();
  });

  fwAnimId = requestAnimationFrame(animateFireworks);
}

function stopFireworks() {
  if (fwAnimId) {
    cancelAnimationFrame(fwAnimId);
    fwAnimId = null;
  }
  if (fwInterval) {
    clearInterval(fwInterval);
    fwInterval = null;
  }
  fwCtx.clearRect(0, 0, fwCanvas.width, fwCanvas.height);
  particles = [];
}

// ===== Envelope Rain =====
function startEnvelopeRain() {
  const container = document.getElementById("envelopeRain");
  container.classList.add("active");
  container.innerHTML = "";

  const emojis = ["🧧", "💰", "🪙", "🎆", "✨"];

  for (let i = 0; i < 30; i++) {
    const env = document.createElement("div");
    env.className = "envelope-item";
    env.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    env.style.left = Math.random() * 100 + "%";
    env.style.fontSize = Math.random() * 1.5 + 1 + "rem";
    env.style.animationDuration = Math.random() * 3 + 3 + "s";
    env.style.animationDelay = Math.random() * 3 + "s";
    container.appendChild(env);
  }
}

function stopEnvelopeRain() {
  const container = document.getElementById("envelopeRain");
  container.classList.remove("active");
  container.innerHTML = "";
}

// ===== Background Music (Web Audio API) =====
let bgMusicPlaying = false;
let bgMusicSource = null;
let bgGainNode = null;
let musicInitialized = false;

// Pentatonic festive Tet melody
function createBgMusic() {
  try {
    const ctx = ensureAudioCtx();

    // Create a looping festive melody
    const bpm = 120;
    const beatDur = 60 / bpm;
    // Pentatonic scale notes (C D E G A) in different octaves for a festive feel
    const melody = [
      // Phrase 1 - joyful ascending
      { note: 523, dur: 0.5 }, // C5
      { note: 587, dur: 0.25 }, // D5
      { note: 659, dur: 0.5 }, // E5
      { note: 784, dur: 0.25 }, // G5
      { note: 880, dur: 0.75 }, // A5
      { note: 784, dur: 0.25 }, // G5
      { note: 659, dur: 0.5 }, // E5
      { note: 784, dur: 0.5 }, // G5
      // Phrase 2 - descending answer
      { note: 880, dur: 0.5 }, // A5
      { note: 784, dur: 0.25 }, // G5
      { note: 659, dur: 0.5 }, // E5
      { note: 587, dur: 0.25 }, // D5
      { note: 523, dur: 0.75 }, // C5
      { note: 587, dur: 0.25 }, // D5
      { note: 659, dur: 0.5 }, // E5
      { note: 523, dur: 0.5 }, // C5
      // Phrase 3 - high energy
      { note: 784, dur: 0.25 }, // G5
      { note: 880, dur: 0.25 }, // A5
      { note: 1047, dur: 0.5 }, // C6
      { note: 880, dur: 0.5 }, // A5
      { note: 784, dur: 0.25 }, // G5
      { note: 659, dur: 0.5 }, // E5
      { note: 784, dur: 0.75 }, // G5
      { note: 659, dur: 0.5 }, // E5
      // Phrase 4 - resolution
      { note: 587, dur: 0.5 }, // D5
      { note: 523, dur: 0.25 }, // C5
      { note: 587, dur: 0.25 }, // D5
      { note: 659, dur: 0.5 }, // E5
      { note: 523, dur: 1.0 }, // C5 (long hold)
      { note: 0, dur: 0.5 }, // rest
    ];

    // Calculate total duration
    let totalBeats = 0;
    melody.forEach((n) => (totalBeats += n.dur));
    const totalDuration = totalBeats * beatDur;

    // Create gain for volume control
    bgGainNode = ctx.createGain();
    bgGainNode.gain.setValueAtTime(0.08, ctx.currentTime);
    bgGainNode.connect(ctx.destination);

    function playMelodyLoop() {
      if (!bgMusicPlaying) return;

      let time = ctx.currentTime + 0.1;

      melody.forEach((n) => {
        if (n.note > 0) {
          // Main melody voice
          const osc = ctx.createOscillator();
          const noteGain = ctx.createGain();
          osc.connect(noteGain);
          noteGain.connect(bgGainNode);
          osc.type = "triangle";
          osc.frequency.setValueAtTime(n.note, time);
          const noteDur = n.dur * beatDur;
          noteGain.gain.setValueAtTime(0, time);
          noteGain.gain.linearRampToValueAtTime(0.6, time + 0.03);
          noteGain.gain.setValueAtTime(0.6, time + noteDur * 0.7);
          noteGain.gain.linearRampToValueAtTime(0, time + noteDur * 0.95);
          osc.start(time);
          osc.stop(time + noteDur);

          // Harmony - octave below, softer
          const osc2 = ctx.createOscillator();
          const noteGain2 = ctx.createGain();
          osc2.connect(noteGain2);
          noteGain2.connect(bgGainNode);
          osc2.type = "sine";
          osc2.frequency.setValueAtTime(n.note / 2, time);
          noteGain2.gain.setValueAtTime(0, time);
          noteGain2.gain.linearRampToValueAtTime(0.2, time + 0.03);
          noteGain2.gain.linearRampToValueAtTime(0, time + noteDur * 0.9);
          osc2.start(time);
          osc2.stop(time + noteDur);
        }
        time += n.dur * beatDur;
      });

      // Schedule the next loop
      setTimeout(() => {
        if (bgMusicPlaying) playMelodyLoop();
      }, totalDuration * 1000);
    }

    bgMusicPlaying = true;
    musicInitialized = true;
    playMelodyLoop();
    updateMusicBtn();
  } catch (e) {
    console.log("Music error:", e);
  }
}

function toggleMusic() {
  if (!musicInitialized) {
    createBgMusic();
    return;
  }

  bgMusicPlaying = !bgMusicPlaying;

  if (bgMusicPlaying) {
    if (bgGainNode)
      bgGainNode.gain.setValueAtTime(0.08, ensureAudioCtx().currentTime);
    createBgMusic();
  } else {
    if (bgGainNode)
      bgGainNode.gain.setValueAtTime(0, ensureAudioCtx().currentTime);
  }

  updateMusicBtn();
}

function updateMusicBtn() {
  const btn = document.getElementById("musicToggle");
  if (bgMusicPlaying) {
    btn.textContent = "🔊";
    btn.classList.remove("muted");
  } else {
    btn.textContent = "🔇";
    btn.classList.add("muted");
  }
}

// Auto-start music on first user interaction (disabled - romantic scene controls music flow)
// Music starts after Scene 4 transition instead
