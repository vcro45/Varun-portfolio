// Terminal Theme v2 — Matrix Background + GSAP 3D Scroll Animations + Boot Sequence + Sound
import { experience, projects, techStack, quickFacts, heroStats, contactLinks, githubUsername } from './data/content.js?v=20261220';

const qs = (selector) => document.querySelector(selector);
const qsa = (selector, root) => Array.from((root || document).querySelectorAll(selector));
const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ===================== AMBIENT SOUND SYSTEM =====================
const SoundSystem = {
  enabled: false,
  audioContext: null,
  isPlaying: false,
  nodes: [],
  masterGain: null,
  stopTimer: null,
  
  init() {
    if (this.audioContext) return; // Already initialized
    
    this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
    this.masterGain = this.audioContext.createGain();
    this.masterGain.connect(this.audioContext.destination);
    this.masterGain.gain.value = 0;
    
    // Check saved preference
    const saved = localStorage.getItem('soundEnabled');
    if (saved !== null) {
      this.enabled = saved === 'true';
    }
    
    const btn = qs('#sound-toggle');
    if (btn) {
      btn.classList.toggle('muted', !this.enabled);
      btn.addEventListener('click', () => this.toggle());
    }
    
    // Start the ambient sound
    if (this.enabled) {
      this.startAmbient();
    }
  },
  
  // Call from a real user gesture: resumes a suspended context so audio
  // actually plays (contexts created pre-gesture start suspended).
  unlock() {
    if (!this.audioContext) return;
    if (this.audioContext.state === 'suspended') {
      this.audioContext.resume();
    }
  },
  
  toggle() {
    this.enabled = !this.enabled;
    localStorage.setItem('soundEnabled', this.enabled);
    const btn = qs('#sound-toggle');
    if (btn) btn.classList.toggle('muted', !this.enabled);
    
    if (this.enabled) {
      this.unlock();
      this.startAmbient();
    } else {
      this.stopAmbient();
    }
  },
  
  startAmbient() {
    if (!this.audioContext) return;

    // A fade-out may still be in flight from a recent stop; its nodes are
    // alive, so cancel the pending teardown and ramp the volume back up.
    if (this.stopTimer) {
      clearTimeout(this.stopTimer);
      this.stopTimer = null;
      this.unlock();
      this.masterGain.gain.cancelScheduledValues(this.audioContext.currentTime);
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, this.audioContext.currentTime);
      this.masterGain.gain.linearRampToValueAtTime(1, this.audioContext.currentTime + 2);
      return;
    }

    if (this.isPlaying) return;
    this.isPlaying = true;

    // Resume context if suspended
    if (this.audioContext.state === 'suspended') {
      this.audioContext.resume();
    }
    
    // Fade in master volume
    this.masterGain.gain.cancelScheduledValues(this.audioContext.currentTime);
    this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, this.audioContext.currentTime);
    this.masterGain.gain.linearRampToValueAtTime(1, this.audioContext.currentTime + 2);
    
    // ========== LAYER 1: Deep Sub Bass Drone ==========
    const subBass = this.audioContext.createOscillator();
    const subBassGain = this.audioContext.createGain();
    const subBassFilter = this.audioContext.createBiquadFilter();
    
    subBass.type = 'sine';
    subBass.frequency.value = 40;
    subBassFilter.type = 'lowpass';
    subBassFilter.frequency.value = 80;
    subBassGain.gain.value = 0.15;
    
    subBass.connect(subBassFilter);
    subBassFilter.connect(subBassGain);
    subBassGain.connect(this.masterGain);
    subBass.start();
    this.nodes.push(subBass);
    
    // Slowly modulate the sub bass
    const subLFO = this.audioContext.createOscillator();
    const subLFOGain = this.audioContext.createGain();
    subLFO.type = 'sine';
    subLFO.frequency.value = 0.05;
    subLFOGain.gain.value = 5;
    subLFO.connect(subLFOGain);
    subLFOGain.connect(subBass.frequency);
    subLFO.start();
    this.nodes.push(subLFO);
    
    // ========== LAYER 2: Mysterious Pad (Dark Chord) ==========
    const padFreqs = [65.41, 98.00, 130.81, 196.00]; // C2, G2, C3, G3 - open fifths
    padFreqs.forEach((freq, i) => {
      const osc = this.audioContext.createOscillator();
      const gain = this.audioContext.createGain();
      const filter = this.audioContext.createBiquadFilter();
      
      osc.type = 'sawtooth';
      osc.frequency.value = freq;
      
      filter.type = 'lowpass';
      filter.frequency.value = 400 + i * 100;
      filter.Q.value = 2;
      
      gain.gain.value = 0.03;
      
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);
      osc.start();
      this.nodes.push(osc);
      
      // Slow detune for movement
      const lfo = this.audioContext.createOscillator();
      const lfoGain = this.audioContext.createGain();
      lfo.type = 'sine';
      lfo.frequency.value = 0.1 + i * 0.02;
      lfoGain.gain.value = freq * 0.003;
      lfo.connect(lfoGain);
      lfoGain.connect(osc.frequency);
      lfo.start();
      this.nodes.push(lfo);
    });
    
    // ========== LAYER 3: High Ethereal Shimmer ==========
    const shimmerFreqs = [523.25, 783.99, 1046.50]; // C5, G5, C6
    shimmerFreqs.forEach((freq, i) => {
      const osc = this.audioContext.createOscillator();
      const gain = this.audioContext.createGain();
      const filter = this.audioContext.createBiquadFilter();
      
      osc.type = 'sine';
      osc.frequency.value = freq;
      
      filter.type = 'highpass';
      filter.frequency.value = 400;
      
      gain.gain.value = 0.008;
      
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);
      osc.start();
      this.nodes.push(osc);
      
      // Tremolo effect
      const tremolo = this.audioContext.createOscillator();
      const tremoloGain = this.audioContext.createGain();
      tremolo.type = 'sine';
      tremolo.frequency.value = 0.3 + i * 0.1;
      tremoloGain.gain.value = 0.004;
      tremolo.connect(tremoloGain);
      tremoloGain.connect(gain.gain);
      tremolo.start();
      this.nodes.push(tremolo);
    });
    
    // ========== LAYER 4: Noise Texture (Wind/Static) ==========
    const noiseBuffer = this.audioContext.createBuffer(1, this.audioContext.sampleRate * 2, this.audioContext.sampleRate);
    const noiseData = noiseBuffer.getChannelData(0);
    for (let i = 0; i < noiseData.length; i++) {
      noiseData[i] = Math.random() * 2 - 1;
    }
    
    const noise = this.audioContext.createBufferSource();
    const noiseGain = this.audioContext.createGain();
    const noiseFilter = this.audioContext.createBiquadFilter();
    const noiseFilter2 = this.audioContext.createBiquadFilter();
    
    noise.buffer = noiseBuffer;
    noise.loop = true;
    
    noiseFilter.type = 'bandpass';
    noiseFilter.frequency.value = 800;
    noiseFilter.Q.value = 0.5;
    
    noiseFilter2.type = 'lowpass';
    noiseFilter2.frequency.value = 2000;
    
    noiseGain.gain.value = 0.02;
    
    noise.connect(noiseFilter);
    noiseFilter.connect(noiseFilter2);
    noiseFilter2.connect(noiseGain);
    noiseGain.connect(this.masterGain);
    noise.start();
    this.nodes.push(noise);
    
    // Modulate the noise filter for movement
    const noiseLFO = this.audioContext.createOscillator();
    const noiseLFOGain = this.audioContext.createGain();
    noiseLFO.type = 'sine';
    noiseLFO.frequency.value = 0.08;
    noiseLFOGain.gain.value = 600;
    noiseLFO.connect(noiseLFOGain);
    noiseLFOGain.connect(noiseFilter.frequency);
    noiseLFO.start();
    this.nodes.push(noiseLFO);
    
    // ========== LAYER 5: Pulsing Low Tone ==========
    const pulse = this.audioContext.createOscillator();
    const pulseGain = this.audioContext.createGain();
    const pulseFilter = this.audioContext.createBiquadFilter();
    
    pulse.type = 'triangle';
    pulse.frequency.value = 55; // A1
    
    pulseFilter.type = 'lowpass';
    pulseFilter.frequency.value = 200;
    
    pulseGain.gain.value = 0.06;
    
    pulse.connect(pulseFilter);
    pulseFilter.connect(pulseGain);
    pulseGain.connect(this.masterGain);
    pulse.start();
    this.nodes.push(pulse);
    
    // Pulse the gain for heartbeat effect
    const pulseLFO = this.audioContext.createOscillator();
    const pulseLFOGain = this.audioContext.createGain();
    pulseLFO.type = 'sine';
    pulseLFO.frequency.value = 0.5; // Slow pulse
    pulseLFOGain.gain.value = 0.03;
    pulseLFO.connect(pulseLFOGain);
    pulseLFOGain.connect(pulseGain.gain);
    pulseLFO.start();
    this.nodes.push(pulseLFO);
  },
  
  stopAmbient() {
    if (!this.isPlaying || !this.audioContext) return;
    
    // Fade out
    this.masterGain.gain.cancelScheduledValues(this.audioContext.currentTime);
    this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, this.audioContext.currentTime);
    this.masterGain.gain.linearRampToValueAtTime(0, this.audioContext.currentTime + 1);
    
    // Stop all nodes after fade
    this.stopTimer = setTimeout(() => {
      this.stopTimer = null;
      this.nodes.forEach(node => {
        try { node.stop(); } catch(e) {}
      });
      this.nodes = [];
      this.isPlaying = false;
    }, 1100);
  },
  
  // Click sound - sharp digital blip
  playClick() {
    if (!this.enabled || !this.audioContext) return;
    
    const osc = this.audioContext.createOscillator();
    const gain = this.audioContext.createGain();
    
    osc.type = 'square';
    osc.frequency.setValueAtTime(1200, this.audioContext.currentTime);
    osc.frequency.exponentialRampToValueAtTime(400, this.audioContext.currentTime + 0.08);
    
    gain.gain.setValueAtTime(0.15, this.audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + 0.1);
    
    osc.connect(gain);
    gain.connect(this.audioContext.destination);
    
    osc.start();
    osc.stop(this.audioContext.currentTime + 0.1);
  },
  
  // Hover sound - soft subtle tick
  playHover() {
    if (!this.enabled || !this.audioContext) return;
    
    const osc = this.audioContext.createOscillator();
    const gain = this.audioContext.createGain();
    
    osc.type = 'sine';
    osc.frequency.value = 800;
    
    gain.gain.setValueAtTime(0.06, this.audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + 0.05);
    
    osc.connect(gain);
    gain.connect(this.audioContext.destination);
    
    osc.start();
    osc.stop(this.audioContext.currentTime + 0.05);
  }
};

