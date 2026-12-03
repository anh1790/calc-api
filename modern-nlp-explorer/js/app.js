(function () {
  "use strict";

  const DATA = window.NLP_DATA;
  let vfxEnabled = true;

  /* =========================================================
     1. HUD CONTROLS, SCROLL PROGRESS & REVEAL ANIMATIONS
  ========================================================= */
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mainNav = document.getElementById("mainNav");
  const vfxToggle = document.getElementById("vfxToggle");
  const scrollBar = document.getElementById("scrollProgressBar");
  const hudFpsText = document.getElementById("hudFpsText");

  mobileMenuBtn.addEventListener("click", () => {
    mainNav.classList.toggle("open");
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => mainNav.classList.remove("open"));
  });

  vfxToggle.addEventListener("click", () => {
    vfxEnabled = !vfxEnabled;
    vfxToggle.classList.toggle("muted", !vfxEnabled);
    vfxToggle.innerHTML = vfxEnabled ? "<span>✨ VFX ULTRA</span>" : "<span>⚡ VFX ECO</span>";
  });

  window.addEventListener(
    "scroll",
    () => {
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docH > 0 ? (window.scrollY / docH) * 100 : 0;
      scrollBar.style.width = `${Math.min(100, Math.max(0, pct))}%`;
    },
    { passive: true }
  );

  // Live Smooth FPS Readout for Game HUD feel
  (function initFpsCounter() {
    if (!hudFpsText) return;
    let frames = 0;
    let lastTime = performance.now();
    function tick(now) {
      frames++;
      if (now - lastTime >= 1000) {
        const fps = Math.min(144, Math.round((frames * 1000) / (now - lastTime)));
        hudFpsText.textContent = `${fps} FPS • HOLO LIGHT`;
        frames = 0;
        lastTime = now;
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  })();

  function initScrollReveal() {
    const items = document.querySelectorAll(".reveal-item");
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
          }
        });
      },
      { threshold: 0.1 }
    );
    items.forEach((el) => obs.observe(el));
  }

  /* =========================================================
     2. 3D PERSPECTIVE CARD TILT & SPECULAR FOIL REFLECTION
  ========================================================= */
  function attach3DTilt(selector) {
    document.querySelectorAll(selector).forEach((card) => {
      if (card.dataset.tiltBound) return;
      card.dataset.tiltBound = "1";

      card.addEventListener("mousemove", (e) => {
        if (!vfxEnabled || window.innerWidth < 900) return;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const px = x / rect.width;
        const py = y / rect.height;

        const maxDeg = card.id === "coreStageCard" ? 4.5 : 7.5;
        const rotY = (px - 0.5) * maxDeg * 2;
        const rotX = (0.5 - py) * maxDeg * 2;

        card.style.setProperty("--mx", `${x}px`);
        card.style.setProperty("--my", `${y}px`);
        card.style.transform = `perspective(950px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateZ(4px)`;
      });

      card.addEventListener("mouseleave", () => {
        card.style.transform = "perspective(950px) rotateX(0deg) rotateY(0deg) translateZ(0px)";
      });
    });
  }

  /* =========================================================
     3. FULLSCREEN PHOTON TRAIL & CLICK SHOCKWAVE VFX CANVAS
  ========================================================= */
  const fxParticles = [];
  const fxRings = [];

  function spawnClickBurst(x, y) {
    if (!vfxEnabled) return;
    fxRings.push({ x, y, r: 6, maxR: 68, alpha: 0.65 });
    for (let i = 0; i < 12; i++) {
      const angle = (Math.PI * 2 * i) / 12 + (Math.random() - 0.5) * 0.3;
      const speed = 1.6 + Math.random() * 2.8;
      fxParticles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: 2 + Math.random() * 2.2,
        alpha: 0.9,
        hue: i % 2 === 0 ? "79, 70, 229" : "0, 180, 216"
      });
    }
  }

  function initFullscreenVfxCanvas() {
    const canvas = document.getElementById("fxOverlayCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let w = 0;
    let h = 0;

    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener("resize", resize);

    let lastTrail = 0;
    window.addEventListener(
      "mousemove",
      (e) => {
        if (!vfxEnabled) return;
        const now = performance.now();
        if (now - lastTrail < 28) return;
        lastTrail = now;
        fxParticles.push({
          x: e.clientX,
          y: e.clientY,
          vx: (Math.random() - 0.5) * 0.6,
          vy: -0.4 - Math.random() * 0.6,
          size: 1.8 + Math.random() * 1.5,
          alpha: 0.55,
          hue: Math.random() > 0.5 ? "0, 150, 199" : "99, 102, 241"
        });
      },
      { passive: true }
    );

    window.addEventListener("click", (e) => {
      spawnClickBurst(e.clientX, e.clientY);
    });

    function renderFx() {
      ctx.clearRect(0, 0, w, h);

      if (vfxEnabled) {
        for (let i = fxRings.length - 1; i >= 0; i--) {
          const ring = fxRings[i];
          ring.r += (ring.maxR - ring.r) * 0.14 + 1.2;
          ring.alpha *= 0.91;
          if (ring.alpha < 0.03) {
            fxRings.splice(i, 1);
            continue;
          }
          ctx.beginPath();
          ctx.arc(ring.x, ring.y, ring.r, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(0, 180, 216, ${ring.alpha.toFixed(3)})`;
          ctx.lineWidth = 1.8;
          ctx.stroke();
        }

        for (let i = fxParticles.length - 1; i >= 0; i--) {
          const p = fxParticles[i];
          p.x += p.vx;
          p.y += p.vy;
          p.alpha *= 0.94;
          if (p.alpha < 0.03) {
            fxParticles.splice(i, 1);
            continue;
          }
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${p.hue}, ${p.alpha.toFixed(3)})`;
          ctx.fill();
        }
      }

      requestAnimationFrame(renderFx);
    }

    requestAnimationFrame(renderFx);
  }

  /* =========================================================
     4. REAL-TIME 3D INTERACTIVE NEURAL HYPER-CORE ENGINE
  ========================================================= */
  function init3DNeuralCore() {
    const canvas = document.getElementById("neuralCoreCanvas");
    const readout = document.getElementById("coreCoordReadout");
    const pulseBtn = document.getElementById("triggerPulseBtn");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let dpr = 1;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener("resize", resize);

    // Fibonacci Geodesic 3D Sphere Nodes + Inner Crystalline Core
    const OUTER_COUNT = 64;
    const nodes = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < OUTER_COUNT; i++) {
      const y = 1 - (i / (OUTER_COUNT - 1)) * 2;
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      const rScale = i % 5 === 0 ? 1.08 : 0.96;
      nodes.push({
        x: Math.cos(theta) * radiusAtY * rScale,
        y: y * rScale,
        z: Math.sin(theta) * radiusAtY * rScale,
        tier: i % 6 === 0 ? "hub" : "node"
      });
    }

    // Build Edges between nearby 3D nodes
    const edges = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i].x - nodes[j].x;
        const dy = nodes[i].y - nodes[j].y;
        const dz = nodes[i].z - nodes[j].z;
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (dist < 0.56) {
          edges.push([i, j]);
        }
      }
    }

    // Traveling Synaptic Photon Packets along 3D Edges
    const packets = [];
    function spawnPacket(boosted) {
      if (!edges.length) return;
      const edge = edges[Math.floor(Math.random() * edges.length)];
      const reverse = Math.random() > 0.5;
      packets.push({
        from: reverse ? edge[1] : edge[0],
        to: reverse ? edge[0] : edge[1],
        t: 0,
        speed: boosted ? 0.032 + Math.random() * 0.025 : 0.012 + Math.random() * 0.015,
        boosted: Boolean(boosted)
      });
    }

    for (let i = 0; i < 18; i++) spawnPacket(false);

    let rotY = 0.4;
    let rotX = 0.25;
    let targetVelY = 0.0045;
    let targetVelX = 0.0012;
    let isDragging = false;
    let lastMouseX = 0;
    let lastMouseY = 0;
    let coreEnergyFlash = 0;

    canvas.addEventListener("pointerdown", (e) => {
      isDragging = true;
      lastMouseX = e.clientX;
      lastMouseY = e.clientY;
    });

    window.addEventListener("pointerup", () => {
      isDragging = false;
    });

    canvas.addEventListener("pointermove", (e) => {
      const rect = canvas.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;

      if (isDragging) {
        const dx = e.clientX - lastMouseX;
        const dy = e.clientY - lastMouseY;
        rotY += dx * 0.008;
        rotX = Math.max(-1.1, Math.min(1.1, rotX + dy * 0.008));
        lastMouseX = e.clientX;
        lastMouseY = e.clientY;
      } else {
        targetVelY = 0.0045 + nx * 0.012;
        targetVelX = ny * 0.008;
      }
    });

    function triggerReasoningBurst() {
      coreEnergyFlash = 1.0;
      for (let i = 0; i < 26; i++) spawnPacket(true);
    }

    if (pulseBtn) {
      pulseBtn.addEventListener("click", triggerReasoningBurst);
    }
    canvas.addEventListener("click", triggerReasoningBurst);

    function project3D(x, y, z, radius, cx, cy) {
      // Rotate around X then Y
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const x1 = x * cosY - z * sinY;
      const z1 = z * cosY + x * sinY;

      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);
      const y2 = y * cosX - z1 * sinX;
      const z2 = z1 * cosX + y * sinX;

      const fov = 3.1;
      const scale = fov / (fov + z2 + 1.35);
      return {
        sx: cx + x1 * radius * scale * 1.45,
        sy: cy + y2 * radius * scale * 1.45,
        z: z2,
        scale
      };
    }

    function drawOrbitalRing(cx, cy, radius, tiltX, tiltZ, phase) {
      ctx.beginPath();
      const steps = 64;
      for (let i = 0; i <= steps; i++) {
        const a = (i / steps) * Math.PI * 2 + phase;
        let rx = Math.cos(a) * 1.28;
        let ry = Math.sin(a) * Math.sin(tiltX) * 1.28;
        let rz = Math.sin(a) * Math.cos(tiltX) * 1.28;

        const cz = Math.cos(tiltZ);
        const sz = Math.sin(tiltZ);
        const rx2 = rx * cz - ry * sz;
        const ry2 = rx * sz + ry * cz;

        const p = project3D(rx2, ry2, rz, radius, cx, cy);
        if (i === 0) ctx.moveTo(p.sx, p.sy);
        else ctx.lineTo(p.sx, p.sy);
      }
      ctx.strokeStyle = "rgba(0, 150, 199, 0.22)";
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }

    let tickCount = 0;
    function animateCore() {
      tickCount++;
      ctx.clearRect(0, 0, width, height);

      if (!isDragging) {
        rotY += targetVelY;
        rotX += (targetVelX - rotX * 0.04) * 0.08;
      }
      coreEnergyFlash *= 0.94;

      const cx = width / 2;
      const cy = height / 2;
      const baseRadius = Math.min(width, height) * 0.34;

      // Central Luminous Volumetric Halo
      const haloGrad = ctx.createRadialGradient(
        cx,
        cy,
        4,
        cx,
        cy,
        baseRadius * (1.25 + coreEnergyFlash * 0.35)
      );
      haloGrad.addColorStop(0, `rgba(79, 70, 229, ${(0.28 + coreEnergyFlash * 0.35).toFixed(2)})`);
      haloGrad.addColorStop(0.45, `rgba(0, 180, 216, ${(0.16 + coreEnergyFlash * 0.22).toFixed(2)})`);
      haloGrad.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = haloGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, baseRadius * 1.5, 0, Math.PI * 2);
      ctx.fill();

      // 2 Rotating Gyroscope Orbital Rings
      drawOrbitalRing(cx, cy, baseRadius, 1.05, 0.4, tickCount * 0.008);
      drawOrbitalRing(cx, cy, baseRadius, -0.85, -0.5, -tickCount * 0.006);

      const projected = nodes.map((n) => project3D(n.x, n.y, n.z, baseRadius, cx, cy));

      // Draw 3D Synaptic Mesh Edges
      for (let i = 0; i < edges.length; i++) {
        const [aIdx, bIdx] = edges[i];
        const pa = projected[aIdx];
        const pb = projected[bIdx];
        const depthAlpha = Math.max(0.06, Math.min(0.42, (1 - (pa.z + pb.z) * 0.25) * 0.26));
        ctx.beginPath();
        ctx.moveTo(pa.sx, pa.sy);
        ctx.lineTo(pb.sx, pb.sy);
        ctx.strokeStyle = `rgba(79, 70, 229, ${(depthAlpha + coreEnergyFlash * 0.22).toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Update & Draw Traveling Photon Packets
      if (packets.length < 20 && Math.random() < 0.15) spawnPacket(false);

      for (let i = packets.length - 1; i >= 0; i--) {
        const pk = packets[i];
        pk.t += pk.speed;
        if (pk.t >= 1) {
          packets.splice(i, 1);
          continue;
        }
        const pa = projected[pk.from];
        const pb = projected[pk.to];
        const px = pa.sx + (pb.sx - pa.sx) * pk.t;
        const py = pa.sy + (pb.sy - pa.sy) * pk.t;

        ctx.beginPath();
        ctx.arc(px, py, pk.boosted ? 3.8 : 2.6, 0, Math.PI * 2);
        ctx.fillStyle = pk.boosted ? "#059669" : "#0096c7";
        ctx.fill();

        ctx.beginPath();
        ctx.arc(px, py, pk.boosted ? 8 : 5.5, 0, Math.PI * 2);
        ctx.fillStyle = pk.boosted ? "rgba(16, 185, 129, 0.28)" : "rgba(0, 180, 216, 0.25)";
        ctx.fill();
      }

      // Depth-sort & Draw 3D Nodes with Specular Highlights
      const sortedIndices = projected
        .map((p, idx) => ({ idx, z: p.z }))
        .sort((a, b) => b.z - a.z);

      sortedIndices.forEach(({ idx }) => {
        const p = projected[idx];
        const isHub = nodes[idx].tier === "hub";
        const r = (isHub ? 5.2 : 3.2) * p.scale * 1.35;
        const alpha = Math.max(0.28, Math.min(1, 1.15 - (p.z + 1) * 0.36));

        if (isHub) {
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, r * 2.1, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(79, 70, 229, ${(alpha * 0.2).toFixed(2)})`;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(p.sx, p.sy, r, 0, Math.PI * 2);
        ctx.fillStyle = isHub
          ? `rgba(67, 56, 202, ${alpha.toFixed(2)})`
          : `rgba(0, 150, 199, ${alpha.toFixed(2)})`;
        ctx.fill();

        // White Specular Pinpoint
        ctx.beginPath();
        ctx.arc(p.sx - r * 0.28, p.sy - r * 0.28, r * 0.35, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${(alpha * 0.85).toFixed(2)})`;
        ctx.fill();
      });

      if (readout && tickCount % 6 === 0) {
        const deg = (((rotY * 180) / Math.PI) % 360 + 360) % 360;
        readout.textContent = `ROT: ${deg.toFixed(1)}° // PHOTONS: ${packets.length}`;
      }

      requestAnimationFrame(animateCore);
    }

    requestAnimationFrame(animateCore);
  }

  /* =========================================================
     5. EVOLUTION TIMELINE
  ========================================================= */
  function initTimeline() {
    const tabsEl = document.getElementById("timelineTabs");
    const detailEl = document.getElementById("timelineDetail");
    let activeIdx = DATA.timeline.length - 1; // Highlight newest 2025-2026+ Era first!

    function render() {
      tabsEl.innerHTML = DATA.timeline
        .map(
          (era, idx) => `
          <button class="timeline-tab-btn ${idx === activeIdx ? "active" : ""}" data-idx="${idx}" role="tab" aria-selected="${idx === activeIdx}">
            <span class="era-year">${era.year}</span>
            <span class="era-tab-title">${era.tabTitle}</span>
          </button>
        `
        )
        .join("");

      const era = DATA.timeline[activeIdx];
      detailEl.innerHTML = `
        <div class="era-header">
          <h3 class="era-title">${era.fullTitle}</h3>
          <span class="era-year">${era.year}</span>
        </div>
        <p style="color: var(--text-secondary); font-size: 0.98rem;">${era.summary}</p>
        <div class="era-models-row">
          ${era.models.map((m) => `<span class="model-tag">${m}</span>`).join("")}
        </div>
        <div class="era-columns">
          <div class="era-box">
            <h4>🚀 Đột Phá Cốt Lõi &amp; Hệ Sinh Thái Mở Khóa</h4>
            <ul>
              ${era.breakthroughs.map((b) => `<li>${b}</li>`).join("")}
            </ul>
          </div>
          <div class="era-box">
            <h4>⚖️ Thách Thức Kỹ Thuật Kế Tiếp</h4>
            <ul>
              ${era.limitations.map((l) => `<li>${l}</li>`).join("")}
            </ul>
          </div>
        </div>
      `;

      tabsEl.querySelectorAll(".timeline-tab-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeIdx = Number(btn.dataset.idx);
          render();
        });
      });
    }

    render();
  }

  /* =========================================================
     6. APPLICATIONS EXPLORER & HOLOGRAPHIC MODAL
  ========================================================= */
  function initApplications() {
    const filtersEl = document.getElementById("categoryFilters");
    const searchInput = document.getElementById("appSearchInput");
    const gridEl = document.getElementById("appsGrid");
    const modal = document.getElementById("appModal");
    const modalBody = document.getElementById("modalBody");
    const modalCloseBtn = document.getElementById("modalCloseBtn");

    let activeCat = "all";
    let query = "";

    function renderFilters() {
      filtersEl.innerHTML = DATA.categories
        .map(
          (c) => `
          <button class="filter-btn ${c.id === activeCat ? "active" : ""}" data-cat="${c.id}" type="button">
            ${c.name}
          </button>
        `
        )
        .join("");

      filtersEl.querySelectorAll(".filter-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeCat = btn.dataset.cat;
          renderFilters();
          renderGrid();
        });
      });
    }

    function openAppModal(appId) {
      const app = DATA.applications.find((a) => a.id === appId);
      if (!app) return;

      modalBody.innerHTML = `
        <div style="display:flex; align-items:center; gap:14px; margin-bottom:14px;">
          <span class="app-icon-badge" style="font-size:1.65rem;">${app.icon}</span>
          <div>
            <span class="app-cat-tag">${app.categoryLabel}</span>
            <h2 id="modalTitle" style="font-size:1.45rem; font-weight:800; margin-top:5px;">${app.title}</h2>
          </div>
        </div>
        <p style="color:var(--text-secondary); margin-bottom:16px;">${app.shortDesc}</p>

        <div class="app-arch-line">
          <strong>Lõi Kiến trúc:</strong> ${app.archBadge} &nbsp;//&nbsp; <strong>Benchmark:</strong> ${app.metrics}
        </div>

        <h4 style="font-size:0.88rem; color:var(--accent-indigo); font-weight:800;">Chuỗi Pipeline Kỹ Thuật Đầu-Cuối:</h4>
        <div class="modal-pipeline">
          ${app.pipeline
            .map(
              (step, i) =>
                `<span class="modal-step-pill">0${i + 1}. ${step}${i < app.pipeline.length - 1 ? " →" : ""}</span>`
            )
            .join("")}
        </div>

        <div class="modal-grid-2">
          <div class="modal-info-box">
            <h4>📥 Dữ liệu Đầu vào Thực tế (Input)</h4>
            <p>${app.exampleInput}</p>
          </div>
          <div class="modal-info-box">
            <h4>📤 Kết xuất Hệ thống (Output)</h4>
            <p>${app.exampleOutput}</p>
          </div>
          <div class="modal-info-box">
            <h4>🌍 Triển khai Trong Thực Tiễn</h4>
            <ul>
              ${app.realWorld.map((r) => `<li>${r}</li>`).join("")}
            </ul>
          </div>
          <div class="modal-info-box">
            <h4>🛡️ Bài Toán Kỹ Thuật Trọng Điểm</h4>
            <ul>
              ${app.challenges.map((c) => `<li>${c}</li>`).join("")}
            </ul>
          </div>
        </div>
      `;

      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
    }

    function closeModal() {
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
    }

    modalCloseBtn.addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("open")) closeModal();
    });

    function renderGrid() {
      const q = query.trim().toLowerCase();
      const filtered = DATA.applications.filter((app) => {
        const matchCat = activeCat === "all" || app.category === activeCat;
        const haystack = `${app.title} ${app.shortDesc} ${app.archBadge} ${app.categoryLabel}`.toLowerCase();
        const matchQuery = !q || haystack.includes(q);
        return matchCat && matchQuery;
      });

      if (filtered.length === 0) {
        gridEl.innerHTML = `
          <div class="holo-panel" style="grid-column: 1 / -1; text-align:center; padding:42px; color:var(--text-secondary);">
            Không tìm thấy mô-đun khớp với từ khóa <strong>"${query}"</strong>. Hãy thử tìm: <em>GraphRAG, MoE, Agent, Y sinh, Code, Giọng nói</em>.
          </div>
        `;
        return;
      }

      gridEl.innerHTML = filtered
        .map(
          (app) => `
          <article class="app-card" tabindex="0" data-app-id="${app.id}" role="button" aria-label="Khám phá mô-đun ${app.title}">
            <span class="hud-corner tl"></span>
            <span class="hud-corner br"></span>
            <div>
              <div class="app-card-top">
                <span class="app-icon-badge" aria-hidden="true">${app.icon}</span>
                <span class="app-cat-tag">${app.categoryLabel}</span>
              </div>
              <h3>${app.title}</h3>
              <p>${app.shortDesc}</p>
              <div class="app-arch-line">${app.archBadge}</div>
            </div>
            <div class="app-card-footer">
              <span style="color:var(--text-muted); font-family:var(--font-mono); font-size:0.74rem;">${app.metrics.split(",")[0]}</span>
              <span class="app-Card-cta">Mở Hồ Sơ Kiến Trúc →</span>
            </div>
          </article>
        `
        )
        .join("");

      gridEl.querySelectorAll(".app-card").forEach((card) => {
        card.addEventListener("click", () => openAppModal(card.dataset.appId));
        card.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openAppModal(card.dataset.appId);
          }
        });
      });

      attach3DTilt(".app-card");
    }

    searchInput.addEventListener("input", (e) => {
      query = e.target.value;
      renderGrid();
    });

    renderFilters();
    renderGrid();
  }

  /* =========================================================
     7. INTERACTIVE SIMULATION LABS (4 ENGINES)
  ========================================================= */
  function initLabTabs() {
    const tabBtns = document.querySelectorAll(".lab-tab");
    const panels = document.querySelectorAll(".lab-panel");

    tabBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.dataset.lab;
        tabBtns.forEach((b) => {
          const isMatch = b === btn;
          b.classList.toggle("active", isMatch);
          b.setAttribute("aria-selected", String(isMatch));
        });
        panels.forEach((p) => {
          p.classList.toggle("active", p.id === `lab-${target}`);
        });

        if (target === "attention") {
          requestAnimationFrame(drawCurrentAttentionArcs);
        }
      });
    });
  }

  /* --- Lab 1: Subword Tokenizer & Tensor Explorer --- */
  function initTokenizerLab() {
    const input = document.getElementById("tokenizerInput");
    const metricsEl = document.getElementById("tokenMetrics");
    const visualEl = document.getElementById("tokensVisual");
    const vectorsEl = document.getElementById("tokensVectors");

    const LIGHT_PALETTE = [
      "rgba(79, 70, 229, 0.13)",
      "rgba(0, 150, 199, 0.14)",
      "rgba(5, 150, 105, 0.14)",
      "rgba(217, 119, 6, 0.15)",
      "rgba(124, 58, 237, 0.14)",
      "rgba(225, 29, 72, 0.12)"
    ];

    const SUBWORD_SPLITS = {
      transformer: ["Trans", "##former"],
      hallucination: ["hallucin", "##ation"],
      graphrag: ["Graph", "##RAG"],
      compute: ["Com", "##pute"],
      experts: ["Ex", "##perts"],
      mixture: ["Mix", "##ture"],
      embeddings: ["Embed", "##dings"],
      multimodal: ["Multi", "##modal"]
    };

    function deterministicHash(str) {
      let h = 2166136261;
      for (let i = 0; i < str.length; i++) {
        h ^= str.charCodeAt(i);
        h = Math.imul(h, 16777619);
      }
      return Math.abs(h);
    }

    function simulateSubwordTokenize(text) {
      if (!text.trim()) return [];
      const rawParts = text.match(/[\p{L}\p{N}]+|[^\s\p{L}\p{N}]/gu) || [];
      const tokens = [];

      rawParts.forEach((part) => {
        const lower = part.toLowerCase();
        if (SUBWORD_SPLITS[lower]) {
          SUBWORD_SPLITS[lower].forEach((sw) => tokens.push(sw));
        } else if (/^[a-zA-Z]{9,}$/.test(part)) {
          const mid = Math.ceil(part.length * 0.6);
          tokens.push(part.slice(0, mid));
          tokens.push("##" + part.slice(mid));
        } else {
          tokens.push(part);
        }
      });
      return tokens;
    }

    function renderTokenizer() {
      const text = input.value;
      const words = text.trim() ? text.trim().split(/\s+/).length : 0;
      const tokens = simulateSubwordTokenize(text);
      const ratio = words > 0 ? (tokens.length / words).toFixed(2) : "0.00";

      metricsEl.innerHTML = `
        <div class="metric-chip">Độ dài ký tự: <strong>${text.length}</strong></div>
        <div class="metric-chip">Từ đơn: <strong>${words}</strong></div>
        <div class="metric-chip">Subword Tokens: <strong>${tokens.length}</strong></div>
        <div class="metric-chip">Hệ số nén Từ vựng: <strong>${ratio} tok/từ</strong></div>
      `;

      visualEl.innerHTML = tokens
        .map((tok, i) => {
          const bg = LIGHT_PALETTE[i % LIGHT_PALETTE.length];
          return `<span class="tok-pill" style="background:${bg}">${tok.replace(/</g, "&lt;")}</span>`;
        })
        .join("");

      vectorsEl.innerHTML = tokens
        .slice(0, 18)
        .map((tok) => {
          const h = deterministicHash(tok);
          const tokenId = (h % 198000) + 1024;
          const dims = [0, 1, 2, 3, 4, 5, 6, 7].map((d) => {
            const val = (((h >> (d * 3)) & 255) / 127.5 - 1).toFixed(2);
            return Number(val);
          });
          const barsHtml = dims
            .map((v) => {
              const intensity = Math.min(1, Math.abs(v));
              const col =
                v >= 0
                  ? `rgba(79, 70, 229, ${(0.22 + intensity * 0.78).toFixed(2)})`
                  : `rgba(0, 150, 199, ${(0.22 + intensity * 0.78).toFixed(2)})`;
              return `<span class="vec-cell" title="dim: ${v}" style="background:${col}"></span>`;
            })
            .join("");

          return `
            <div class="vec-row">
              <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-weight:600;">"${tok.replace(/</g, "&lt;")}"</span>
              <span style="color:var(--accent-indigo); font-weight:700;">#${tokenId}</span>
              <div class="vec-bars">${barsHtml}</div>
            </div>
          `;
        })
        .join("");
    }

    document.querySelectorAll("[data-token-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        input.value = btn.dataset.tokenPreset;
        renderTokenizer();
      });
    });

    input.addEventListener("input", renderTokenizer);
    renderTokenizer();
  }

  /* --- Lab 2: Animated Photon Self-Attention Arcs --- */
  let currentAttExampleIdx = 0;
  let currentSelectedTokIdx = 6;

  function computeFallbackWeights(tokens, idx) {
    const raw = tokens.map((_, j) => {
      if (j === idx) return 0.35;
      const dist = Math.abs(idx - j);
      return 1 / (dist + 1.2);
    });
    const sum = raw.reduce((a, b) => a + b, 0);
    return raw.map((v) => v / sum);
  }

  function drawCurrentAttentionArcs() {
    const svg = document.getElementById("attentionSvg");
    const stage = document.getElementById("attentionStage");
    const row = document.getElementById("attentionTokensRow");
    if (!svg || !stage || !row) return;

    const ex = DATA.attentionExamples[currentAttExampleIdx];
    const weights = ex.weights[currentSelectedTokIdx] || computeFallbackWeights(ex.tokens, currentSelectedTokIdx);
    const tokenEls = row.querySelectorAll(".att-token");
    if (!tokenEls.length) return;

    const stageRect = stage.getBoundingClientRect();
    if (stageRect.width === 0) return;

    svg.setAttribute("width", stage.scrollWidth);
    svg.setAttribute("height", stage.clientHeight);

    const srcEl = tokenEls[currentSelectedTokIdx];
    if (!srcEl) return;
    const srcRect = srcEl.getBoundingClientRect();
    const x1 = srcRect.left - stageRect.left + stage.scrollLeft + srcRect.width / 2;
    const y1 = srcRect.top - stageRect.top;

    let defsHtml = `
      <defs>
        <linearGradient id="attGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#4f46e5" />
          <stop offset="100%" stop-color="#0096c7" />
        </linearGradient>
      </defs>
    `;

    let pathsHtml = "";
    tokenEls.forEach((el, j) => {
      const w = weights[j] || 0;
      if (w < 0.03) return;
      const dstRect = el.getBoundingClientRect();
      const x2 = dstRect.left - stageRect.left + stage.scrollLeft + dstRect.width / 2;
      const y2 = dstRect.top - stageRect.top;
      const midX = (x1 + x2) / 2;
      const arcHeight = Math.min(78, 24 + Math.abs(x2 - x1) * 0.15);
      const ctrlY = Math.max(10, y1 - arcHeight);
      const strokeW = (1.2 + w * 7.5).toFixed(1);
      const alpha = Math.min(0.95, 0.2 + w * 1.3).toFixed(2);

      // Base soft beam
      pathsHtml += `<path d="M ${x1} ${y1} Q ${midX} ${ctrlY} ${x2} ${y2}" fill="none" stroke="rgba(79, 70, 229, ${alpha})" stroke-width="${strokeW}" stroke-linecap="round" />`;

      // Animated high-energy photon stream for strong connections
      if (w >= 0.14) {
        pathsHtml += `<path class="att-beam-flow" d="M ${x1} ${y1} Q ${midX} ${ctrlY} ${x2} ${y2}" fill="none" stroke="#00b4d8" stroke-width="${Math.max(1.8, w * 4).toFixed(1)}" stroke-linecap="round" />`;
      }
    });

    svg.innerHTML = defsHtml + pathsHtml;
  }

  function initAttentionLab() {
    const selectorEl = document.getElementById("attentionSentenceSelector");
    const rowEl = document.getElementById("attentionTokensRow");
    const insightEl = document.getElementById("attentionInsightBox");

    function renderSelector() {
      selectorEl.innerHTML = DATA.attentionExamples
        .map(
          (ex, idx) => `
          <button class="chip-btn ${idx === currentAttExampleIdx ? "active" : ""}" data-att-idx="${idx}" type="button">
            ${ex.label}
          </button>
        `
        )
        .join("");

      selectorEl.querySelectorAll(".chip-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          currentAttExampleIdx = Number(btn.dataset.attIdx);
          currentSelectedTokIdx = DATA.attentionExamples[currentAttExampleIdx].focusIndex;
          renderSelector();
          renderTokens();
        });
      });
    }

    function renderTokens() {
      const ex = DATA.attentionExamples[currentAttExampleIdx];
      const weights = ex.weights[currentSelectedTokIdx] || computeFallbackWeights(ex.tokens, currentSelectedTokIdx);

      rowEl.innerHTML = ex.tokens
        .map((tok, j) => {
          const w = weights[j] || 0;
          const bgAlpha = (w * 0.34).toFixed(2);
          const isSelected = j === currentSelectedTokIdx;
          return `
            <div class="att-token ${isSelected ? "selected" : ""}" data-tok-idx="${j}" style="background: ${
            isSelected ? "#ffffff" : `rgba(79, 70, 229, ${bgAlpha})`
          }">
              <span>${tok}</span>
              <span class="att-weight-label">${(w * 100).toFixed(0)}%</span>
            </div>
          `;
        })
        .join("");

      insightEl.innerHTML = `<strong>Phân tích Cơ chế Chú ý:</strong> ${ex.insight}`;

      rowEl.querySelectorAll(".att-token").forEach((el) => {
        const activate = () => {
          currentSelectedTokIdx = Number(el.dataset.tokIdx);
          renderTokens();
        };
        el.addEventListener("mouseenter", activate);
        el.addEventListener("click", activate);
      });

      requestAnimationFrame(drawCurrentAttentionArcs);
    }

    window.addEventListener("resize", () => requestAnimationFrame(drawCurrentAttentionArcs));
    currentSelectedTokIdx = DATA.attentionExamples[0].focusIndex;
    renderSelector();
    renderTokens();
  }

  /* --- Lab 3: Sequential Animated Agentic RAG Simulator --- */
  function initRagLab() {
    const selectEl = document.getElementById("ragQuerySelect");
    const toggleEl = document.getElementById("ragEnableToggle");
    const modeTextEl = document.getElementById("ragModeText");
    const runBtn = document.getElementById("runRagBtn");
    const gridEl = document.getElementById("ragPipelineGrid");
    const stepperEl = document.getElementById("ragStageStepper");

    selectEl.innerHTML = DATA.ragScenarios
      .map((s, idx) => `<option value="${idx}">${s.question}</option>`)
      .join("");

    function updateStepperVisual(ragOn) {
      if (!stepperEl) return;
      const nodes = stepperEl.querySelectorAll(".rag-node");
      nodes.forEach((n, i) => {
        if (!ragOn && (i === 1 || i === 2)) {
          n.classList.remove("active");
          n.classList.add("bypassed");
        } else {
          n.classList.remove("bypassed");
          n.classList.add("active");
        }
      });
    }

    function renderRag(animateSequence) {
      const idx = Number(selectEl.value);
      const ragOn = toggleEl.checked;
      const sc = DATA.ragScenarios[idx];

      modeTextEl.textContent = ragOn
        ? "CHẾ ĐỘ: AGENTIC RAG ĐANG BẬT"
        : "CẢNH BÁO: ĐÃ TẮT TRUY XUẤT RAG";

      updateStepperVisual(ragOn);

      if (animateSequence && stepperEl) {
        const nodes = stepperEl.querySelectorAll(".rag-node");
        nodes.forEach((n) => (n.style.transform = "scale(0.95)"));
        nodes.forEach((n, i) => {
          setTimeout(() => {
            n.style.transform = "scale(1.06)";
            setTimeout(() => (n.style.transform = "scale(1)"), 180);
          }, i * 110);
        });
      }

      const chunksHtml = ragOn
        ? sc.chunks
            .map(
              (c) => `
              <div class="chunk-item ${c.matched ? "matched" : ""}">
                <div style="display:flex; justify-content:space-between; gap:8px; margin-bottom:4px;">
                  <strong>[${c.id}] ${c.title}</strong>
                  <span class="chunk-score">Score: ${c.score.toFixed(2)} ${c.matched ? "★ RERANK TOP" : ""}</span>
                </div>
                <div style="color:var(--text-secondary);">${c.text}</div>
              </div>
            `
            )
            .join("")
        : `<div class="chunk-item" style="color:var(--text-muted); text-align:center; padding:28px;">
             ⚠️ Đã ngắt kết nối Kho Vector &amp; Đồ thị Tri thức.<br/>Mô hình buộc phải tự phỏng đoán bằng xác suất nội tại.
           </div>`;

      gridEl.innerHTML = `
        <div class="rag-step-card">
          <h4>
            <span>Pha Truy Xuất &amp; Xếp Hạng Chéo (Hybrid + Rerank)</span>
            <span style="font-family:var(--font-mono); font-size:0.74rem; color:var(--accent-cyan);">
              ${ragOn ? "ACTIVE" : "OFFLINE"}
            </span>
          </h4>
          ${chunksHtml}
        </div>
        <div class="rag-step-card">
          <h4>
            <span>Pha Tổng Hợp Có Kiểm Chứng Nguồn</span>
            <span style="font-family:var(--font-mono); font-size:0.74rem; color:${
              ragOn ? "var(--accent-emerald)" : "var(--accent-rose)"
            };">
              ${ragOn ? "VERIFIED GROUNDING" : "HALLUCINATION RISK"}
            </span>
          </h4>
          <div class="rag-answer-box ${ragOn ? "" : "warning"}">
            ${ragOn ? sc.ragAnswer : sc.noRagAnswer}
          </div>
        </div>
      `;
    }

    toggleEl.addEventListener("change", () => renderRag(true));
    selectEl.addEventListener("change", () => renderRag(true));
    runBtn.addEventListener("click", () => renderRag(true));
    renderRag(false);
  }

  /* --- Lab 4: Multi-Task NER, Sentiment & Summarization --- */
  function initMultitaskLab() {
    const selectorEl = document.getElementById("multitaskSelector");
    const workspaceEl = document.getElementById("multitaskWorkspace");
    let activeIdx = 0;

    function render() {
      selectorEl.innerHTML = DATA.multitaskSamples
        .map(
          (s, idx) => `
          <button class="chip-btn ${idx === activeIdx ? "active" : ""}" data-mt-idx="${idx}" type="button">
            ${s.label}
          </button>
        `
        )
        .join("");

      const sample = DATA.multitaskSamples[activeIdx];

      workspaceEl.innerHTML = `
        <div>
          <h4 style="font-size:0.88rem; font-weight:800; color:var(--accent-indigo); margin-bottom:10px;">
            01 // Nhận diện Thực thể Định danh (NER — PER, ORG, LOC, TECH):
          </h4>
          <div class="ner-annotated-box">${sample.annotatedHtml}</div>

          <h4 style="font-size:0.88rem; font-weight:800; color:var(--accent-indigo); margin:18px 0 8px;">
            02 // Tóm tắt Điều hành Cô đọng (Abstractive Synthesis):
          </h4>
          <div class="ner-annotated-box" style="line-height:1.68; font-size:0.92rem;">
            ✨ ${sample.summary}
          </div>
        </div>

        <div class="rag-step-card">
          <h4>03 // Phân tích Cảm xúc theo Khía cạnh (ABSA)</h4>
          <p style="font-size:0.83rem; color:var(--text-secondary); margin-bottom:16px;">
            Mô hình tách bạch chính xác đánh giá khen – chê trên từng thuộc tính độc lập trong cùng một câu:
          </p>
          ${sample.sentiments
            .map(
              (st) => `
              <div class="sentiment-bar-row">
                <div class="sentiment-bar-label">
                  <strong>${st.aspect}</strong>
                  <span style="color:${st.color}; font-weight:700;">${st.label}</span>
                </div>
                <div class="sentiment-track">
                  <div class="sentiment-fill" style="width:${st.pct}%; background:${st.color};"></div>
                </div>
              </div>
            `
            )
            .join("")}
        </div>
      `;

      selectorEl.querySelectorAll(".chip-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeIdx = Number(btn.dataset.mtIdx);
          render();
        });
      });
    }

    render();
  }

  /* =========================================================
     8. ARCHITECTURE COMPARISON CARDS & QUIZ
  ========================================================= */
  function initArchitectures() {
    const gridEl = document.getElementById("archCardsGrid");
    gridEl.innerHTML = DATA.architectures
      .map(
        (a) => `
        <div class="arch-card">
          <span class="hud-corner tl"></span>
          <span class="hud-corner br"></span>
          <span class="arch-type-badge">${a.badge}</span>
          <h3>${a.title}</h3>
          <p>${a.desc}</p>
          <ul class="arch-meta-list">
            <li><strong>Thế hệ Tiêu biểu:</strong> ${a.models}</li>
            <li><strong>Tối ưu Nhất cho:</strong> ${a.bestFor}</li>
            <li><strong>Đánh đổi Kỹ thuật:</strong> ${a.tradeoff}</li>
          </ul>
        </div>
      `
      )
      .join("");

    attach3DTilt(".arch-card");
  }

  function initQuiz() {
    const container = document.getElementById("quizContainer");
    let qIdx = 0;
    let score = 0;
    let answered = false;
    let chosenIdx = -1;

    function render() {
      if (qIdx >= DATA.quiz.length) {
        const pct = Math.round((score / DATA.quiz.length) * 100);
        container.innerHTML = `
          <div style="text-align:center; padding:18px 0;">
            <div style="font-size:2.6rem; margin-bottom:10px;">🏆</div>
            <h3 style="font-size:1.5rem; font-weight:800; margin-bottom:8px;">Hoàn Tất Kiểm Định Hệ Thống!</h3>
            <p style="color:var(--text-secondary); margin-bottom:22px;">
              Điểm năng lực của bạn: <strong>${score} / ${DATA.quiz.length}</strong> (${pct}%).
            </p>
            <button class="btn btn-primary btn-glint" id="restartQuizBtn" type="button">Khởi Động Lại Bài Thử Thách</button>
          </div>
        `;
        document.getElementById("restartQuizBtn").addEventListener("click", () => {
          qIdx = 0;
          score = 0;
          answered = false;
          chosenIdx = -1;
          render();
        });
        return;
      }

      const q = DATA.quiz[qIdx];
      container.innerHTML = `
        <div class="quiz-progress">
          <span>NHIỆM VỤ 0${qIdx + 1} / 0${DATA.quiz.length}</span>
          <span>ĐIỂM TÍCH LŨY: ${score}</span>
        </div>
        <div class="quiz-question">${q.question}</div>
        <div class="quiz-options">
          ${q.options
            .map((opt, idx) => {
              let cls = "quiz-opt-btn";
              if (answered) {
                if (idx === q.correct) cls += " correct";
                else if (idx === chosenIdx) cls += " wrong";
              }
              return `<button class="${cls}" data-opt="${idx}" ${answered ? "disabled" : ""} type="button">${opt}</button>`;
            })
            .join("")}
        </div>
        ${
          answered
            ? `
          <div class="quiz-feedback">
            <strong>${chosenIdx === q.correct ? "✅ Chính xác tuyệt đối!" : "💡 Phân tích Kỹ thuật:"}</strong> ${q.explanation}
          </div>
          <button class="btn btn-primary btn-glint" id="nextQuizBtn" type="button">
            ${qIdx + 1 < DATA.quiz.length ? "Nhiệm vụ Tiếp theo →" : "Xem Báo Cáo Kết Quả"}
          </button>
        `
            : ""
        }
      `;

      if (!answered) {
        container.querySelectorAll(".quiz-opt-btn").forEach((btn) => {
          btn.addEventListener("click", () => {
            chosenIdx = Number(btn.dataset.opt);
            answered = true;
            if (chosenIdx === q.correct) score++;
            render();
          });
        });
      } else {
        document.getElementById("nextQuizBtn").addEventListener("click", () => {
          qIdx++;
          answered = false;
          chosenIdx = -1;
          render();
        });
      }
    }

    render();
  }

  /* =========================================================
     BOOT SEQUENCE
  ========================================================= */
  document.addEventListener("DOMContentLoaded", () => {
    initScrollReveal();
    initFullscreenVfxCanvas();
    init3DNeuralCore();
    initTimeline();
    initApplications();
    initLabTabs();
    initTokenizerLab();
    initAttentionLab();
    initRagLab();
    initMultitaskLab();
    initArchitectures();
    initQuiz();
    attach3DTilt(".tilt-card");
  });
})();
