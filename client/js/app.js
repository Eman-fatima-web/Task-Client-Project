/* ==========================================================================
   MAIN INTERACTIVE APPLICATION ENGINE - ADNAN JAFFARI
   Preloader, Starscape, Floating Hearts, Web Audio Music, Envelope Modals,
   Scroll Reveal, Navigation
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initPreloader();
  initStarscape();
  initFloatingHearts();
  initCustomCursor();
  initNavigation();
  initScrollReveal();
  initAudioPlayer();
  initEnvelopeModals();
  initLightbox();
  initWishForm();
  initCandleBlow();
});

/* 0b. Birthday Candle Blow-out — simple reveal, no fireworks/confetti */
function initCandleBlow() {
  const blowBtn = document.getElementById('blow-candles-btn');
  const wishMessage = document.getElementById('wish-reveal-box');
  if (!blowBtn) return;

  blowBtn.addEventListener('click', () => {
    blowBtn.textContent = "✨ Wishes Blown into the Stars ✨";
    blowBtn.style.background = "#FF4D6D";
    blowBtn.style.color = "#fff";

    if (wishMessage) {
      wishMessage.style.display = 'block';
      wishMessage.scrollIntoView({ behavior: 'smooth' });
    }
  });
}

/* 0. Cinematic Preloader — shows once per browser session, resolves in ~1s then reveals hero */
function initPreloader() {
  const pre = document.getElementById('preloader');
  const hero = document.getElementById('hero');

  // Already seen this session (e.g. navigating back, reloading same tab) — skip straight to reveal
  let alreadySeen = false;
  try { alreadySeen = sessionStorage.getItem('aj_preloader_seen') === '1'; } catch (e) { /* storage unavailable, fall back to showing it */ }

  if (alreadySeen) {
    if (pre) pre.remove();
    if (hero) hero.classList.add('hero-reveal-in');
    document.body.classList.remove('pre-reveal');
    return;
  }

  const start = Date.now();
  const MIN_TIME = 1000; // ms — finishes in about one second

  function finish() {
    const elapsed = Date.now() - start;
    const wait = Math.max(0, MIN_TIME - elapsed);
    setTimeout(() => {
      if (pre) pre.classList.add('preloader-hide');
      if (hero) hero.classList.add('hero-reveal-in');
      document.body.classList.remove('pre-reveal');
      try { sessionStorage.setItem('aj_preloader_seen', '1'); } catch (e) { /* ignore */ }
      setTimeout(() => { if (pre) pre.remove(); }, 700);
    }, wait);
  }

  if (document.readyState === 'complete') {
    finish();
  } else {
    window.addEventListener('load', finish);
    // Safety net in case load event never fires cleanly
    setTimeout(finish, 1800);
  }
}