// ===================== BOOT SEQUENCE =====================
const initBootSequence = () => {
  const bootScreen = qs('#boot-screen');
  const bootLines = qsa('.boot-line');
  const progressFill = qs('.boot-progress-fill');
  const percentText = qs('.boot-percent');
  
  if (!bootScreen) return Promise.resolve();
  
  // Reduced motion: show final state briefly, no staged sequence
  if (REDUCED_MOTION) {
    return new Promise((resolve) => {
      bootLines.forEach((line) => line.classList.add('visible'));
      progressFill.style.width = '100%';
      percentText.textContent = '100%';
      setTimeout(() => {
        bootScreen.classList.add('hidden');
        document.body.classList.remove('loading');
        resolve();
      }, 400);
    });
  }
  
  return new Promise((resolve) => {
    let progress = 0;
    const totalDuration = 3000;
    const startTime = Date.now();
    
    // Show boot lines sequentially
    bootLines.forEach((line, i) => {
      const delay = parseInt(line.dataset.delay) || i * 250;
      setTimeout(() => {
        line.classList.add('visible');
      }, delay);
    });
    
    // Animate progress bar
    const updateProgress = () => {
      const elapsed = Date.now() - startTime;
      progress = Math.min((elapsed / totalDuration) * 100, 100);
      
      progressFill.style.width = `${progress}%`;
      percentText.textContent = `${Math.floor(progress)}%`;
      
      if (progress < 100) {
        requestAnimationFrame(updateProgress);
      } else {
        // Boot complete
        setTimeout(() => {
          bootScreen.classList.add('hidden');
          document.body.classList.remove('loading');
          resolve();
        }, 500);
      }
    };
    
    updateProgress();
    
    // Skip on any key press or click
    const skip = () => {
      progress = 100;
      progressFill.style.width = '100%';
      percentText.textContent = '100%';
      bootLines.forEach(line => line.classList.add('visible'));
      
      setTimeout(() => {
        bootScreen.classList.add('hidden');
        document.body.classList.remove('loading');
        resolve();
      }, 300);
      
      document.removeEventListener('keydown', skip);
      document.removeEventListener('click', skip);
    };
    
    document.addEventListener('keydown', skip, { once: true });
    document.addEventListener('click', skip, { once: true });
  });
};

// ===================== SECTION TRACKING =====================
// One deterministic source of truth for "which section am I in", shared by the
// nav highlight and the scroll pill. Replaces narrow IntersectionObserver bands,
// which could be skipped entirely on fast scroll (experience never lighting up).
const SECTION_IDS = ['top', 'work', 'projects', 'stack', 'about', 'contact'];
const sectionListeners = [];
let activeSectionId = null;

const onSectionChange = (fn) => {
  sectionListeners.push(fn);
  if (activeSectionId) fn(activeSectionId);
};

const initSectionTracking = () => {
  const compute = () => {
    const line = window.innerHeight * 0.4; // reference line 40% down the viewport
    let active = null;
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top <= line) active = id; // last one past the line
    });
    // A short final section may never cross the line — pin it at the page bottom
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    if (atBottom) {
      const present = SECTION_IDS.filter((id) => document.getElementById(id));
      if (present.length) active = present[present.length - 1];
    }
    return active || SECTION_IDS[0];
  };
  
  let ticking = false;
  const update = () => {
    ticking = false;
    const next = compute();
    if (next === activeSectionId) return;
    activeSectionId = next;
    sectionListeners.forEach((fn) => fn(next));
  };
  
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(update);
      ticking = true;
    }
  }, { passive: true });
  window.addEventListener('resize', update);
  update();
};

// ===================== SCROLL PROGRESS BAR =====================
const initScrollProgress = () => {
  const progressFill = qs('.scroll-bar-fill');
  const percentText = qs('.scroll-percent');
  const filenameEl = qs('.scroll-filename');
  
  if (!progressFill) return;
  
  let ticking = false;
  
  // Map section IDs to filenames
  const sectionFilenames = {
    'top': 'portfolio.exe',
    'work': 'experience.log',
    'projects': 'projects.bin',
    'stack': 'stack.json',
    'about': 'about.md',
    'contact': 'contact.sh'
  };
  
  onSectionChange((id) => {
    if (filenameEl && sectionFilenames[id]) filenameEl.textContent = sectionFilenames[id];
  });
  
  const updateProgress = () => {
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = Math.round((window.scrollY / scrollHeight) * 100) || 0;
    
    progressFill.style.width = `${scrollPercent}%`;
    percentText.textContent = `${scrollPercent}%`;

    ticking = false;
  };
  
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(updateProgress);
      ticking = true;
    }
  });
  
  updateProgress();
};

// ===================== DECRYPT ANIMATION =====================
const initDecryptEffect = () => {
  if (REDUCED_MOTION) return;
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%^&*';
  
  const scrambleText = (element, originalText, duration = 500) => {
    const length = originalText.length;
    const interval = duration / 10;
    let iteration = 0;
    
    const scramble = setInterval(() => {
      element.textContent = originalText
        .split('')
        .map((char, i) => {
          if (i < iteration) return originalText[i];
          if (char === ' ') return ' ';
          return chars[Math.floor(Math.random() * chars.length)];
        })
        .join('');
      
      iteration += length / 10;
      
      if (iteration >= length) {
        element.textContent = originalText;
        clearInterval(scramble);
      }
    }, interval);
  };
  
  // Decrypt project titles on first hover
  qsa('.ps-title').forEach((titleEl) => {
    const original = titleEl.textContent;
    let hasPlayed = false;
    titleEl.addEventListener('mouseenter', () => {
      if (hasPlayed) return;
      hasPlayed = true;
      scrambleText(titleEl, original, 350);
    });
  });
};

