(() => {
  "use strict";

  const STORAGE_KEY = "kirthikha_obsidian_love_v1";

  const DEFAULTS = {
    herName: "Kirthikha",
    senderName: "With All My Love",
    heroQuote:
      "In a world full of fleeting moments, you are my favorite forever — the quiet peace in my chaos, the warmth in every breath, and the sweetest chapter of my life.",
    letterParagraphs: [
      "Sometimes I pause in the middle of an ordinary day just to marvel at how lucky I am that you exist in my lifetime. Before you, love was a word people wrote about in songs; with you, it became the air I breathe without even thinking.",
      "I love the way your smile softens the heaviest days. I love the way your voice feels like home, even when everything else around me feels loud and uncertain. Every little detail about you — your kindness, your laughter, the gentle magic in your eyes — stays etched in my mind like light carved into black obsidian.",
      "If I could choose again across a thousand lifetimes, in every single one I would still look for you first, fall for you harder, and love you with everything I have. Only love, always yours."
    ]
  };

  const REASONS_CARDS = [
    {
      title: "Your Gentle Smile",
      hiddenTeaser: "A quiet spark that changes my entire day...",
      message: "The way your smile arrives effortlessly and makes every worry in my chest melt into calm."
    },
    {
      title: "Your Voice",
      hiddenTeaser: "My favorite sound in every room...",
      message: "Hearing your voice — even for ten seconds — feels like stepping out of rain into warm candlelight."
    },
    {
      title: "Your Kind Heart",
      hiddenTeaser: "How softly you care for the people around you...",
      message: "You carry a rare softness in a hurried world, and watching how deeply you care makes me admire you more every day."
    },
    {
      title: "The Way You Laugh",
      hiddenTeaser: "Pure sunlight caught in a single moment...",
      message: "Your laugh is the one melody I wish I could replay forever; nothing makes me happier than being the reason behind it."
    },
    {
      title: "Your Eyes",
      hiddenTeaser: "Where every unspoken thought shines...",
      message: "One look into your eyes says more than a thousand poems ever could — they feel like home and wonder at once."
    },
    {
      title: "Simply Being You",
      hiddenTeaser: "Every little habit, every quiet grace...",
      message: "You never have to pretend or try too hard with me. Just being yourself is already more than enough for my whole life."
    }
  ];

  const ORACLE_QUOTES = [
    "If love were a constellation, every single star in my night sky would spell your name.",
    "Loving you is the easiest, truest thing my heart has ever known.",
    "Even in silence, sitting next to you feels like my favorite conversation.",
    "You are not just someone I love — you are the warmth behind every good thing in my days.",
    "No matter how busy life gets, my heart always knows its way straight back to you.",
    "Every time I look at you, I find a brand-new reason to fall in love all over again.",
    "Out of billions of souls in this universe, mine recognized yours immediately.",
    "You deserve a love that feels safe, gentle, patient, and endless — and that is what I want to give you every day.",
    "In black obsidian and rose gold, my favorite story will always have your name on every page.",
    "If I had to write one wish for every tomorrow, it would simply be: more time with you."
  ];

  const WHISPERS = [
    "You are my favorite thought every morning.",
    "My heart still skips when your name lights up my screen.",
    "Every good song reminds me of you.",
    "Being loved by you feels like magic I never want to wake up from.",
    "Even my quietest prayers carry your name.",
    "You make ordinary Tuesdays feel like poetry.",
    "Only love, only warmth, only you."
  ];

  const CONSTELLATION_STARS = [
    {
      x: 13.75,
      y: 64.28,
      label: "Your Smile",
      eyebrow: "STAR 01 • YOUR SMILE",
      title: "The Light That Started Everything",
      text: "One smile from you is enough to turn the darkest evening into pure gold. Every time you smile, my whole world settles into peace."
    },
    {
      x: 29.37,
      y: 33.33,
      label: "Your Laugh",
      eyebrow: "STAR 02 • YOUR LAUGH",
      title: "My Favorite Symphony",
      text: "There is no sound softer or brighter than your genuine laughter. Making you laugh will forever be my favorite hobby."
    },
    {
      x: 48.75,
      y: 52.38,
      label: "Your Heart",
      eyebrow: "STAR 03 • YOUR HEART",
      title: "Tenderness & Grace",
      text: "You love deeply, notice the little things, and bring warmth wherever you go. Being close to your heart is the greatest privilege."
    },
    {
      x: 66.25,
      y: 27.38,
      label: "Late Talks",
      eyebrow: "STAR 04 • LATE NIGHTS",
      title: "Hours That Feel Like Seconds",
      text: "Talking with you about everything and nothing makes time disappear. Even midnight feels bright when I am speaking with you."
    },
    {
      x: 84.37,
      y: 48.8,
      label: "Peace",
      eyebrow: "STAR 05 • QUIET PEACE",
      title: "Home In A Person",
      text: "Home stopped being a place on a map the day I realized how calm my soul feels simply knowing you are in my life."
    },
    {
      x: 70.62,
      y: 76.19,
      label: "Forever",
      eyebrow: "STAR 06 • FOREVER",
      title: "Every Tomorrow With You",
      text: "Whatever seasons lie ahead, I want to walk through every single one holding your hand and loving you more than the day before."
    }
  ];

  let state = loadState();
  let loveCount = 1000;
  let oracleIndex = 0;
  let whisperIndex = 0;
  let shyClicks = 0;

  /* =========================================================
     STATE & PERSONALIZATION
     ========================================================= */
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...DEFAULTS };
      const parsed = JSON.parse(raw);
      return {
        herName: typeof parsed.herName === "string" && parsed.herName.trim() ? parsed.herName.trim() : DEFAULTS.herName,
        senderName:
          typeof parsed.senderName === "string" && parsed.senderName.trim()
            ? parsed.senderName.trim()
            : DEFAULTS.senderName,
        heroQuote:
          typeof parsed.heroQuote === "string" && parsed.heroQuote.trim()
            ? parsed.heroQuote.trim()
            : DEFAULTS.heroQuote,
        letterParagraphs:
          Array.isArray(parsed.letterParagraphs) && parsed.letterParagraphs.length
            ? parsed.letterParagraphs
            : [...DEFAULTS.letterParagraphs]
      };
    } catch {
      return { ...DEFAULTS };
    }
  }

  function saveState(next) {
    state = next;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors silently
    }
    applyPersonalization();
  }

  function applyPersonalization() {
    const herName = state.herName || DEFAULTS.herName;
    document.title = `For ${herName} — Endless Love`;

    const heroTitleEl = document.getElementById("display-her-name");
    if (heroTitleEl) heroTitleEl.textContent = herName;

    const navBrandText = document.querySelector(".nav-brand span:last-child");
    if (navBrandText) navBrandText.textContent = herName;

    const veilTitle = document.getElementById("veil-title");
    if (veilTitle) {
      veilTitle.textContent = "Made Only For ";
      const em = document.createElement("em");
      em.textContent = herName;
      veilTitle.appendChild(em);
    }

    const sealMonogram = document.querySelector(".seal-monogram");
    if (sealMonogram) {
      sealMonogram.textContent = herName.charAt(0).toUpperCase();
    }

    document.querySelectorAll(".her-name-inline").forEach((el) => {
      el.textContent = herName;
    });

    const senderEl = document.getElementById("display-sender-name");
    if (senderEl) senderEl.textContent = state.senderName;

    const signatureEl = document.getElementById("display-signature");
    if (signatureEl) signatureEl.textContent = state.senderName;

    const quoteEl = document.getElementById("display-hero-quote");
    if (quoteEl) quoteEl.textContent = state.heroQuote;

    const letterBodyEl = document.getElementById("letter-body-content");
    if (letterBodyEl) {
      letterBodyEl.replaceChildren();
      state.letterParagraphs.forEach((paragraph) => {
        const p = document.createElement("p");
        p.textContent = paragraph;
        letterBodyEl.appendChild(p);
      });
    }

    updateLoveCountText();
  }

  function updateLoveCountText() {
    const numEl = document.getElementById("love-counter-num");
    const textEl = document.getElementById("love-count-text");
    if (!textEl || !numEl) return;
    textEl.textContent = `Heartbeats sent to ${state.herName}: `;
    const strong = document.createElement("strong");
    strong.id = "love-counter-num";
    strong.textContent = loveCount.toLocaleString() + "+";
    textEl.appendChild(strong);
  }

  /* =========================================================
     ENTRANCE VEIL
     ========================================================= */
  function initEntranceVeil() {
    const veil = document.getElementById("entrance-veil");
    const sealBtn = document.getElementById("open-heart-btn");
    if (!veil || !sealBtn) return;

    const openSanctuary = () => {
      if (veil.classList.contains("is-opened")) return;
      veil.classList.add("is-opened");
      spawnHeartBurst(window.innerWidth / 2, window.innerHeight / 2, 16);
      showToast(`Welcome home, ${state.herName} ❤`);
    };

    sealBtn.addEventListener("click", openSanctuary);
    sealBtn.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openSanctuary();
      }
    });
  }

  /* =========================================================
     AMBIENT OBSIDIAN STARDUST & EMBER CANVAS
     ========================================================= */
  function initCanvas() {
    const canvas = document.getElementById("obsidian-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const pointer = { x: width / 2, y: height / 2, active: false };
    const particleCount = Math.min(85, Math.max(40, Math.floor((width * height) / 19000)));

    const particles = Array.from({ length: particleCount }, () => createParticle(width, height, true));

    function createParticle(w, h, randomY) {
      const isRose = Math.random() < 0.35;
      return {
        x: Math.random() * w,
        y: randomY ? Math.random() * h : h + 15,
        r: Math.random() * 1.9 + 0.5,
        vx: (Math.random() - 0.5) * 0.25,
        vy: -(Math.random() * 0.35 + 0.12),
        alpha: Math.random() * 0.55 + 0.15,
        twinkleSpeed: Math.random() * 0.02 + 0.008,
        phase: Math.random() * Math.PI * 2,
        color: isRose ? "217, 107, 120" : "231, 185, 160"
      };
    }

    window.addEventListener("resize", () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    window.addEventListener("mousemove", (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    });

    function animate() {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.phase += p.twinkleSpeed;
        p.x += p.vx;
        p.y += p.vy;

        if (pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 130 && dist > 1) {
            const force = (130 - dist) / 130;
            p.x += (dx / dist) * force * 0.45;
            p.y += (dy / dist) * force * 0.45;
          }
        }

        if (p.y < -16 || p.x < -16 || p.x > width + 16) {
          particles[i] = createParticle(width, height, false);
          continue;
        }

        const glowAlpha = Math.max(0.08, p.alpha + Math.sin(p.phase) * 0.18);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, ${glowAlpha.toFixed(3)})`;
        ctx.fill();
      }

      requestAnimationFrame(animate);
    }

    animate();
  }

  /* =========================================================
     FLOATING HEART BURSTS & TOASTS
     ========================================================= */
  function spawnHeartBurst(originX, originY, count = 12) {
    const glyphs = ["❤", "♡", "✦"];
    const colors = ["#d96b78", "#e7b9a0", "#f7dfd1"];

    for (let i = 0; i < count; i++) {
      const span = document.createElement("span");
      span.className = "floating-heart";
      span.textContent = glyphs[i % glyphs.length];
      span.style.left = `${originX + (Math.random() - 0.5) * 80}px`;
      span.style.top = `${originY + (Math.random() - 0.5) * 40}px`;
      span.style.color = colors[i % colors.length];
      span.style.fontSize = `${13 + Math.random() * 14}px`;
      span.style.setProperty("--drift", `${(Math.random() - 0.5) * 140}px`);
      span.style.setProperty("--rot", `${(Math.random() - 0.5) * 45}deg`);
      span.style.setProperty("--dur", `${1.8 + Math.random() * 1.3}s`);
      document.body.appendChild(span);
      span.addEventListener("animationend", () => span.remove(), { once: true });
    }
  }

  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById("love-toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-shown");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("is-shown");
    }, 3000);
  }

  /* =========================================================
     REASONS GRID & ORACLE
     ========================================================= */
  function initReasons() {
    const grid = document.getElementById("reasons-grid");
    if (!grid) return;

    REASONS_CARDS.forEach((item, idx) => {
      const card = document.createElement("article");
      card.className = "reason-card spotlight-card";
      card.tabIndex = 0;
      card.setAttribute("role", "button");
      card.setAttribute("aria-pressed", "false");

      const top = document.createElement("div");
      top.className = "reason-card-top";

      const num = document.createElement("span");
      num.className = "reason-num";
      num.textContent = `0${idx + 1}`;

      const heart = document.createElement("span");
      heart.className = "reason-heart";
      heart.textContent = "❤";
      heart.setAttribute("aria-hidden", "true");

      top.append(num, heart);

      const title = document.createElement("h3");
      title.className = "reason-title";
      title.textContent = item.title;

      const text = document.createElement("p");
      text.className = "reason-text";
      text.textContent = item.hiddenTeaser;

      const hint = document.createElement("span");
      hint.className = "reason-tap-hint";
      hint.textContent = "Tap to unveil";

      card.append(top, title, text, hint);

      const toggleReveal = (e) => {
        const revealed = card.classList.toggle("is-revealed");
        card.setAttribute("aria-pressed", String(revealed));
        text.textContent = revealed ? item.message : item.hiddenTeaser;
        hint.textContent = revealed ? "Forever true" : "Tap to unveil";

        if (revealed) {
          const rect = card.getBoundingClientRect();
          const cx = e && e.clientX ? e.clientX : rect.left + rect.width / 2;
          const cy = e && e.clientY ? e.clientY : rect.top + rect.height / 2;
          spawnHeartBurst(cx, cy, 6);
        }
      };

      card.addEventListener("click", toggleReveal);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggleReveal();
        }
      });

      grid.appendChild(card);
    });

    const oracleBtn = document.getElementById("next-reason-btn");
    const oracleQuote = document.getElementById("oracle-quote");
    if (oracleBtn && oracleQuote) {
      oracleBtn.addEventListener("click", (e) => {
        oracleIndex = (oracleIndex + 1) % ORACLE_QUOTES.length;
        oracleQuote.style.opacity = "0";
        setTimeout(() => {
          oracleQuote.textContent = `“${ORACLE_QUOTES[oracleIndex]}”`;
          oracleQuote.style.opacity = "1";
        }, 180);
        const rect = oracleBtn.getBoundingClientRect();
        spawnHeartBurst(e.clientX || rect.left + rect.width / 2, e.clientY || rect.top, 8);
      });
    }
  }

  /* =========================================================
     CONSTELLATION SKY
     ========================================================= */
  function initConstellation() {
    const map = document.getElementById("sky-map");
    const dotsNav = document.getElementById("star-dots-nav");
    const tagEl = document.getElementById("star-tag");
    const titleEl = document.getElementById("star-title");
    const textEl = document.getElementById("star-text");
    if (!map || !dotsNav || !tagEl || !titleEl || !textEl) return;

    const starButtons = [];
    const dotButtons = [];

    function selectStar(index) {
      const star = CONSTELLATION_STARS[index];
      tagEl.textContent = star.eyebrow;
      titleEl.textContent = star.title;
      textEl.textContent = star.text;

      starButtons.forEach((btn, i) => btn.classList.toggle("is-active", i === index));
      dotButtons.forEach((btn, i) => btn.classList.toggle("is-active", i === index));
    }

    CONSTELLATION_STARS.forEach((star, idx) => {
      const node = document.createElement("button");
      node.type = "button";
      node.className = "star-node" + (idx === 0 ? " is-active" : "");
      node.style.left = `${star.x}%`;
      node.style.top = `${star.y}%`;
      node.setAttribute("aria-label", `Select star: ${star.label}`);

      const orb = document.createElement("span");
      orb.className = "star-orb";

      const lbl = document.createElement("span");
      lbl.className = "star-label";
      lbl.textContent = star.label;

      node.append(orb, lbl);
      node.addEventListener("click", () => {
        selectStar(idx);
        const rect = node.getBoundingClientRect();
        spawnHeartBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 5);
      });

      map.appendChild(node);
      starButtons.push(node);

      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "star-dot-btn" + (idx === 0 ? " is-active" : "");
      dot.setAttribute("aria-label", `Star ${idx + 1}: ${star.label}`);
      dot.addEventListener("click", () => selectStar(idx));
      dotsNav.appendChild(dot);
      dotButtons.push(dot);
    });
  }

  /* =========================================================
     INTERACTIONS: LOVE SHOWER, WHISPERS, FOREVER SEAL
     ========================================================= */
  function initInteractions() {
    const showerBtn = document.getElementById("love-shower-btn");
    if (showerBtn) {
      showerBtn.addEventListener("click", (e) => {
        loveCount += 1;
        updateLoveCountText();
        const rect = showerBtn.getBoundingClientRect();
        spawnHeartBurst(e.clientX || rect.left + rect.width / 2, e.clientY || rect.top, 18);
        const randomMsg = WHISPERS[Math.floor(Math.random() * WHISPERS.length)];
        showToast(`${randomMsg} — For ${state.herName} ❤`);
      });
    }

    const whisperBtn = document.getElementById("whisper-note-btn");
    const whisperOut = document.getElementById("whisper-output");
    if (whisperBtn && whisperOut) {
      whisperBtn.addEventListener("click", () => {
        whisperIndex = (whisperIndex + 1) % WHISPERS.length;
        whisperOut.style.opacity = "0";
        setTimeout(() => {
          whisperOut.textContent = WHISPERS[whisperIndex];
          whisperOut.style.opacity = "1";
        }, 160);
      });
    }

    const yesBtn = document.getElementById("yes-forever-btn");
    const shyBtn = document.getElementById("shy-no-btn");
    const actionsRow = document.getElementById("forever-actions");
    const certificate = document.getElementById("sealed-certificate");
    const certDate = document.getElementById("cert-date");

    if (shyBtn) {
      const shyLines = [
        "Wait... are you sure? ♡",
        "My heart still says yes to you ♡",
        "Okay, clicking Yes is sweeter ♡"
      ];
      shyBtn.addEventListener("click", () => {
        if (shyClicks < shyLines.length) {
          shyBtn.querySelector("span").textContent = shyLines[shyClicks];
          shyClicks += 1;
          const dx = (Math.random() - 0.5) * 40;
          const dy = (Math.random() - 0.5) * 16;
          shyBtn.style.transform = `translate(${dx}px, ${dy}px)`;
        } else {
          shyBtn.style.display = "none";
          showToast(`No escape from being loved, ${state.herName} ❤`);
        }
      });
    }

    if (yesBtn && certificate && actionsRow) {
      yesBtn.addEventListener("click", (e) => {
        actionsRow.style.display = "none";
        certificate.hidden = false;
        if (certDate) {
          certDate.textContent = `Sealed on ${new Date().toLocaleDateString(undefined, {
            year: "numeric",
            month: "long",
            day: "numeric"
          })}`;
        }
        const rect = yesBtn.getBoundingClientRect();
        spawnHeartBurst(e.clientX || rect.left + rect.width / 2, e.clientY || rect.top, 26);
        setTimeout(() => spawnHeartBurst(window.innerWidth * 0.3, window.innerHeight * 0.6, 14), 220);
        setTimeout(() => spawnHeartBurst(window.innerWidth * 0.7, window.innerHeight * 0.6, 14), 380);
        showToast(`Forever sealed for ${state.herName} ❤`);
      });
    }
  }

  /* =========================================================
     GENTLE AMBIENT WEB AUDIO MELODY (NO EXTERNAL AUDIO FILES)
     ========================================================= */
  function initAmbientMelody() {
    const toggleBtn = document.getElementById("music-toggle");
    if (!toggleBtn) return;

    let audioCtx = null;
    let isPlaying = false;
    let loopTimer = null;
    let chordStep = 0;

    // Warm romantic progression (Fmaj7 - Dm9 - Bbmaj7 - C6)
    const chords = [
      [174.61, 220.0, 261.63, 329.63],
      [146.83, 220.0, 261.63, 329.63],
      [116.54, 174.61, 220.0, 293.66],
      [130.81, 196.0, 220.0, 329.63]
    ];

    function playWarmChord(freqs) {
      if (!audioCtx || !isPlaying) return;
      const now = audioCtx.currentTime;

      freqs.forEach((freq, idx) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        const filter = audioCtx.createBiquadFilter();

        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now + idx * 0.14);

        filter.type = "lowpass";
        filter.frequency.setValueAtTime(900, now);

        gain.gain.setValueAtTime(0.0001, now + idx * 0.14);
        gain.gain.exponentialRampToValueAtTime(0.025, now + idx * 0.14 + 0.45);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.14 + 3.4);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(audioCtx.destination);

        osc.start(now + idx * 0.14);
        osc.stop(now + idx * 0.14 + 3.5);
      });
    }

    function startMelody() {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) {
        showToast("Ambient audio is not supported in this browser.");
        return;
      }
      if (!audioCtx) {
        audioCtx = new AudioContextClass();
      }
      if (audioCtx.state === "suspended") {
        audioCtx.resume();
      }

      isPlaying = true;
      toggleBtn.classList.add("is-playing");
      toggleBtn.setAttribute("aria-pressed", "true");

      const tick = () => {
        if (!isPlaying) return;
        playWarmChord(chords[chordStep % chords.length]);
        chordStep += 1;
      };

      tick();
      loopTimer = setInterval(tick, 3200);
      showToast("Playing soft obsidian melody ♪");
    }

    function stopMelody() {
      isPlaying = false;
      clearInterval(loopTimer);
      loopTimer = null;
      toggleBtn.classList.remove("is-playing");
      toggleBtn.setAttribute("aria-pressed", "false");
    }

    toggleBtn.addEventListener("click", () => {
      if (isPlaying) {
        stopMelody();
      } else {
        startMelody();
      }
    });
  }

  /* =========================================================
     SPOTLIGHT HOVER & SCROLL REVEAL
     ========================================================= */
  function initVisualPolish() {
    document.addEventListener("mousemove", (e) => {
      const card = e.target.closest(".spotlight-card");
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
      card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    });

    const reveals = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.14 }
      );
      reveals.forEach((el) => observer.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add("is-visible"));
    }
  }

  /* =========================================================
     CUSTOMIZE MODAL
     ========================================================= */
  function initCustomizeModal() {
    const modal = document.getElementById("customize-modal");
    const openBtn = document.getElementById("customize-open");
    const closeBtn = document.getElementById("customize-close");
    const resetBtn = document.getElementById("reset-defaults-btn");
    const form = document.getElementById("customize-form");

    const inputHer = document.getElementById("input-her-name");
    const inputSender = document.getElementById("input-sender-name");
    const inputHeroQuote = document.getElementById("input-hero-quote");
    const inputLetterBody = document.getElementById("input-letter-body");

    if (!modal || !openBtn || !closeBtn || !form) return;

    function syncInputs() {
      inputHer.value = state.herName;
      inputSender.value = state.senderName;
      inputHeroQuote.value = state.heroQuote;
      inputLetterBody.value = state.letterParagraphs.join("\n\n");
    }

    function openModal() {
      syncInputs();
      modal.hidden = false;
    }

    function closeModal() {
      modal.hidden = true;
    }

    openBtn.addEventListener("click", openModal);
    closeBtn.addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modal.hidden) closeModal();
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const paragraphs = inputLetterBody.value
        .split(/\n\s*\n/)
        .map((p) => p.trim())
        .filter(Boolean);

      saveState({
        herName: inputHer.value.trim() || DEFAULTS.herName,
        senderName: inputSender.value.trim() || DEFAULTS.senderName,
        heroQuote: inputHeroQuote.value.trim() || DEFAULTS.heroQuote,
        letterParagraphs: paragraphs.length ? paragraphs : [...DEFAULTS.letterParagraphs]
      });
      closeModal();
      showToast("Saved with endless love ❤");
    });

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        saveState({
          herName: DEFAULTS.herName,
          senderName: DEFAULTS.senderName,
          heroQuote: DEFAULTS.heroQuote,
          letterParagraphs: [...DEFAULTS.letterParagraphs]
        });
        syncInputs();
        showToast("Restored original dedication");
      });
    }
  }

  /* =========================================================
     BOOT
     ========================================================= */
  document.addEventListener("DOMContentLoaded", () => {
    applyPersonalization();
    initEntranceVeil();
    initCanvas();
    initReasons();
    initConstellation();
    initInteractions();
    initAmbientMelody();
    initVisualPolish();
    initCustomizeModal();
  });
})();