/* 1. Galaxy & Starscape Particle Canvas */
function initStarscape() {
  const canvas = document.getElementById('starscape-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let width = canvas.width = window.innerWidth;
  let height = canvas.height = window.innerHeight;

  const stars = [];
  const starCount = Math.floor((width * height) / 3000);

  for (let i = 0; i < starCount; i++) {
    stars.push({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 1.5 + 0.5,
      alpha: Math.random(),
      speed: Math.random() * 0.02 + 0.005,
      color: Math.random() > 0.75 ? '#FF4D6D' : (Math.random() > 0.5 ? '#E0A96D' : '#FFF')
    });
  }

  const shootingStars = [];

  function createShootingStar() {
    shootingStars.push({
      x: Math.random() * width,
      y: Math.random() * (height / 2),
      length: Math.random() * 80 + 40,
      speed: Math.random() * 10 + 6,
      alpha: 1,
      angle: Math.PI / 4
    });
  }

  setInterval(() => {
    if (Math.random() < 0.4) createShootingStar();
  }, 4000);

  function draw() {
    ctx.clearRect(0, 0, width, height);

    for (let s of stars) {
      s.alpha += s.speed;
      if (s.alpha > 1 || s.alpha < 0) s.speed = -s.speed;

      ctx.beginPath();
      ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
      ctx.fillStyle = s.color;
      ctx.globalAlpha = Math.abs(s.alpha);
      ctx.fill();
    }

    for (let i = shootingStars.length - 1; i >= 0; i--) {
      const ss = shootingStars[i];
      const endX = ss.x + Math.cos(ss.angle) * ss.length;
      const endY = ss.y + Math.sin(ss.angle) * ss.length;

      const grad = ctx.createLinearGradient(ss.x, ss.y, endX, endY);
      grad.addColorStop(0, 'rgba(255, 255, 255, ' + ss.alpha + ')');
      grad.addColorStop(1, 'rgba(255, 77, 109, 0)');

      ctx.beginPath();
      ctx.moveTo(ss.x, ss.y);
      ctx.lineTo(endX, endY);
      ctx.strokeStyle = grad;
      ctx.lineWidth = 2;
      ctx.stroke();

      ss.x += Math.cos(ss.angle) * ss.speed;
      ss.y += Math.sin(ss.angle) * ss.speed;
      ss.alpha -= 0.02;

      if (ss.alpha <= 0) shootingStars.splice(i, 1);
    }

    requestAnimationFrame(draw);
  }

  draw();

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });
}

/* 1b. Ambient Floating Hearts & Embers (DOM based, lightweight) */
function initFloatingHearts() {
  const container = document.body;
  const glyphs = ['❤', '❥', '✧', '❣'];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion) return;

  function spawnHeart() {
    const el = document.createElement('div');
    el.className = 'floating-heart';
    el.textContent = glyphs[Math.floor(Math.random() * glyphs.length)];
    const size = Math.random() * 14 + 10;
    el.style.left = Math.random() * 100 + 'vw';
    el.style.fontSize = size + 'px';
    el.style.color = Math.random() > 0.5 ? 'rgba(255, 77, 109, 0.75)' : 'rgba(224, 169, 109, 0.6)';
    el.style.setProperty('--drift', (Math.random() * 120 - 60) + 'px');
    const duration = Math.random() * 8 + 9;
    el.style.animationDuration = duration + 's';
    container.appendChild(el);
    setTimeout(() => el.remove(), duration * 1000 + 200);
  }

  setInterval(spawnHeart, 1400);
  for (let i = 0; i < 4; i++) setTimeout(spawnHeart, i * 400);
}

/* 2. Custom Glow Cursor (Desktop) */
function initCustomCursor() {
  const cursor = document.getElementById('custom-cursor');
  const follower = document.getElementById('custom-cursor-follower');
  if (!cursor || !follower) return;

  window.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';

    setTimeout(() => {
      follower.style.left = e.clientX + 'px';
      follower.style.top = e.clientY + 'px';
    }, 50);
  });
}

/* 3. Navigation & Scroll Progress Bar */
function initNavigation() {
  const navbar = document.getElementById('navbar');
  const progressBar = document.getElementById('scroll-progress');
  const navToggle = document.getElementById('mobile-nav-toggle');
  const navLinks = document.getElementById('nav-links');
  const sections = document.querySelectorAll('section');
  const navItems = document.querySelectorAll('.nav-links a');

  window.addEventListener('scroll', () => {
    const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
    const currentScroll = window.scrollY;
    if (progressBar && totalScroll > 0) {
      progressBar.style.width = (currentScroll / totalScroll) * 100 + '%';
    }

    if (currentScroll > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 140;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });
    navItems.forEach(a => {
      a.classList.remove('active');
      if (current && a.getAttribute('href') === '#' + current) {
        a.classList.add('active');
      }
    });
  });

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });

    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
      });
    });
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const letterModal = document.getElementById('letter-modal');
      const lightboxModal = document.getElementById('lightbox-modal');
      if (letterModal) letterModal.style.display = 'none';
      if (lightboxModal) lightboxModal.style.display = 'none';
    }
  });
}