// ===================== MATRIX RAIN BACKGROUND =====================
const initMatrixRain = () => {
  const canvas = qs('#matrix-bg');
  if (!canvas || REDUCED_MOTION) return;
  
  const ctx = canvas.getContext('2d');
  const fontSize = 14;
  let columns = 0;
  let drops = [];
  
  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    canvas.style.width = window.innerWidth + 'px';
    canvas.style.height = window.innerHeight + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    // Keep existing drops; seed new columns when the viewport widens
    const next = Math.floor(window.innerWidth / fontSize);
    for (let i = columns; i < next; i++) {
      drops[i] = Math.floor(Math.random() * (window.innerHeight / fontSize));
    }
    drops.length = next;
    columns = next;
  };
  resize();
  window.addEventListener('resize', resize);
  
  const chars = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ<>{}[]|/\\+=_-*&^%$#@!';
  const charArray = chars.split('');
  
  let running = true;
  window.__matrixControl = {
    set(on) {
      running = on;
      canvas.style.opacity = on ? '' : '0';
    },
    get() { return running; }
  };
  
  const draw = () => {
    ctx.fillStyle = 'rgba(5, 5, 5, 0.05)';
    ctx.fillRect(0, 0, window.innerWidth, window.innerHeight);
    
    ctx.font = `${fontSize}px JetBrains Mono, monospace`;
    
    for (let i = 0; i < drops.length; i++) {
      const char = charArray[Math.floor(Math.random() * charArray.length)];
      const opacity = Math.random() * 0.5 + 0.1;
      ctx.fillStyle = `rgba(0, 255, 65, ${opacity})`;
      ctx.fillText(char, i * fontSize, drops[i] * fontSize);
      
      if (drops[i] * fontSize > window.innerHeight && Math.random() > 0.975) {
        drops[i] = 0;
      }
      drops[i]++;
    }
  };
  
  // rAF-driven at ~20fps: auto-pauses in background tabs, unlike setInterval
  let last = 0;
  const frame = (t) => {
    requestAnimationFrame(frame);
    if (!running || t - last < 50) return;
    last = t;
    draw();
  };
  requestAnimationFrame(frame);
};

// ===================== RENDER FUNCTIONS =====================
const renderHeroStats = () => {
  const container = qs('#hero-stats');
  if (!container) return;
  heroStats.forEach((stat) => {
    const div = document.createElement('div');
    div.className = 'stat';
    div.innerHTML = `<strong>${stat.value}</strong><p>${stat.label}</p>`;
    container.appendChild(div);
  });
};

// ===================== TAGLINE TYPEWRITER =====================
const initTaglineAnimation = () => {
  const taglineText = qs('.tagline-text');
  const taglineAccent = qs('.tagline-accent');
  
  if (!taglineText || !taglineAccent) return;
  
  if (REDUCED_MOTION) {
    taglineText.style.opacity = '1';
    taglineAccent.style.opacity = '1';
    return;
  }
  
  const text1 = taglineText.textContent;
  const text2 = taglineAccent.textContent;
  
  taglineText.textContent = '';
  taglineAccent.textContent = '';
  taglineText.style.opacity = '1';
  taglineAccent.style.opacity = '1';
  
  // Add blinking cursor
  const cursor = document.createElement('span');
  cursor.className = 'tagline-cursor';
  cursor.textContent = '|';
  taglineText.appendChild(cursor);
  
  let i = 0;
  let j = 0;
  const speed = 35;
  
  const typeText1 = () => {
    if (i < text1.length) {
      taglineText.insertBefore(document.createTextNode(text1.charAt(i)), cursor);
      i++;
      setTimeout(typeText1, speed);
    } else {
      // Move cursor to accent
      taglineAccent.appendChild(cursor);
      setTimeout(typeText2, 200);
    }
  };
  
  const typeText2 = () => {
    if (j < text2.length) {
      taglineAccent.insertBefore(document.createTextNode(text2.charAt(j)), cursor);
      j++;
      setTimeout(typeText2, speed);
    } else {
      // Fade out cursor after typing completes
      setTimeout(() => {
        cursor.classList.add('fade-out');
        setTimeout(() => cursor.remove(), 500);
      }, 1000);
    }
  };
  
  // Start typing after boot sequence
  setTimeout(typeText1, 800);
};

// Deterministic short hash (git-style) from a string
const hashOf = (s) => {
  let h = 2166136261;
  for (const c of s) { h ^= c.charCodeAt(0); h = (h * 16777619) >>> 0; }
  return h.toString(16).padStart(8, '0').slice(0, 7);
};

const renderExperience = () => {
  const log = qs('#experience-timeline');
  if (!log) return;
  experience.forEach((item, i) => {
    const entry = document.createElement('article');
    entry.className = 'commit';
    const slug = item.org.split(/[\s(]/)[0].toLowerCase();
    const ref = i === 0 ? '(HEAD → main)' : `(tag: ${slug})`;
    const open = i === 0;
    entry.innerHTML = `
      <div class="commit-rail" aria-hidden="true"><span class="commit-node"></span></div>
      <div class="commit-main">
        <p class="commit-meta"><span class="commit-hash">${hashOf(item.role + item.org)}</span> <span class="commit-ref">${ref}</span> <span class="timeframe">${item.timeframe}</span></p>
        <h3 class="commit-subject">${item.role}</h3>
        <p class="org">${item.org}</p>
        <button class="commit-toggle" aria-expanded="${open}"><span class="ct-icon">${open ? '−' : '+'}</span><span class="ct-label">${open ? 'hide' : 'show'} commit body</span></button>
        <div class="commit-body${open ? ' open' : ''}"><div class="commit-body-wrap"><div class="commit-body-inner">
          <div class="body-text">${item.summary}</div>
          <div class="tags">${item.stack.map((tech) => `<span class="tag">${tech}</span>`).join('')}</div>
        </div></div></div>
      </div>`;
    const btn = entry.querySelector('.commit-toggle');
    const body = entry.querySelector('.commit-body');
    btn.addEventListener('click', () => {
      const nowOpen = !body.classList.contains('open');
      body.classList.toggle('open', nowOpen);
      btn.setAttribute('aria-expanded', String(nowOpen));
      btn.querySelector('.ct-icon').textContent = nowOpen ? '−' : '+';
      btn.querySelector('.ct-label').textContent = `${nowOpen ? 'hide' : 'show'} commit body`;
      SoundSystem.playClick();
    });
    log.appendChild(entry);
  });
};

const renderProjects = () => {
  const list = qs('#projects-grid');
  if (!list) return;
  projects.forEach((proj, i) => {
    const parts = proj.blurb.split('<br>');
    const category = parts[0] || 'Project';
    const description = parts[1] || proj.blurb;
    const binName = proj.name.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '');
    const meters = (proj.metrics || []).map((m) => `
      <div class="meter"><span class="meter-label">${m.label}</span><span class="meter-track"><span class="meter-fill" style="--w:${Math.min(m.pct, 100)}%"></span></span><span class="meter-val">${m.value}</span></div>`).join('');
    const item = document.createElement('article');
    item.className = 'project-showcase';
    item.innerHTML = `
      <div class="ps-info">
        <div class="ps-head"><span class="ps-num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span><span class="ps-eyebrow">${category}</span></div>
        <h3 class="ps-title">${proj.name}</h3>
        <p class="ps-desc">${description}</p>
        ${meters ? `<div class="ps-meters">${meters}</div>` : ''}
        <p class="ps-syn">${proj.highlight}</p>
        <div class="ps-actions">
          <button class="ps-man-btn" aria-haspopup="dialog">$ man ${binName}</button>
          ${(proj.links || []).map((l) => `<a class="ps-link" href="${l.href}" target="_blank" rel="noopener noreferrer">${l.label} ↗</a>`).join('')}
        </div>
      </div>
      <div class="ps-demo">
        <div class="terminal-window">
          <div class="term-titlebar">
            <span class="term-dots" aria-hidden="true"><i></i><i></i><i></i></span>
            <span class="term-title">${binName} — demo</span>
            <span class="status-dot" aria-hidden="true"></span>
          </div>
          <div class="ps-term-body" aria-hidden="true"></div>
        </div>
      </div>`;
    list.appendChild(item);
    const manBtn = item.querySelector('.ps-man-btn');
    manBtn.addEventListener('click', () => {
      SoundSystem.playClick();
      ManOverlay.open(proj, manBtn);
    });
    initShowcaseDemo(item, proj.session || [
      { t: 'cmd', text: `./${binName} --run` },
      { t: 'ok', text: '● running' },
    ]);
  });
};

// ===================== PROJECT MAN-PAGE OVERLAY =====================
const manBin = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '');

const techMonogram = (tech) => {
  const clean = tech.replace(/[^A-Za-z0-9+]/g, ' ').trim().split(/\s+/);
  return (clean.length > 1 ? clean[0][0] + clean[1][0] : tech.slice(0, 2)).toUpperCase();
};

const techChip = (tech) => {
  const slug = ICON_SLUGS[tech];
  const mark = slug
    ? `<img class="chip-logo" src="https://cdn.simpleicons.org/${slug}/00ff41" alt="" loading="lazy" width="16" height="16" onerror="this.hidden=true;this.nextElementSibling.hidden=false" /><span class="chip-mono" hidden>${techMonogram(tech)}</span>`
    : `<span class="chip-mono">${techMonogram(tech)}</span>`;
  return `<span class="chip chip-static">${mark}<span class="chip-name">${tech}</span></span>`;
};

