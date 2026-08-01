(function () {
  "use strict";

  const $ = (sel) => document.querySelector(sel);

  /* ---------------- LOCK SCREEN ---------------- */
  const lockScreen = $("#lock-screen");
  const mainContent = $("#main-content");
  const lockForm = $("#lock-form");
  const lockInput = $("#lock-input");
  const lockError = $("#lock-error");

  lockForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const value = lockInput.value.trim();
    if (value === String(CONFIG.PASSWORD)) {
      unlock();
    } else {
      lockError.textContent = "Coba lagi ya… bukan tanggal itu 🤔";
      lockScreen.classList.remove("shake");
      void lockScreen.offsetWidth; // restart animation
      lockScreen.classList.add("shake");
      lockInput.value = "";
      lockInput.focus();
    }
  });

  function unlock() {
    lockScreen.style.transition = "opacity .6s ease";
    lockScreen.style.opacity = "0";
    setTimeout(() => {
      lockScreen.hidden = true;
      mainContent.hidden = false;
      renderContent();
      startPetals();
      if (CONFIG.MUSIC_ENABLED) setupMusic();
    }, 550);
  }

  /* ---------------- RENDER CONTENT FROM CONFIG ---------------- */
  function renderContent() {
    $("#hero-title").textContent = CONFIG.HERO_TITLE;
    $("#hero-name").textContent = CONFIG.HER_NICKNAME;
    $("#hero-sub").textContent = CONFIG.HERO_SUBTITLE;

    // Photos
    const stack = $("#polaroid-stack");
    CONFIG.PHOTOS.forEach((photo) => {
      const card = document.createElement("div");
      card.className = "polaroid";
      const img = document.createElement("img");
      img.src = photo.src;
      img.alt = photo.caption || "";
      img.loading = "lazy";
      img.onerror = () => {
        img.replaceWith(Object.assign(document.createElement("div"), {
          className: "polaroid-missing",
          style: "aspect-ratio:4/5;",
          textContent: "Taruh fotomu di " + photo.src
        }));
      };
      const cap = document.createElement("p");
      cap.className = "polaroid-caption";
      cap.textContent = photo.caption || "";
      card.appendChild(img);
      card.appendChild(cap);
      stack.appendChild(card);
    });

    // Video
    const video = $("#memory-video");
    const videoSrc = $("#memory-video-src");
    videoSrc.src = CONFIG.VIDEO_SRC;
    video.load();
    video.addEventListener("loadeddata", () => {
      video.play().catch(() => {});
    });
    video.onerror = () => {
      $(".film-frame").innerHTML =
        '<p style="color:var(--gold-soft);font-size:0.95rem;padding:2rem 1rem;">Taruh video kalian di ' +
        CONFIG.VIDEO_SRC + "</p>";
    };
    $("#video-caption").textContent = CONFIG.VIDEO_CAPTION;

    const soundBtn = $("#video-sound-btn");
    soundBtn.addEventListener("click", () => {
      video.muted = !video.muted;
      soundBtn.textContent = video.muted ? "🔇" : "🔊";
    });

    // Love letter
    const parchment = $("#parchment");
    CONFIG.LOVE_LETTER.forEach((line) => {
      const p = document.createElement("p");
      p.textContent = line;
      parchment.appendChild(p);
    });

    // Gift envelope
    if (CONFIG.GIFT_ENABLED) {
      $("#gift-message").textContent = CONFIG.GIFT_MESSAGE;

      if (CONFIG.DANA_KAGET_URL && CONFIG.DANA_KAGET_URL.trim() !== "") {
        const btn = $("#gift-dana-btn");
        btn.href = CONFIG.DANA_KAGET_URL.trim();
        btn.textContent = CONFIG.GIFT_BUTTON_LABEL || "🎁 Klaim Hadiah";
        btn.hidden = false;
      } else if (CONFIG.GIFT_AMOUNT && CONFIG.GIFT_AMOUNT.trim() !== "") {
        const amt = $("#gift-amount");
        amt.textContent = CONFIG.GIFT_AMOUNT;
        amt.hidden = false;
      }

      if (CONFIG.SHOW_QR) {
        const qr = $("#gift-qr");
        qr.src = CONFIG.QR_SRC;
        qr.hidden = false;
      }
      const envelope = $("#envelope");
      const hint = $("#gift-hint");
      envelope.addEventListener("click", () => {
        if (envelope.classList.contains("open")) return;
        envelope.classList.add("open");
        hint.textContent = "semoga suka, sayang 🤍";
        burstConfetti();
      });
    } else {
      $("#gift-section").hidden = true;
    }

    // Closing
    $("#closing-text").textContent = CONFIG.CLOSING_TEXT;
    $("#closing-sign").textContent = "— " + CONFIG.FROM_NAME;
  }

  /* ---------------- FALLING PETALS (ambient, restrained) ---------------- */
  function startPetals() {
    const container = $("#petals");
    const symbols = ["❀", "❦", "♥"];
    const count = window.innerWidth < 480 ? 10 : 16;
    for (let i = 0; i < count; i++) {
      const petal = document.createElement("span");
      petal.className = "petal";
      petal.textContent = symbols[i % symbols.length];
      petal.style.left = Math.random() * 100 + "vw";
      petal.style.animationDuration = 9 + Math.random() * 8 + "s";
      petal.style.animationDelay = Math.random() * 10 + "s";
      petal.style.fontSize = 10 + Math.random() * 10 + "px";
      container.appendChild(petal);
    }
  }

  /* ---------------- CONFETTI BURST ON GIFT OPEN ---------------- */
  function burstConfetti() {
    const container = $("#petals");
    const colors = ["#c6486b", "#d9b36a", "#f4d8de"];
    for (let i = 0; i < 24; i++) {
      const bit = document.createElement("span");
      bit.textContent = "•";
      bit.style.position = "fixed";
      bit.style.left = 50 + (Math.random() * 40 - 20) + "vw";
      bit.style.top = "40vh";
      bit.style.color = colors[i % colors.length];
      bit.style.fontSize = 18 + Math.random() * 10 + "px";
      bit.style.transition = "transform 1.1s ease-out, opacity 1.1s ease-out";
      bit.style.zIndex = "5";
      container.appendChild(bit);
      requestAnimationFrame(() => {
        const dx = (Math.random() * 200 - 100) + "px";
        const dy = 200 + Math.random() * 200 + "px";
        bit.style.transform = `translate(${dx}, ${dy}) rotate(${Math.random()*360}deg)`;
        bit.style.opacity = "0";
      });
      setTimeout(() => bit.remove(), 1300);
    }
  }

  /* ---------------- OPTIONAL BACKGROUND MUSIC ---------------- */
  function setupMusic() {
    const audio = $("#bg-audio");
    const btn = $("#music-toggle");
    audio.src = CONFIG.MUSIC_SRC;
    btn.hidden = false;
    btn.addEventListener("click", () => {
      if (audio.paused) {
        audio.play().catch(() => {});
        btn.classList.add("playing");
        btn.textContent = "❚❚";
      } else {
        audio.pause();
        btn.classList.remove("playing");
        btn.textContent = "♪";
      }
    });
  }

  // Auto-focus password field on load (nice on mobile)
  window.addEventListener("load", () => lockInput.focus({ preventScroll: true }));
})();