/* 3b. Scroll Reveal — fades/slides sections and cards in as they enter view */
function initScrollReveal() {
  const targets = document.querySelectorAll(
    'section:not(.hero-section) .section-header, ' +
    '.glass-card, .counter-box, .polaroid-card, .envelope-card, ' +
    '.story-map-card, .cake-container, .wish-card, .countdown-box, ' +
    '.grid-2 > *, .grid-3 > *, .grid-4 > *'
  );

  if (!('IntersectionObserver' in window) || targets.length === 0) {
    targets.forEach(t => t.classList.add('is-visible'));
    return;
  }

  targets.forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = (i % 6) * 0.06 + 's';
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

  targets.forEach(el => observer.observe(el));
}

/* 4. Ambient Web Audio Romantic Piano Synthesizer */
function initAudioPlayer() {
  const playBtn = document.getElementById('music-play-btn');
  const infoText = document.getElementById('music-status');
  if (!playBtn) return;

  let audioCtx = null;
  let isPlaying = false;
  let intervalId = null;

  const notes = [185.00, 220.00, 277.18, 329.63, 369.99, 440.00, 554.37, 659.25];

  function playTone(freq, duration = 2.5) {
    if (!audioCtx) return;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

    gain.gain.setValueAtTime(0.001, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.15, audioCtx.currentTime + 0.3);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  }

  function startMelody() {
    intervalId = setInterval(() => {
      const note = notes[Math.floor(Math.random() * notes.length)];
      playTone(note, 3);
    }, 1200);
  }

  playBtn.addEventListener('click', () => {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }

    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    if (!isPlaying) {
      isPlaying = true;
      playBtn.innerHTML = '❚❚';
      if (infoText) infoText.textContent = 'Playing: Endless Symphony ❤️';
      startMelody();
    } else {
      isPlaying = false;
      playBtn.innerHTML = '▶';
      if (infoText) infoText.textContent = 'Click to Play Melody';
      clearInterval(intervalId);
    }
  });
}

/* 5. Love Letter Envelope Modal Handler */
function initEnvelopeModals() {
  const modal = document.getElementById('letter-modal');
  const titleEl = document.getElementById('modal-letter-title');
  const bodyEl = document.getElementById('modal-letter-body');
  const closeBtn = document.getElementById('close-modal-btn');

  const letterData = {
    1: {
      title: "Letter I: To The Monochrome Nomad",
      text: "Dear Adnan,\n\nWhen I look at you, I see a man who carries a quiet world inside his soul. You don't need to shout to be heard; your calm presence fills every room with peace. In a world full of noise, meeting you felt like walking into a silent, sunlit sanctuary. Thank you for being my constant anchor."
    },
    2: {
      title: "Letter II: From Pakistan to Spain",
      text: "Adnan,\n\nThousands of kilometers may lie between our lands, but distance is just a test of how far love and appreciation can travel. Every morning when the sun rises over Spain and sets in Pakistan, I am reminded that under the exact same sky, you exist—and that makes the world infinitely more beautiful."
    },
    3: {
      title: "Letter III: The Art of Knowing You",
      text: "My Dearest Adnan,\n\nOn 15 February 2025, you stepped into my life as my first male friend, and on 17 February 2025, you became my first crush. You are the architect of calm, the master of deep black coffee, and the soul who appreciates the low bass frequencies of life. Happy Birthday, my special friend ❤️."
    },
    4: {
      title: "Letter IV: The Quiet Promise",
      text: "Adnan,\n\nSome people arrive loudly. You arrived quietly, and somehow that made the impact deeper. This letter is a small promise: that no matter the miles or the years, you will always have a corner of my life reserved just for you."
    }
  };

  document.querySelectorAll('.envelope-card').forEach(card => {
    card.addEventListener('click', () => {
      const id = card.getAttribute('data-letter-id');
      if (letterData[id] && modal) {
        titleEl.textContent = letterData[id].title;
        bodyEl.innerHTML = letterData[id].text.replace(/\n/g, '<br>');
        modal.style.display = 'flex';
        modal.classList.add('modal-opening');
        setTimeout(() => modal.classList.remove('modal-opening'), 600);
      }
    });
  });

  if (closeBtn && modal) {
    closeBtn.addEventListener('click', () => {
      modal.style.display = 'none';
    });
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.style.display = 'none';
    });
  }
}