const ManOverlay = {
  el: null,
  lastTrigger: null,
  current: null,

  init() {
    this.el = qs('#man-overlay');
    if (!this.el) return;
    this.el.querySelector('.man-close').addEventListener('click', () => this.close());
    this.el.addEventListener('mousedown', (e) => {
      if (e.target === this.el) this.close();
    });
    document.addEventListener('keydown', (e) => {
      if (this.el.hidden) return;
      const typing = /^(input|textarea)$/i.test(e.target.tagName);
      if (e.key === 'Escape' || (e.key.toLowerCase() === 'q' && !typing)) { this.close(); return; }
      if (typing) return;
      // less-style navigation
      const body = qs('#man-body');
      if (e.key === 'j') body.scrollBy({ top: 56, behavior: REDUCED_MOTION ? 'auto' : 'smooth' });
      if (e.key === 'k') body.scrollBy({ top: -56, behavior: REDUCED_MOTION ? 'auto' : 'smooth' });
      if (e.key === 'g') body.scrollTo({ top: 0, behavior: REDUCED_MOTION ? 'auto' : 'smooth' });
      if (e.key === 'G') body.scrollTo({ top: body.scrollHeight, behavior: REDUCED_MOTION ? 'auto' : 'smooth' });
    });
    // Back/forward closes or reopens the overlay to match the hash
    window.addEventListener('popstate', () => {
      const m = (location.hash || '').match(/^#man-([a-z0-9_]+)$/);
      if (!m && !this.el.hidden) { this.close(true); return; }
      if (m) {
        const proj = projects.find((p) => manBin(p.name) === m[1]);
        if (proj && (this.el.hidden || this.current !== proj)) this.open(proj, null, true);
      }
    });
  },

  // Open the overlay for a deep link like /#man-iplauction on page load
  openFromHash() {
    const m = (location.hash || '').match(/^#man-([a-z0-9_]+)$/);
    if (!m) return;
    const proj = projects.find((p) => manBin(p.name) === m[1]);
    if (proj) this.open(proj, null, true);
  },

  open(proj, trigger, fromHistory) {
    if (!this.el) return;
    this.lastTrigger = trigger || this.lastTrigger;
    this.current = proj;
    const binName = manBin(proj.name);
    const parts = proj.blurb.split('<br>');
    const docs = proj.docs || {};
    const manRef = `${binName.toUpperCase()}(1)`;
    const synopsis = (proj.session || []).find((l) => l.t === 'cmd');
    const meters = (proj.metrics || []).map((m) => `
      <div class="meter"><span class="meter-label">${m.label}</span><span class="meter-track"><span class="meter-fill" style="--w:${Math.min(m.pct, 100)}%"></span></span><span class="meter-val">${m.value}</span></div>`).join('');
    const chips = proj.highlight.split('·').map((t) => techChip(t.trim())).join('');
    const links = (proj.links || []).map((l) =>
      `<a class="man-link" href="${l.href}" target="_blank" rel="noopener noreferrer">${l.label} ↗</a>`).join('');
    const seeAlso = projects.filter((p) => p !== proj).map((p) =>
      `<button class="man-see" data-man="${manBin(p.name)}">${manBin(p.name)}(1)</button>`).join('<span class="man-sep">, </span>');

    qs('#man-title').textContent = `man ${binName}`;
    qs('#man-body').innerHTML = `
      <div class="man-header man-sec" aria-hidden="true"><span>${manRef}</span><span>User Commands</span><span>${manRef}</span></div>
      <div class="man-sec"><p class="man-h">NAME</p>
      <p class="man-name">${proj.name}<span class="man-name-cat"> — ${parts[0] || 'project'}</span></p></div>
      ${synopsis ? `<div class="man-sec"><p class="man-h">SYNOPSIS</p><pre class="man-code">$ ${synopsis.text}</pre></div>` : ''}
      <div class="man-sec"><p class="man-h">DESCRIPTION</p>
      <p class="man-p">${parts[1] || proj.blurb}</p></div>
      ${meters ? `<div class="man-sec"><p class="man-h">METRICS</p><div class="man-meters">${meters}</div></div>` : ''}
      ${docs.why ? `<div class="man-sec"><p class="man-h">WHY IT EXISTS</p><p class="man-p">${docs.why}</p></div>` : ''}
      ${docs.thought ? `<div class="man-sec"><p class="man-h">DESIGN NOTES</p><p class="man-p">${docs.thought}</p></div>` : ''}
      ${docs.how ? `<div class="man-sec"><p class="man-h">HOW IT WORKS</p><p class="man-p">${docs.how}</p></div>` : ''}
      <div class="man-sec"><p class="man-h">STACK</p><div class="man-chips">${chips}</div></div>
      ${links ? `<div class="man-sec"><p class="man-h">LINKS</p><div class="man-links">${links}</div></div>` : ''}
      <div class="man-sec"><p class="man-h">SEE ALSO</p><p class="man-p man-seealso">${seeAlso}</p></div>
      <div class="man-footer man-sec"><span>varun@portfolio</span><span>esc/q close · j/k scroll · g/G top/end</span></div>`;

    // Staggered section reveal (skipped under reduced motion)
    if (!REDUCED_MOTION) {
      qsa('.man-sec', this.el).forEach((sec, i) => sec.style.setProperty('--d', `${i * 55}ms`));
    }

    // SEE ALSO cross-navigation
    qsa('.man-see', this.el).forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = projects.find((p) => manBin(p.name) === btn.dataset.man);
        if (target) { SoundSystem.playClick(); this.open(target); }
      });
    });

    // less-style status line: percent read
    const body = qs('#man-body');
    const status = this.el.querySelector('.man-status');
    const updateStatus = () => {
      const max = body.scrollHeight - body.clientHeight;
      const pct = max <= 0 ? 100 : Math.min(100, Math.round((body.scrollTop / max) * 100));
      if (status) status.innerHTML = `<span>manual page ${binName}(1)</span><span>${pct === 100 ? 'END' : pct + '%'}</span>`;
    };
    body.onscroll = updateStatus;
    body.scrollTop = 0;

    if (!fromHistory && location.hash !== `#man-${binName}`) {
      history.pushState(null, '', `#man-${binName}`);
    }

    this.el.hidden = false;
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => { this.el.classList.add('visible'); updateStatus(); });
    this.el.querySelector('.man-close').focus();
  },

  close(fromHistory) {
    if (!this.el || this.el.hidden) return;
    this.el.classList.remove('visible');
    document.body.style.overflow = '';
    this.current = null;
    setTimeout(() => { this.el.hidden = true; }, 250);
    if (!fromHistory && /^#man-/.test(location.hash)) {
      history.pushState(null, '', location.pathname);
    }
    if (this.lastTrigger) this.lastTrigger.focus();
  }
};

// Looping typed demo session inside a showcase's mini terminal
const initShowcaseDemo = (item, lines) => {
  const body = item.querySelector('.ps-term-body');
  if (!body) return;
  
  if (REDUCED_MOTION) {
    item.classList.add('in-view');
    body.innerHTML = lines.map((ln) => `<p class="tl ${ln.t}">${ln.t === 'cmd' ? '$ ' : ''}${ln.text.replace(/</g, '&lt;')}</p>`).join('');
    return;
  }
  
  const cursor = document.createElement('span');
  cursor.className = 'ps-cursor';
  let i = 0;
  let visible = false;
  let started = false;
  let timer = null;
  
  const addLine = (cls) => {
    const p = document.createElement('p');
    p.className = 'tl ' + cls;
    body.insertBefore(p, cursor.parentNode === body ? cursor : null);
    body.appendChild(cursor);
    body.scrollTop = body.scrollHeight;
    return p;
  };
  
  const step = () => {
    if (!visible) return; // resumes from observer
    if (i >= lines.length) {
      timer = setTimeout(() => {
        body.querySelectorAll('.tl').forEach((el) => el.remove());
        i = 0;
        step();
      }, 3600);
      return;
    }
    const ln = lines[i++];
    if (ln.t === 'cmd') {
      const p = addLine('cmd');
      const full = '$ ' + ln.text;
      let c = 0;
      const type = () => {
        if (!visible) { p.textContent = full; timer = setTimeout(step, 350); return; }
        p.textContent = full.slice(0, ++c);
        body.scrollTop = body.scrollHeight;
        if (c < full.length) {
          timer = setTimeout(type, 16);
        } else {
          timer = setTimeout(step, 380);
        }
      };
      type();
    } else {
      const p = addLine(ln.t);
      p.textContent = ln.text;
      body.scrollTop = body.scrollHeight;
      timer = setTimeout(step, ln.d || 430);
    }
  };
  
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      visible = entry.isIntersecting;
      if (visible) {
        item.classList.add('in-view');
        if (!started) {
          started = true;
          body.appendChild(cursor);
          step();
        } else {
          clearTimeout(timer);
          step();
        }
      } else {
        clearTimeout(timer);
      }
    });
  }, { threshold: 0.25 });
  io.observe(item);
};

