(function () {
  let trayEl = null;
  let isOpen = false;
  let lastTriggerEl = null;
  let pollTimer = null;
  let lastRenderedKey = "";

  const clamp = (x, lo, hi) => (x < lo ? lo : x > hi ? hi : x);

  function getLang() {
    return document.documentElement.lang === "tr" ? "tr" : "en";
  }

  function escHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  const FALLBACK_ART_SVG =
    '<svg viewBox="0 0 120 120" class="music-fallback-svg" fill="none" aria-hidden="true">' +
    '<circle cx="60" cy="60" r="48" stroke="rgba(255,255,255,0.14)" stroke-width="1"/>' +
    '<circle cx="60" cy="60" r="32" stroke="rgba(255,255,255,0.08)" stroke-width="0.8"/>' +
    '<circle cx="60" cy="60" r="14" fill="#1b1d23" stroke="rgba(255,255,255,0.14)" stroke-width="0.8"/>' +
    '<circle cx="60" cy="60" r="3" fill="#16181c"/>' +
    '</svg>';

  function renderPanelContent(data) {
    if (!trayEl) return;
    const np = data || window.__musicData;
    const isTr = getLang() === "tr";
    const closeBtn = document.getElementById("music-close-btn");
    if (closeBtn) closeBtn.setAttribute("aria-label", isTr ? "Kapat" : "Close");

    const body = trayEl.querySelector(".music-body");
    const statusRow = trayEl.querySelector(".music-status-row");
    if (!body || !statusRow) return;

    if (!np || !np.track) {
      body.innerHTML = `
        <div class="music-cover-wrap">${FALLBACK_ART_SVG}</div>
        <div class="music-caption font-mono">
          <div class="music-track-row"><span class="music-track">···</span></div>
          <div class="music-artist">${isTr ? "yükleniyor" : "loading"}</div>
        </div>
      `;
      statusRow.innerHTML = "";
      return;
    }

    const textKey = `${np.track}|${np.artist}`;
    const renderKey = `${textKey}|${np.cover || ""}`;
    if (renderKey !== lastRenderedKey) {
      const onlyCoverChanged = lastRenderedKey.startsWith(textKey + "|") && np.cover;
      lastRenderedKey = renderKey;
      const safeTrack = escHtml(np.track);
      const safeArtist = escHtml(np.artist);
      const safeCover = np.cover ? escHtml(np.cover) : "";

      if (onlyCoverChanged) {
        const wrap = body.querySelector(".music-cover-wrap");
        if (wrap) {
          wrap.innerHTML = `<img src="${safeCover}" alt="${safeTrack}" width="140" height="140" class="music-cover-img" referrerpolicy="no-referrer" />`;
          const img = wrap.querySelector(".music-cover-img");
          if (img) img.addEventListener("error", () => { wrap.innerHTML = FALLBACK_ART_SVG; });
        }
      } else {
        body.innerHTML = `
          <div class="music-cover-wrap">${safeCover ? `<img src="${safeCover}" alt="${safeTrack}" width="140" height="140" class="music-cover-img" referrerpolicy="no-referrer" />` : FALLBACK_ART_SVG}</div>
          <div class="music-caption font-mono">
            <div class="music-track-row" title="${safeTrack} — ${safeArtist}">
              <span class="music-track">${safeTrack}</span>
            </div>
            <div class="music-artist-row" title="${safeArtist}">
              <span class="music-artist">${safeArtist}</span>
            </div>
          </div>
        `;

        const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        function applyMarquee(rowSel, textClass, rawText) {
          if (reducedMotion) return;
          const row = body.querySelector(rowSel);
          if (!row || row.classList.contains("is-marquee")) return;
          const span = row.querySelector("." + textClass);
          if (!span) return;
          if (span.scrollWidth <= row.clientWidth + 1) return;
          const distance = span.scrollWidth + 28;
          const dur = Math.max(6, +(distance / 28).toFixed(2));
          const safe = escHtml(rawText);
          row.classList.add("is-marquee");
          row.style.setProperty("--marquee-dur", `${dur}s`);
          row.innerHTML = `
            <span class="music-marquee-track">
              <span class="${textClass} music-marquee-item">${safe}</span>
              <span class="${textClass} music-marquee-item" aria-hidden="true">${safe}</span>
            </span>
          `;
        }

        const runMarquee = () => {
          applyMarquee(".music-track-row", "music-track", np.track);
          applyMarquee(".music-artist-row", "music-artist", np.artist);
        };
        requestAnimationFrame(runMarquee);
        if (document.fonts && document.fonts.ready) {
          document.fonts.ready.then(() => {
            if (isOpen && body.isConnected) runMarquee();
          });
        }

        const img = body.querySelector(".music-cover-img");
        if (img) {
          img.addEventListener("error", () => {
            const wrap = body.querySelector(".music-cover-wrap");
            if (wrap) wrap.innerHTML = FALLBACK_ART_SVG;
          });
        }
      }
    }

    const label = np.playing
      ? (isTr ? "Çalıyor" : "Playing")
      : (isTr ? "Son çalan" : "Last played");
    statusRow.innerHTML = `<span class="music-status-indicator${np.playing ? " live" : ""}" aria-hidden="true"></span><span>${label}</span>`;
  }

  const coverCache = new Map();

  function norm(s) {
    return (s || "").toLowerCase().replace(/[^a-z0-9\u00c0-\u024f\u0400-\u04ff]+/g, " ").trim();
  }

  function artistMatches(a, b) {
    const na = norm(a);
    const nb = norm(b);
    if (!na || !nb) return false;
    return na === nb || na.includes(nb) || nb.includes(na);
  }

  function resolveCover(np) {
    if (!np || !np.track) return Promise.resolve(null);
    if (np.cover) return Promise.resolve(np.cover);
    const key = `${norm(np.artist)}|${norm(np.album)}|${norm(np.track)}`;
    if (coverCache.has(key)) return Promise.resolve(coverCache.get(key));

    const q1 = np.album ? `${np.artist} ${np.album}` : `${np.artist} ${np.track}`;
    const entity = np.album ? "album" : "song";
    const pick = (data) => {
      const results = (data && data.results) || [];
      const m = results.find((r) => r.artworkUrl100 && artistMatches(r.artistName, np.artist))
        || results.find((r) => r.artworkUrl100);
      return m && m.artworkUrl100 ? m.artworkUrl100.replace(/\d+x\d+bb/, "300x300bb") : null;
    };

    return fetch(`https://itunes.apple.com/search?media=music&entity=${entity}&limit=5&term=${encodeURIComponent(q1)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d1) => {
        const c1 = pick(d1);
        if (c1 || !np.album) return c1;
        return fetch(`https://itunes.apple.com/search?media=music&entity=song&limit=5&term=${encodeURIComponent(`${np.artist} ${np.track}`)}`)
          .then((r) => (r.ok ? r.json() : null))
          .then(pick);
      })
      .then((url) => {
        coverCache.set(key, url || null);
        if (url && window.__musicData && window.__musicData.track === np.track && window.__musicData.artist === np.artist) {
          window.__musicData.cover = url;
          try { sessionStorage.setItem("gs_music_cache", JSON.stringify(window.__musicData)); } catch {}
        }
        return url || null;
      })
      .catch(() => null);
  }

  function fetchAndRender(force) {
    if (typeof window.refreshMusicData === "function") {
      window.refreshMusicData(force).then((data) => {
        if (!isOpen || !data) return;
        renderPanelContent(data);
        if (!data.cover) {
          resolveCover(data).then((url) => {
            if (isOpen && url && window.__musicData && window.__musicData.track === data.track) {
              renderPanelContent({ ...data, cover: url });
            }
          });
        }
      });
    }
  }

  function startPolling() {
    stopPolling();
    pollTimer = setInterval(() => {
      if (isOpen && document.visibilityState === "visible") {
        fetchAndRender(true);
      }
    }, 30000);
  }

  function stopPolling() {
    if (pollTimer) {
      clearInterval(pollTimer);
      pollTimer = null;
    }
  }

  function ensureTray() {
    if (trayEl) return;
    trayEl = document.createElement("div");
    trayEl.id = "music-tray";
    trayEl.className = "music-tray";
    trayEl.setAttribute("role", "dialog");
    trayEl.setAttribute("aria-modal", "false");
    trayEl.setAttribute("aria-label", "Music");
    trayEl.setAttribute("aria-hidden", "true");
    trayEl.innerHTML = `
      <div class="music-panel">
        <div class="music-body"></div>
        <div class="music-status-row font-mono"></div>
        <button type="button" id="music-close-btn" class="d20-close" aria-label="Close">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>
        </button>
      </div>
    `;
    document.body.appendChild(trayEl);

    const panel = trayEl.querySelector(".music-panel");
    const closeBtn = document.getElementById("music-close-btn");

    function clampPos(left, top) {
      const margin = 16;
      const header = document.getElementById("site-header");
      const headerBottom = header ? Math.ceil(header.getBoundingClientRect().bottom) : 52;
      const marginTop = Math.max(margin, headerBottom + 12);
      const rect = trayEl.getBoundingClientRect();
      const vw = document.documentElement.clientWidth || window.innerWidth;
      const vh = (window.visualViewport && window.visualViewport.height) || document.documentElement.clientHeight || window.innerHeight;
      const maxX = Math.max(margin, vw - rect.width - margin);
      const maxY = Math.max(marginTop, vh - rect.height - margin);
      return [clamp(left, margin, maxX), clamp(top, marginTop, maxY)];
    }

    let dragState = null;
    panel.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      if (e.target.closest("#music-close-btn")) return;
      const rect = trayEl.getBoundingClientRect();
      dragState = {
        pointerId: e.pointerId,
        startX: e.clientX,
        startY: e.clientY,
        origLeft: rect.left,
        origTop: rect.top,
        moved: false
      };
    });
    window.addEventListener("pointermove", (e) => {
      if (!dragState || e.pointerId !== dragState.pointerId) return;
      const dx = e.clientX - dragState.startX;
      const dy = e.clientY - dragState.startY;
      if (!dragState.moved && Math.hypot(dx, dy) > 5) {
        dragState.moved = true;
        trayEl.classList.add("is-placed", "is-dragging");
      }
      if (dragState.moved) {
        const [x, y] = clampPos(dragState.origLeft + dx, dragState.origTop + dy);
        trayEl.style.left = `${x}px`;
        trayEl.style.top = `${y}px`;
      }
    });
    function endDrag(e) {
      if (!dragState || e.pointerId !== dragState.pointerId) return;
      if (dragState.moved) trayEl.classList.remove("is-dragging");
      dragState = null;
    }
    window.addEventListener("pointerup", endDrag);
    window.addEventListener("pointercancel", endDrag);
    window.addEventListener("resize", () => {
      if (!trayEl || !trayEl.classList.contains("is-placed")) return;
      const rect = trayEl.getBoundingClientRect();
      const [x, y] = clampPos(rect.left, rect.top);
      trayEl.style.left = `${x}px`;
      trayEl.style.top = `${y}px`;
    });

    closeBtn.addEventListener("click", closeMusicTray);
    window.addEventListener("keydown", (e) => {
      if (isOpen && e.key === "Escape") closeMusicTray();
    });
  }

  function openMusicTray() {
    ensureTray();
    if (isOpen) {
      closeMusicTray();
      return;
    }
    if (typeof window.closeD20Modal === "function") {
      window.closeD20Modal(true);
    }
    lastTriggerEl = document.activeElement;
    isOpen = true;
    renderPanelContent(window.__musicData);
    trayEl.classList.add("open");
    trayEl.setAttribute("aria-hidden", "false");
    if (window.__musicData && !window.__musicData.cover) {
      resolveCover(window.__musicData).then((url) => {
        if (isOpen && url && window.__musicData) {
          renderPanelContent({ ...window.__musicData, cover: url });
        }
      });
    }
    fetchAndRender(false);
    startPolling();
  }

  function closeMusicTray(silent) {
    if (!isOpen || !trayEl) return;
    isOpen = false;
    stopPolling();
    trayEl.classList.remove("open");
    trayEl.setAttribute("aria-hidden", "true");
    if (silent !== true && lastTriggerEl && typeof lastTriggerEl.focus === "function") {
      lastTriggerEl.focus({ preventScroll: true });
    }
    lastTriggerEl = null;
  }

  window.openMusicTray = openMusicTray;
  window.closeMusicTray = closeMusicTray;
  window.syncMusicUI = () => renderPanelContent(window.__musicData);
})();