/* 6. Gallery Lightbox Modal */
function initLightbox() {
  const modal = document.getElementById('lightbox-modal');
  const imgEl = document.getElementById('lightbox-img');
  if (!modal || !imgEl) return;

  document.querySelectorAll('.lightbox-trigger').forEach(img => {
    img.addEventListener('click', () => {
      imgEl.src = img.src;
      modal.style.display = 'flex';
    });
  });

  modal.addEventListener('click', () => {
    modal.style.display = 'none';
  });
}

/* 7. Wish Form Submission & Wishes Wall Engine */
function initWishForm() {
  const form = document.getElementById('wish-submission-form');
  const responseBox = document.getElementById('wish-form-response');
  const wallGrid = document.getElementById('wishes-wall-grid');

  const defaultWishes = [
    {
      id: 1,
      sender: "Your Special Someone ❤️",
      message: "Happy Birthday Adnan! You brought light, calm, and beauty into my world. Thank you for existing.",
      date: "11 August"
    },
    {
      id: 2,
      sender: "Forever Grateful",
      message: "From Pakistan to Spain, across every kilometer, my heart is always right next to yours.",
      date: "15 February 2025"
    }
  ];

  function renderWishCard(wish, prepend = false) {
    if (!wallGrid) return;
    const card = document.createElement('div');
    card.className = 'wish-card';
    card.innerHTML = `
      <div class="wish-sender">
        <span>${escapeHtml(wish.sender)}</span>
        <span class="wish-date">${escapeHtml(wish.date)}</span>
      </div>
      <div class="wish-message">"${escapeHtml(wish.message)}"</div>
    `;

    if (prepend && wallGrid.firstChild) {
      wallGrid.insertBefore(card, wallGrid.firstChild);
    } else {
      wallGrid.appendChild(card);
    }
  }

  function escapeHtml(str) {
    if (!str) return '';
    return str.replace(/[&<>"']/g, function(m) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }[m];
    });
  }

  async function loadWishes() {
    if (!wallGrid) return;
    wallGrid.innerHTML = '';
    try {
      const res = await fetch('/api/wishes');
      if (!res.ok) throw new Error('API offline');
      const data = await res.json();
      if (data.success && Array.isArray(data.wishes) && data.wishes.length > 0) {
        data.wishes.forEach(w => renderWishCard(w));
      } else {
        defaultWishes.forEach(w => renderWishCard(w));
      }
    } catch (err) {
      defaultWishes.forEach(w => renderWishCard(w));
    }
  }

  loadWishes();

  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const sender = document.getElementById('wish-sender').value.trim();
    const message = document.getElementById('wish-message').value.trim();

    if (!message) return;

    const newWishObj = {
      sender: sender || "Anonymous Lover",
      message: message,
      date: new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })
    };

    try {
      const res = await fetch('/api/wishes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sender, message })
      });
      const data = await res.json();
      if (data.success) {
        renderWishCard(data.wish || newWishObj, true);
        responseBox.innerHTML = '<span style="color:#FF4D6D; font-weight:600;">✨ Your wish has been posted to the stars!</span>';
        form.reset();
      } else {
        throw new Error(data.error || 'Failed');
      }
    } catch (err) {
      renderWishCard(newWishObj, true);
      responseBox.innerHTML = '<span style="color:#FF4D6D; font-weight:600;">✨ Wish saved in your heart & floating on the wall!</span>';
      form.reset();
    }
  });
}