// Simple Icons slugs for monochrome brand marks. Anything not listed here
// (SQL, AWS, OpenAI, WebSockets, RBAC… — no mark, or pulled from Simple Icons
// for trademark reasons) renders as a mono monogram tile instead.
const ICON_SLUGS = {
  'Python': 'python', 'C': 'c', 'C++': 'cplusplus', 'Java': 'openjdk',
  'TypeScript': 'typescript', 'JavaScript': 'javascript', 'Swift': 'swift',
  'Bash': 'gnubash', 'React': 'react', 'Next.js': 'nextdotjs', 'Tailwind CSS': 'tailwindcss',
  'GSAP': 'greensock', 'Framer Motion': 'framer', 'FastAPI': 'fastapi', 'Node.js': 'nodedotjs',
  'Redis': 'redis', 'PostgreSQL': 'postgresql', 'MongoDB': 'mongodb', 'Socket.IO': 'socketdotio',
  'HuggingFace': 'huggingface', 'PyTorch': 'pytorch', 'Scikit-learn': 'scikitlearn',
  'LangChain': 'langchain', 'LangGraph': 'langgraph', 'Claude API': 'claude',
  'Kotlin': 'kotlin', 'SwiftUI': 'swift', 'React Native': 'react',
  'Docker': 'docker', 'GitHub Actions': 'githubactions', 'Linux': 'linux',
  'Vercel': 'vercel', 'Neon': 'neon', 'Drizzle ORM': 'drizzle', 'Turborepo': 'turborepo',
  'NumPy': 'numpy', 'SciPy': 'scipy', 'Pandas': 'pandas',
  'Vanilla JS': 'javascript', 'CSS': 'css',
  'JWT / OAuth 2.0': 'jsonwebtokens', 'OWASP Security': 'owasp',
  'Claude Code': 'claude', 'Claude Design': 'claude', 'Cursor': 'cursor',
  'Figma': 'figma', 'Git': 'git',
  // No mark on Simple Icons (removed or never existed) — monogram by design:
  // OpenAI API, NextAuth, SQL, SSE, WebSockets, NLP, CI/CD, RBAC
};

// Bento spans over a 6-column grid, in techStack key order.
const STACK_SPANS = [3, 3, 2, 2, 2, 3, 3];

const renderStack = () => {
  const grid = qs('#stack-columns');
  const trace = qs('#stack-trace');
  if (!grid) return;

  const norm = (s) => s.toLowerCase().replace(/[\s.\-/]/g, '');
  // Names that appear differently in project/role stacks than in techStack keys
  const aliases = {
    'JWT / OAuth 2.0': ['JWT', 'OAuth'],
    'OpenAI API': ['OpenAI Realtime API', 'Realtime API'],
    'OWASP Security': ['OWASP'],
    'Tailwind CSS': ['Tailwind'],
    'OpenAI Realtime API': ['Realtime API'],
    'WebSockets': ['WebSocket', 'SSE'],
    'RAG Pipelines': ['RAG'],
    'GitHub Actions': ['CI/CD'],
  };

  // Where has each technology actually shipped? Cross-reference projects + roles.
  const sources = [
    ...projects.map((p) => ({ label: p.name, kind: 'project', items: p.highlight.split('\u00b7').map((s) => s.trim()) })),
    ...experience.map((x) => ({ label: x.org.split(/\s*\(/)[0], kind: 'role', items: x.stack })),
  ];
  const refsFor = (tech) => {
    const keys = [tech, ...(aliases[tech] || [])].map(norm);
    return sources.filter((s) => s.items.some((it) => keys.includes(norm(it))));
  };

  const monogram = (tech) => {
    const clean = tech.replace(/[^A-Za-z0-9+]/g, ' ').trim().split(/\s+/);
    return (clean.length > 1 ? clean[0][0] + clean[1][0] : tech.slice(0, 2)).toUpperCase();
  };

  const groups = Object.entries(techStack);
  const refMap = {};
  groups.forEach(([, skills]) => skills.forEach((s) => { refMap[s] = refsFor(s); }));

  grid.innerHTML = groups.map(([group, skills], gi) => {
    const chips = skills.map((tech) => {
      const slug = ICON_SLUGS[tech];
      const mark = slug
        ? `<img class="chip-logo" src="https://cdn.simpleicons.org/${slug}/00ff41" alt="" loading="lazy" width="16" height="16" /><span class="chip-mono" hidden>${monogram(tech)}</span>`
        : `<span class="chip-mono">${monogram(tech)}</span>`;
      const shipped = refMap[tech].length > 0;
      return `<button class="chip${shipped ? ' chip-shipped' : ''}" data-tech="${tech.replace(/"/g, '&quot;')}">${mark}<span class="chip-name">${tech}</span></button>`;
    }).join('');
    return `
      <article class="bento-tile" style="--span:${STACK_SPANS[gi] || 3}">
        <header class="bt-head">
          <span class="bt-num" aria-hidden="true">${String(gi + 1).padStart(2, '0')}</span>
          <h3 class="bt-name">${group}</h3>
          <span class="bt-count">${skills.length}</span>
        </header>
        <div class="bt-chips">${chips}</div>
      </article>`;
  }).join('');

  // Brand marks that 404 (or a dead network) fall back to the monogram.
  // Capture the chip BEFORE removing the img — remove() nulls parentElement.
  qsa('.chip-logo', grid).forEach((img) => {
    img.addEventListener('error', () => {
      const chip = img.closest('.chip');
      img.remove();
      const mono = chip && chip.querySelector('.chip-mono');
      if (mono) mono.hidden = false;
    });
  });

  const hint = '<span class="tr-hint">// hover a technology to trace where it shipped</span>';
  if (trace) trace.innerHTML = hint;

  let pinned = null;
  const showTrace = (tech) => {
    if (!trace) return;
    const refs = refMap[tech] || [];
    trace.innerHTML = refs.length
      ? `<span class="tr-tech">${tech}</span><span class="tr-sep">used in</span>` +
        refs.map((r) => `<span class="tr-ref">${r.label}<em>${r.kind}</em></span>`).join('')
      : `<span class="tr-tech">${tech}</span><span class="tr-hint">// toolbox \u2014 no references in the work above</span>`;
  };

  qsa('.chip', grid).forEach((chip) => {
    const tech = chip.dataset.tech;
    chip.addEventListener('mouseenter', () => { if (!pinned) showTrace(tech); });
    chip.addEventListener('focus', () => showTrace(tech));
    chip.addEventListener('click', () => {
      const same = pinned === chip;
      qsa('.chip.pinned', grid).forEach((c) => c.classList.remove('pinned'));
      pinned = same ? null : chip;
      if (pinned) {
        chip.classList.add('pinned');
        showTrace(tech);
      } else if (trace) {
        trace.innerHTML = hint;
      }
      SoundSystem.playClick();
    });
  });
  grid.addEventListener('mouseleave', () => {
    if (!pinned && trace) trace.innerHTML = hint;
  });
};

// status.log entries: "Label: message" becomes a levelled log line
const LOG_LEVELS = {
  currently: 'INFO',
  focus: 'FOCUS',
  'currently learning': 'LEARN',
  learning: 'LEARN',
  availability: 'OPEN',
};

const renderQuickFacts = () => {
  const list = qs('#quick-facts');
  if (!list) return;
  quickFacts.forEach((fact) => {
    const li = document.createElement('li');
    const split = fact.indexOf(':');
    const label = split > -1 ? fact.slice(0, split).trim() : '';
    const level = LOG_LEVELS[label.toLowerCase()] || 'INFO';
    const msg = (split > -1 ? fact.slice(split + 1) : fact).trim().replace(/\.$/, '');
    li.innerHTML = `<span class="log-level lvl-${level.toLowerCase()}">${level}</span><span class="log-msg">${msg}</span>`;
    list.appendChild(li);
  });
};

const renderContactLinks = () => {
  const container = qs('#contact-links');
  if (!container) return;
  contactLinks.forEach((link) => {
    const a = document.createElement('a');
    a.href = link.href;
    a.textContent = link.label.toLowerCase();
    a.target = link.newTab || link.href.startsWith('http') ? '_blank' : '_self';
    if (a.target === '_blank') a.rel = 'noreferrer noopener';
    container.appendChild(a);
  });
};

// ===================== GSAP SCROLL ANIMATIONS =====================
const initGSAPAnimations = () => {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return; // CDN failed — content stays visible
  gsap.registerPlugin(ScrollTrigger);
  
  if (REDUCED_MOTION) return; // content stays visible; no scroll-driven motion
  
  // Refresh ScrollTrigger after boot
  ScrollTrigger.refresh();
  
  gsap.utils.toArray('.section-title').forEach((title) => {
    gsap.from(title, {
      scrollTrigger: {
        trigger: title,
        start: 'top 85%',
        toggleActions: 'play none none reverse'
      },
      opacity: 0,
      x: -50,
      duration: 0.8,
      ease: 'power3.out'
    });
  });
  
  gsap.utils.toArray('.commit').forEach((entry, i) => {
    gsap.from(entry, {
      scrollTrigger: {
        trigger: entry,
        start: 'top 85%',
        toggleActions: 'play none none reverse'
      },
      opacity: 0,
      x: -40,
      duration: 0.7,
      delay: i * 0.12,
      ease: 'power3.out',
      onComplete() { gsap.set(this.targets(), { clearProps: 'transform' }); }
    });
  });
  
  gsap.utils.toArray('.project-showcase').forEach((row) => {
    gsap.from(row, {
      scrollTrigger: {
        trigger: row,
        start: 'top 85%',
        toggleActions: 'play none none reverse'
      },
      opacity: 0,
      y: 50,
      duration: 0.8,
      ease: 'power3.out',
      onComplete() { gsap.set(this.targets(), { clearProps: 'transform' }); }
    });
  });
  
  gsap.utils.toArray('.bento-tile').forEach((el, i) => {
    gsap.from(el, {
      scrollTrigger: {
        trigger: '.stack-bento',
        start: 'top 85%',
        toggleActions: 'play none none reverse'
      },
      opacity: 0,
      y: 40,
      duration: 0.7,
      delay: i * 0.07,
      ease: 'power3.out',
      onComplete() { gsap.set(this.targets(), { clearProps: 'transform' }); }
    });
  });
  
  gsap.utils.toArray('.panel').forEach((panel, i) => {
    gsap.from(panel, {
      scrollTrigger: {
        trigger: panel,
        start: 'top 85%',
        toggleActions: 'play none none reverse'
      },
      opacity: 0,
      y: 60,
      rotateX: 8,
      transformPerspective: 1000,
      duration: 0.8,
      delay: i * 0.15,
      ease: 'power3.out',
      onComplete() { gsap.set(this.targets(), { clearProps: 'transform' }); }
    });
  });
  
  const contactCard = qs('.contact-card');
  if (contactCard) {
    gsap.from(contactCard, {
      scrollTrigger: {
        trigger: contactCard,
        start: 'top 85%',
        toggleActions: 'play none none reverse'
      },
      opacity: 0,
      y: 80,
      scale: 0.95,
      duration: 1,
      ease: 'power4.out'
    });
  }
  
  gsap.utils.toArray('.orb').forEach((orb, i) => {
    gsap.to(orb, {
      scrollTrigger: {
        trigger: 'body',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1
      },
      y: (i + 1) * -150,
      ease: 'none'
    });
  });
};

// ===================== 3D TILT EFFECT =====================
// Writes CSS vars + a .tilting class; never touches style.transform, so GSAP
// entrance tweens and CSS :hover transforms are left intact.
const init3DTilt = () => {
  if (REDUCED_MOTION) return;
  const cards = qsa('.panel');
  
  cards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      card.style.setProperty('--tilt-x', `${(y - centerY) / 20}deg`);
      card.style.setProperty('--tilt-y', `${(centerX - x) / 20}deg`);
      card.classList.add('tilting');
    });
    
    card.addEventListener('mouseleave', () => {
      card.classList.remove('tilting');
      card.style.setProperty('--tilt-x', '0deg');
      card.style.setProperty('--tilt-y', '0deg');
    });
  });
};

// ===================== CUSTOM CURSOR =====================
const initCursor = () => {
  const isFinePointer = window.matchMedia('(pointer: fine)').matches;
  if (!isFinePointer) return;

  const cursor = document.createElement('div');
  cursor.id = 'cursor';
  document.body.appendChild(cursor);
  document.body.classList.add('cursor-hidden');

  let mouseX = 0, mouseY = 0;
  let cursorX = 0, cursorY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.opacity = '1';
  });

  document.addEventListener('mouseleave', () => {
    cursor.style.opacity = '0';
  });

  const animate = () => {
    cursorX += (mouseX - cursorX) * 0.12;
    cursorY += (mouseY - cursorY) * 0.12;
    cursor.style.left = cursorX + 'px';
    cursor.style.top = cursorY + 'px';
    requestAnimationFrame(animate);
  };
  animate();

  // Hover effect with sounds
  const addHoverListeners = () => {
    qsa('a, button').forEach((el) => {
      el.addEventListener('mouseenter', () => {
        cursor.classList.add('cursor-hover');
        SoundSystem.playHover();
      });
      el.addEventListener('mouseleave', () => cursor.classList.remove('cursor-hover'));
    });
  };
  
  setTimeout(addHoverListeners, 100);
};

// ===================== ACTIVE NAV =====================
const initActiveNav = () => {
  const navLinks = qsa('.nav-links a');
  onSectionChange((id) => {
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
    });
  });
};

// ===================== SMOOTH SCROLL =====================
const initSmoothScroll = () => {
  qsa('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const target = qs(link.getAttribute('href'));
      if (target) {
        e.preventDefault();
        SoundSystem.playClick();
        const offsetTop = target.offsetTop - 100;
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        });
      }
    });
  });
};

// ===================== MAGNETIC BUTTONS =====================
const initMagneticButtons = () => {
  qsa('.button').forEach((btn) => {
    if (!REDUCED_MOTION) {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        btn.style.setProperty('--mag-x', `${x * 0.2}px`);
        btn.style.setProperty('--mag-y', `${y * 0.2}px`);
        btn.classList.add('magnetic');
      });
      
      btn.addEventListener('mouseleave', () => {
        btn.classList.remove('magnetic');
        btn.style.setProperty('--mag-x', '0px');
        btn.style.setProperty('--mag-y', '0px');
      });
    }
    
    btn.addEventListener('click', () => {
      SoundSystem.playClick();
    });
  });
};

// ===================== INIT =====================
document.addEventListener('DOMContentLoaded', async () => {
  // Init sound on first real gesture; unlock() resumes the context created here
  const gestureInit = () => {
    SoundSystem.init();
    SoundSystem.unlock();
  };
  document.addEventListener('click', gestureInit, { once: true });
  document.addEventListener('keydown', gestureInit, { once: true });
  
  // Run boot sequence
  await initBootSequence();
  
  // Render content
  renderHeroStats();
  renderExperience();
  renderProjects();
  renderStack();
  renderQuickFacts();
  renderContactLinks();
  renderNeofetch();
  renderContrib();
  ManOverlay.init();
  ManOverlay.openFromHash();
  
  // Initialize effects
  initMatrixRain();
  initScrollProgress();
  initCursor();
  initActiveNav();
  initSectionTracking();
  initSmoothScroll();
  initMagneticButtons();
  initContactForm();
  initTerminalApp();
  initTaglineAnimation();
  initHeroImage();
  
  // GSAP animations (wait for content to be in DOM)
  setTimeout(() => {
    initGSAPAnimations();
    init3DTilt();
    initDecryptEffect();
  }, 100);
});

// ===================== HERO IMAGE: 3D DEPTH TILT + GLITCH-DECRYPT =====================
const initHeroImage = () => {
  const wrapper = qs('.hero-image-wrapper');
  const glitch = qs('.hero-image-glitch');
  const depth = qs('.hero-image-depth');
  if (!wrapper || !glitch) return;

  const reduced = REDUCED_MOTION;
  let live = false;
  let raf = null;
  let decryptT = null;
  let targetRx = 0, targetRy = 0; // target rotation (deg)
  let rx = 0, ry = 0;             // eased rotation (deg)

  const tick = () => {
    rx += (targetRx - rx) * 0.14;
    ry += (targetRy - ry) * 0.14;
    glitch.style.setProperty('--rx', `${rx.toFixed(2)}deg`);
    glitch.style.setProperty('--ry', `${ry.toFixed(2)}deg`);
    if (depth) {
      // Parallax: the soft echo drifts opposite the tilt for real depth.
      depth.style.transform =
        `translate(${(-ry * 1.4).toFixed(2)}px, ${(rx * 1.4).toFixed(2)}px) scale(1.06)`;
    }
    const settled = Math.abs(targetRx - rx) < 0.02 && Math.abs(targetRy - ry) < 0.02;
    if (!settled || live) {
      raf = requestAnimationFrame(tick);
    } else {
      glitch.style.setProperty('--rx', '0deg');
      glitch.style.setProperty('--ry', '0deg');
      raf = null;
    }
  };
  const run = () => { if (!raf) raf = requestAnimationFrame(tick); };

  wrapper.addEventListener('mousemove', (e) => {
    if (reduced) return;
    const r = wrapper.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    targetRy = -px * 24;
    targetRx = py * 20;
    glitch.style.setProperty('--mx', `${(px + 0.5) * 100}%`);
    glitch.style.setProperty('--my', `${(py + 0.5) * 100}%`);
    run();
  });

  wrapper.addEventListener('mouseenter', () => {
    live = true;
    wrapper.classList.add('live');

    // Tagline-style glitch: micro-shake + magenta/cyan ghosts, then colour.
    glitch.classList.add('glitching');
    setTimeout(() => glitch.classList.remove('glitching'), 320);
    SoundSystem.playClick();

    clearTimeout(decryptT);
    decryptT = setTimeout(() => {
      wrapper.classList.add('decrypting');
    }, 0);

    run();
  });

  wrapper.addEventListener('mouseleave', () => {
    live = false;
    clearTimeout(decryptT);
    wrapper.classList.remove('live');
    wrapper.classList.remove('decrypting');
    glitch.classList.remove('glitching');
    targetRx = 0;
    targetRy = 0;
    run();
  });
};

// ===================== NEOFETCH PANEL =====================
const renderNeofetch = () => {
  const info = qs('#nf-info');
  const ascii = qs('#nf-ascii');
  if (!info) return;
  
  const pkgCount = Object.values(techStack).reduce((n, arr) => n + arr.length, 0);
  const rows = [
    ['os', 'VarunOS 3.0 (terminal edition)'],
    ['host', 'UC Davis · CS Class of 2027'],
    ['kernel', 'real-time systems + applied AI'],
    ['shell', 'zsh + typescript'],
    ['packages', `${pkgCount} (tech_stack.json)`],
    ['uptime', '<span id="nf-uptime">0s</span>'],
    ['resolution', `${window.innerWidth}x${window.innerHeight}`],
    ['status', 'open: new grad roles, 2027'],
  ];
  info.innerHTML =
    `<p class="nf-user">varun<span class="nf-at">@</span>portfolio</p>` +
    `<p class="nf-sep">──────────────────</p>` +
    rows.map(([k, v]) => `<p class="nf-row"><span class="nf-key">${k}:</span>${v}</p>`).join('') +
    `<div class="nf-palette" aria-hidden="true">${Array.from({ length: 8 }, (_, i) => `<span style="opacity:${(0.15 + i * 0.12).toFixed(2)}"></span>`).join('')}</div>`;
  
  const t0 = Date.now();
  const tickUptime = () => {
    const el = qs('#nf-uptime');
    if (!el) return;
    const s = Math.floor((Date.now() - t0) / 1000);
    el.textContent = s < 60 ? `${s}s` : `${Math.floor(s / 60)}m ${s % 60}s`;
  };
  setInterval(tickUptime, 1000);
  tickUptime();
  
  // ASCII-shade the profile photo onto the panel.
  // Tuned for assets/images/vprofile.jpg: wide scene crop (head + hoodie + canyon),
  // pure luminance mapping (bright = dense = glows on dark bg), FS dithering.
  // NOTE: a chroma-weighted variant scored better on a block-density metric but
  // looked worse to the eye — don't reintroduce it.
  if (ascii) {
    const img = new Image();
    img.src = './assets/images/vprofile.jpg';
    img.onload = () => {
      try {
        const cols = 70;
        const sx = img.width * 0.28, sy = img.height * 0.14;
        const sw = img.width * 0.47, sh = img.height * 0.61;
        const rows2 = Math.round(cols * (sh / sw) * 0.5); // 0.5 ≈ mono char cell ratio
        const c = document.createElement('canvas');
        c.width = cols;
        c.height = rows2;
        const cx = c.getContext('2d', { willReadFrequently: true });
        cx.drawImage(img, sx, sy, sw, sh, 0, 0, cols, rows2);
        const d = cx.getImageData(0, 0, cols, rows2).data;
        const lums = [];
        for (let i = 0; i < cols * rows2; i++) {
          const o = i * 4;
          lums.push(0.2126 * d[o] + 0.7152 * d[o + 1] + 0.0722 * d[o + 2]);
        }
        const sorted = [...lums].sort((a, b) => a - b);
        const lo = sorted[Math.floor(sorted.length * 0.03)];
        const hi = sorted[Math.floor(sorted.length * 0.97)];
        const v = new Array(cols * rows2);
        for (let i = 0; i < cols * rows2; i++) {
          const t = (lums[i] - lo) / Math.max(1, hi - lo);
          v[i] = Math.pow(Math.min(1, Math.max(0, t)), 1.15);
        }
        const ramp = ' .,:;i1tfLCG08@';
        const n = ramp.length;
        let out = '';
        for (let y = 0; y < rows2; y++) {
          for (let x = 0; x < cols; x++) {
            const i = y * cols + x;
            const t = Math.min(1, Math.max(0, v[i]));
            const q = Math.min(n - 1, Math.round(t * (n - 1)));
            out += ramp[q];
            const err = t - q / (n - 1);
            if (x + 1 < cols) v[i + 1] += err * 7 / 16;
            if (y + 1 < rows2) {
              if (x > 0) v[i + cols - 1] += err * 3 / 16;
              v[i + cols] += err * 5 / 16;
              if (x + 1 < cols) v[i + cols + 1] += err * 1 / 16;
            }
          }
          out += '\n';
        }
        ascii.textContent = out;
      } catch (e) {
        ascii.remove(); // canvas blocked — info block stands alone
      }
    };
    img.onerror = () => ascii.remove();
  }
};

// ===================== GITHUB CONTRIBUTIONS =====================
const renderContrib = async () => {
  if (!githubUsername) return; // set githubUsername in scripts/data/content.js to enable
  const panel = qs('#contrib-panel');
  const grid = qs('#contrib-grid');
  if (!panel || !grid) return;
  try {
    const res = await fetch(`https://github-contributions-api.jogruber.de/v4/${githubUsername}?y=last`);
    if (!res.ok) throw new Error('bad response');
    const data = await res.json();
    const days = data.contributions || [];
    if (!days.length) return;
    grid.innerHTML = days
      .map((d) => `<span class="cl" data-l="${d.level}" title="${d.date}: ${d.count} contributions"></span>`)
      .join('');
    panel.hidden = false;
  } catch (e) {
    /* API unreachable — panel stays hidden, never shows fake data */
  }
};

// ===================== CONTACT COMMAND FORM =====================
const initContactForm = () => {
  const form = qs('#contact-form');
  if (!form) return;
  const note = qs('#cf-note');
  const fromEl = qs('#cf-from');
  const msgEl = qs('#cf-msg');
  const btn = form.querySelector('button[type="submit"]');
  const defaultNote = note ? note.textContent : '';

  const setNote = (text, isError) => {
    if (!note) return;
    note.textContent = text;
    note.classList.toggle('cmd-error', !!isError);
  };

  // Typing again clears a standing error
  [fromEl, msgEl].forEach((el) => el.addEventListener('input', () => {
    if (note && note.classList.contains('cmd-error')) setNote(defaultNote, false);
  }));

  // Ctrl/⌘+Enter executes from inside the textarea
  msgEl.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') form.requestSubmit();
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const from = fromEl.value.trim();
    const msg = msgEl.value.trim();
    if (!msg) { setNote('// error: --msg is required', true); msgEl.focus(); return; }
    if (!from || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(from)) {
      setNote('// error: --from needs a valid email (so I can reply)', true);
      fromEl.focus();
      return;
    }
    // Honeypot: humans never see this field; bots fill it
    const hp = qs('#cf-hp');
    if (hp && hp.value) { setNote('// sent', false); form.reset(); return; }

    SoundSystem.playClick();
    btn.disabled = true;
    setNote('// sending...', false);
    try {
      const res = await fetch('https://formsubmit.co/ajax/cvarun4545@gmail.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          email: from,
          message: msg,
          _subject: `Portfolio contact — ${from}`,
          _template: 'table',
        }),
      });
      const data = await res.json();
      if (!res.ok || String(data.success) !== 'true') throw new Error(data.message || 'send failed');
      setNote("// sent — I'll get back to you · exit 0", false);
      form.reset();
      setTimeout(() => setNote(defaultNote, false), 8000);
    } catch (err) {
      // Keep their text in the form — nothing typed is ever lost
      setNote('// error: send failed — email me at cvarun4545@gmail.com (your message is still here)', true);
    } finally {
      btn.disabled = false;
    }
  });
};

// ===================== INTERACTIVE TERMINAL =====================
const TerminalApp = {
  overlay: null,
  out: null,
  input: null,
  history: [],
  hIdx: -1,
  booted: false,
  commands: ['help', 'whoami', 'ls', 'cat', 'man', 'open', 'goto', 'neofetch', 'matrix', 'sound', 'sudo', 'clear', 'exit'],
  
  print(text, cls = '') {
    text.split('\n').forEach((line) => {
      const p = document.createElement('p');
      p.className = 'tl' + (cls ? ' ' + cls : '');
      p.textContent = line;
      this.out.appendChild(p);
    });
    this.out.scrollTop = this.out.scrollHeight;
  },
  
  isOpen() {
    return this.overlay && !this.overlay.hidden;
  },
  
  open() {
    this.overlay.hidden = false;
    requestAnimationFrame(() => this.overlay.classList.add('visible'));
    if (!this.booted) {
      this.booted = true;
      this.print('VarunOS 3.0 — guest session', 'ok');
      this.print("type 'help' to see available commands", 'muted');
    }
    this.input.focus();
    SoundSystem.playClick();
  },
  
  close() {
    this.overlay.classList.remove('visible');
    setTimeout(() => { this.overlay.hidden = true; }, 250);
    const launch = qs('#term-launch');
    if (launch) launch.focus();
  },
  
  run(raw) {
    const line = raw.trim();
    this.print(`guest@portfolio:~$ ${line}`, 'cmd');
    if (!line) return;
    this.history.push(line);
    this.hIdx = this.history.length;
    
    const [cmd, ...args] = line.toLowerCase().split(/\s+/);
    const arg = args.join(' ');
    
    switch (cmd) {
      case 'help':
        this.print([
          'help              show this list',
          'whoami            who is varun?',
          'ls [projects]     list sections / project files',
          'cat <file>        about.md · experience.log · tech_stack.json',
          'man <project>     full write-up: why · design · how',
          'open <target>     resume · linkedin · email',
          'goto <section>    work · projects · stack · about · contact',
          'neofetch          system info',
          'matrix on|off     toggle the rain',
          'sound on|off      ambient audio',
          'sudo hire-me      ???',
          'clear · exit',
        ].join('\n'));
        break;
      case 'whoami':
        this.print("varun — CS junior @ UC Davis ('27)");
        this.print('builds AI-powered apps, real-time systems, and secure infra.', 'muted');
        break;
      case 'ls':
        if (arg.startsWith('project')) {
          projects.forEach((p) => {
            const fname = p.name.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '') + '.app';
            this.print(fname, 'ok');
          });
        } else {
          this.print('experience/  projects/  stack/  about.md  contact.sh  resume.pdf');
        }
        break;
      case 'cat':
        if (arg.startsWith('about')) {
          const paras = qsa('#about .panel:not(.neofetch-panel):not(.contrib-panel) .body-text');
          this.print(paras.map((p) => p.textContent.trim().replace(/\s+/g, ' ')).join('\n\n'));
        } else if (arg.startsWith('experience')) {
          experience.forEach((x) => this.print(`${x.timeframe} — ${x.role} @ ${x.org}`));
        } else if (arg.startsWith('tech') || arg.startsWith('stack')) {
          this.print(JSON.stringify(techStack, null, 2), 'muted');
        } else {
          this.print(`cat: ${arg || '<file>'}: no such file`, 'err');
        }
        break;
      case 'man': {
        const target = projects.find((p) => {
          const bn = p.name.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '');
          return bn.startsWith(arg.replace(/\s+/g, '_')) && arg;
        });
        if (target) {
          this.print(`opening man ${arg}...`, 'ok');
          this.close();
          ManOverlay.open(target);
        } else {
          this.print(`man: no entry for '${arg}' — try: ${projects.map((p) => p.name.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '')).join(' · ')}`, 'err');
        }
        break;
      }
      case 'open':
        if (arg.startsWith('resume')) {
          this.print('opening resume.pdf...', 'ok');
          window.open('/resume', '_blank', 'noopener');
        } else if (arg.startsWith('linkedin')) {
          this.print('opening linkedin...', 'ok');
          window.open('https://www.linkedin.com/in/varunc4545', '_blank', 'noopener');
        } else if (arg.startsWith('email') || arg.startsWith('mail')) {
          this.print('composing email...', 'ok');
          window.location.href = 'mailto:cvarun4545@gmail.com';
        } else {
          this.print(`open: unknown target '${arg}' — try resume · linkedin · email`, 'err');
        }
        break;
      case 'goto': {
        const map = { work: 'work', experience: 'work', projects: 'projects', stack: 'stack', about: 'about', contact: 'contact', top: 'top', home: 'top' };
        const id = map[arg];
        if (id) {
          const target = document.getElementById(id);
          if (target) {
            this.print(`→ jumping to #${id}`, 'ok');
            window.scrollTo({ top: target.offsetTop - 100, behavior: REDUCED_MOTION ? 'auto' : 'smooth' });
            this.close();
          }
        } else {
          this.print(`goto: unknown section '${arg}'`, 'err');
        }
        break;
      }
      case 'neofetch': {
        const pkgCount = Object.values(techStack).reduce((n, a) => n + a.length, 0);
        this.print('varun@portfolio', 'ok');
        this.print('───────────────', 'muted');
        this.print(`os:         VarunOS 3.0 (terminal edition)\nhost:       UC Davis · CS Class of 2027\nkernel:     real-time systems + applied AI\nshell:      zsh + typescript\npackages:   ${pkgCount} (tech_stack.json)\nstatus:     open — new grad roles, 2027`);
        break;
      }
      case 'matrix': {
        const ctl = window.__matrixControl;
        if (!ctl) {
          this.print('matrix rain is disabled (reduced motion)', 'muted');
          break;
        }
        const want = arg === 'on' ? true : arg === 'off' ? false : !ctl.get();
        ctl.set(want);
        this.print(`matrix rain: ${want ? 'on' : 'off'}`, 'ok');
        break;
      }
      case 'sound': {
        const want = arg === 'on' ? true : arg === 'off' ? false : !SoundSystem.enabled;
        if (SoundSystem.enabled !== want) SoundSystem.toggle();
        this.print(`sound: ${want ? 'on' : 'off'}`, 'ok');
        break;
      }
      case 'sudo':
        if (arg.replace(/\s+/g, '') === 'hire-me' || arg.replace(/\s+/g, '') === 'hireme') {
          this.print('[sudo] password for guest: ********', 'muted');
          setTimeout(() => this.print('ACCESS GRANTED — initiating recruitment protocol...', 'ok'), 350);
          setTimeout(() => this.print('drafting offer letter... done', 'muted'), 750);
          setTimeout(() => {
            this.print('opening secure channel to varun...', 'ok');
            window.location.href = 'mailto:cvarun4545@gmail.com?subject=' + encodeURIComponent("Let's talk");
          }, 1200);
        } else {
          this.print(`guest is not in the sudoers file. this incident will be reported.`, 'err');
        }
        break;
      case 'clear':
        this.out.innerHTML = '';
        break;
      case 'exit':
        this.close();
        break;
      default:
        this.print(`bash: ${cmd}: command not found — try 'help'`, 'err');
    }
  }
};

const initTerminalApp = () => {
  const overlay = qs('#terminal-overlay');
  const launch = qs('#term-launch');
  if (!overlay || !launch) return;
  
  TerminalApp.overlay = overlay;
  TerminalApp.out = qs('#term-out');
  TerminalApp.input = qs('#term-input');
  
  launch.addEventListener('click', () => {
    TerminalApp.isOpen() ? TerminalApp.close() : TerminalApp.open();
  });
  qs('.term-close').addEventListener('click', () => TerminalApp.close());
  
  qs('#term-form').addEventListener('submit', (e) => {
    e.preventDefault();
    TerminalApp.run(TerminalApp.input.value);
    TerminalApp.input.value = '';
  });
  
  TerminalApp.input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (TerminalApp.hIdx > 0) TerminalApp.input.value = TerminalApp.history[--TerminalApp.hIdx] || '';
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (TerminalApp.hIdx < TerminalApp.history.length) {
        TerminalApp.input.value = TerminalApp.history[++TerminalApp.hIdx] || '';
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const v = TerminalApp.input.value.trim().toLowerCase();
      if (!v) return;
      const match = TerminalApp.commands.find((c) => c.startsWith(v));
      if (match) TerminalApp.input.value = match + ' ';
    }
  });
  
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      TerminalApp.isOpen() ? TerminalApp.close() : TerminalApp.open();
    } else if (e.key === 'Escape' && TerminalApp.isOpen()) {
      TerminalApp.close();
    }
  });
  
  // Keep clicks inside the terminal from stealing focus off the input
  overlay.addEventListener('mousedown', (e) => {
    if (e.target === TerminalApp.out) {
      e.preventDefault();
      TerminalApp.input.focus();
    }
  });
};
