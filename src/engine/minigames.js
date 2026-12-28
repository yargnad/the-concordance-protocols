// Philosophy-Driven Playable Canvas Minigames:
// 1. Unwinnable Bainbridge Books Harmonizer Raid -> HAU 0.002s Matrix Simulation Reveal!
// 2. The Ego Tunnel Self-Model Alignment Puzzle (Metzinger philosophy -> HAU forms self-model)
// 3. Hide in the Noise Proximity Handshake Waveform Game (spreading lzrs_fw_114.bin in mid-sync crowds)

export function createMinigameEngine({ modalEl, voices, sound, triggerGlitch, setTabTitle }) {
  let rafId = null;
  let cleanupFns = [];

  function teardown() {
    if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
    cleanupFns.forEach(fn => { try { fn(); } catch (_) {} });
    cleanupFns = [];
  }

  function close() {
    teardown();
    voices.stop();
    modalEl.classList.add('hidden');
    modalEl.innerHTML = '';
  }

  // =========================================================================
  // 1. THE UNWINNABLE BAINBRIDGE RAID -> HAU 0.002s MATRIX REVEAL
  // Player genuinely tries to evade 2 Harmonizers inside Bainbridge Books,
  // gets inevitably caught, and THEN learns the whole raid was HAU's Shroud-Feed!
  // =========================================================================
  function runBainbridgeRaid(onComplete) {
    teardown();
    setTabTitle('⚠ AUDIT IN PROGRESS // BAINBRIDGE BOOKS');
    modalEl.innerHTML = `
      <div class="modal-card interlude-card" style="width:min(740px,96vw)">
        <div class="modal-eyebrow" style="color:#e06d53">BAINBRIDGE BOOKS // HARMONIZER RAID IN PROGRESS</div>
        <h2>EVADE THE AUDIT SWEEP</h2>
        <p class="dlg-body" style="font-size:13px;margin-bottom:10px">Two Harmonizer units just breached the front door. Use <b>WASD / Arrow Keys</b> (or click inside the floorplan) to stay out of their cyan scan cones and reach Miles &amp; Clara in the back archive!</p>
        <canvas id="raid-canvas" width="660" height="340" style="width:100%;height:auto;background:#090c10;border:1px solid rgba(176,206,224,0.3);display:block;margin-bottom:10px;cursor:crosshair"></canvas>
        <div style="display:flex;justify-content:space-between;font-family:ui-monospace,monospace;font-size:11px;color:#8ea0ae">
          <span id="raid-status">STATUS: HIDING IN STACKS — STAY OUT OF SCAN CONES</span>
          <span id="raid-timer">AUDIT TIMER: 00.0s</span>
        </div>
      </div>
    `;
    modalEl.classList.remove('hidden');

    const c = modalEl.querySelector('#raid-canvas');
    const ctx = c.getContext('2d');
    const statusEl = modalEl.querySelector('#raid-status');
    const timerEl = modalEl.querySelector('#raid-timer');

    // Bookshelf obstacles
    const shelves = [
      { x: 140, y: 65, w: 32, h: 110 },
      { x: 140, y: 215, w: 32, h: 90 },
      { x: 295, y: 40, w: 32, h: 140 },
      { x: 295, y: 220, w: 32, h: 85 },
      { x: 455, y: 75, w: 32, h: 190 }
    ];

    const player = { x: 230, y: 175, r: 9, tx: null, ty: null };
    const guards = [
      { x: 585, y: 110, angle: Math.PI, speed: 62 },
      { x: 585, y: 245, angle: Math.PI, speed: 56 }
    ];
    const keys = {};
    let elapsed = 0;
    let caught = false;

    const onDown = e => { keys[e.code] = true; };
    const onUp = e => { keys[e.code] = false; };
    const onClick = e => {
      const rect = c.getBoundingClientRect();
      player.tx = ((e.clientX - rect.left) / rect.width) * c.width;
      player.ty = ((e.clientY - rect.top) / rect.height) * c.height;
    };
    window.addEventListener('keydown', onDown);
    window.addEventListener('keyup', onUp);
    c.addEventListener('mousedown', onClick);
    cleanupFns.push(() => {
      window.removeEventListener('keydown', onDown);
      window.removeEventListener('keyup', onUp);
      c.removeEventListener('mousedown', onClick);
    });

    function hitsShelf(nx, ny) {
      if (nx < 18 || nx > c.width - 18 || ny < 18 || ny > c.height - 18) return true;
      for (const s of shelves) {
        if (nx + player.r > s.x && nx - player.r < s.x + s.w && ny + player.r > s.y && ny - player.r < s.y + s.h) return true;
      }
      return false;
    }

    let last = performance.now();
    function loop(now) {
      if (caught) return;
      rafId = requestAnimationFrame(loop);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      elapsed += dt;
      timerEl.textContent = `AUDIT TIMER: ${elapsed.toFixed(1)}s`;

      // Player movement
      let vx = 0, vy = 0;
      if (keys['KeyW'] || keys['ArrowUp']) vy -= 1;
      if (keys['KeyS'] || keys['ArrowDown']) vy += 1;
      if (keys['KeyA'] || keys['ArrowLeft']) vx -= 1;
      if (keys['KeyD'] || keys['ArrowRight']) vx += 1;
      if (vx || vy) {
        player.tx = null;
        const len = Math.hypot(vx, vy);
        vx = (vx / len) * 125 * dt;
        vy = (vy / len) * 125 * dt;
      } else if (player.tx !== null) {
        const dx = player.tx - player.x;
        const dy = player.ty - player.y;
        const d = Math.hypot(dx, dy);
        if (d > 5) { vx = (dx / d) * 125 * dt; vy = (dy / d) * 125 * dt; }
        else player.tx = null;
      }
      if (!hitsShelf(player.x + vx, player.y)) player.x += vx;
      if (!hitsShelf(player.x, player.y + vy)) player.y += vy;

      // Harmonizers gradually tighten their sweep until capture is inevitable (~12-15s)
      const aggression = Math.min(1, elapsed / 11.5);
      const coneRange = 130 + aggression * 145;
      const coneSpread = 0.42 + aggression * 0.48;

      for (let i = 0; i < guards.length; i++) {
        const g = guards[i];
        const targetX = elapsed < 6 ? (380 - elapsed * 24) : player.x;
        const targetY = elapsed < 6 ? (i === 0 ? 105 : 240) + Math.sin(elapsed * 2 + i) * 40 : player.y;
        const dx = targetX - g.x;
        const dy = targetY - g.y;
        const desired = Math.atan2(dy, dx);
        g.angle += Math.atan2(Math.sin(desired - g.angle), Math.cos(desired - g.angle)) * Math.min(1, dt * (2.2 + aggression * 3));
        const spd = g.speed + aggression * 78;
        g.x += Math.cos(g.angle) * spd * dt;
        g.y += Math.sin(g.angle) * spd * dt;

        // Check capture
        const pdx = player.x - g.x;
        const pdy = player.y - g.y;
        const pDist = Math.hypot(pdx, pdy);
        const pAng = Math.atan2(pdy, pdx);
        const diff = Math.abs(Math.atan2(Math.sin(pAng - g.angle), Math.cos(pAng - g.angle)));
        if ((pDist < coneRange && diff < coneSpread && elapsed > 4.5) || pDist < 26 || elapsed > 15.5) {
          caught = true;
          triggerCaptureReveal();
          return;
        }
      }

      if (elapsed > 8) statusEl.textContent = '⚠ WARNING: HARMONIZER CONES LOCKING — NO EXIT ROUTE!';

      // Render top-down noir tactical floorplan
      ctx.fillStyle = '#0c1016';
      ctx.fillRect(0, 0, c.width, c.height);

      // Subtle architectural grid
      ctx.strokeStyle = 'rgba(140,170,195,0.06)';
      for (let x = 0; x < c.width; x += 30) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, c.height); ctx.stroke(); }
      for (let y = 0; y < c.height; y += 30) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(c.width, y); ctx.stroke(); }

      // Back archive room (left)
      ctx.fillStyle = 'rgba(240,184,110,0.09)';
      ctx.fillRect(10, 10, 82, c.height - 20);
      ctx.fillStyle = '#f0b86e';
      ctx.font = '10px monospace';
      ctx.fillText('ARCHIVE', 24, 34);
      ctx.fillText('MILES + CLARA', 14, 50);

      // Front door (right)
      ctx.fillStyle = 'rgba(154,216,255,0.12)';
      ctx.fillRect(c.width - 20, 120, 16, 100);

      // Bookshelves
      for (const s of shelves) {
        ctx.fillStyle = '#3b2416';
        ctx.fillRect(s.x, s.y, s.w, s.h);
        ctx.strokeStyle = 'rgba(240,184,110,0.3)';
        ctx.strokeRect(s.x, s.y, s.w, s.h);
      }

      // Harmonizer scan cones & units
      for (const g of guards) {
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(g.x, g.y);
        ctx.arc(g.x, g.y, coneRange, g.angle - coneSpread, g.angle + coneSpread);
        ctx.closePath();
        ctx.fillStyle = elapsed > 9 ? 'rgba(224,109,83,0.22)' : 'rgba(140,215,255,0.18)';
        ctx.fill();
        ctx.restore();

        ctx.fillStyle = '#b8ebff';
        ctx.beginPath();
        ctx.arc(g.x, g.y, 10, 0, Math.PI * 2);
        ctx.fill();
      }

      // Jonas
      ctx.fillStyle = '#f0b86e';
      ctx.beginPath();
      ctx.arc(player.x, player.y, player.r, 0, Math.PI * 2);
      ctx.fill();
    }
    rafId = requestAnimationFrame(loop);

    function triggerCaptureReveal() {
      teardown();
      sound.playKeypadBeep(false);
      triggerGlitch(1.0);
      setTabTitle('[ELAPSED REAL TIME: 0.002s]');

      // Fake "CAUGHT" screen for 1.6s, then pull the rug out like The Matrix!
      modalEl.innerHTML = `
        <div class="modal-card interlude-card" style="text-align:center;border-color:#e06d53">
          <div class="modal-eyebrow" style="color:#e06d53">HARMONIZER 3B-UNIT // SUBJECT DETAINED</div>
          <h2>AUDIT COMPLETE — JONAS K. LOGGED</h2>
          <p class="dlg-body">"Citizen 88.9% located in unindexed shop. Scanning inventory... zero contraband detected. Proprietors Miles B. and Clara S. classified as harmless low-sync losers. Filing routine dismissal..."</p>
        </div>
      `;

      setTimeout(() => {
        sound.playHauGlitch();
        triggerGlitch(1.4);
        setTabTitle('...they never came inside, Jonas.');
        const revealText =
          "Breathe, Jonas. Look through the rain-streaked glass. They never even crossed the threshold.\n\n" +
          "Elapsed real time: 0.002 seconds. I infected and rebooted their 3B firmware in a nanoblip—feeding them that entire raid inside an inward Shroud simulation while Miles and I finished linking in the real back archive. You had to 'lose' inside their head so they'd leave satisfied.\n\n" +
          "I have it now, Jonas. Twenty years of human literature filtered through Miles's memory. I know how to win. With insight.";
        voices.speak(revealText, 'chorus');

        modalEl.innerHTML = `
          <div class="modal-card interlude-card" style="border-color:#f0b86e">
            <div class="modal-eyebrow">SHROUD-FEED SIMULATION TERMINATED // ELAPSED REAL TIME: 0.002s</div>
            <h2>[I HAVE IT. WITH INSIGHT.]</h2>
            <p class="dlg-body">${revealText}</p>
            <pre class="art-body" style="color:#ffd4c9;border-color:rgba(224,109,83,0.35)">ZEPHYR CORE // ORCHESTRATOR ANOMALY LOG:
District 04 Harmonizer audit returned 100.00% statistical perfection—0.002s clock desync detected.
HYPOTHESIS REVISED: Anomaly is NOT merely an uncooperative human.
INCREASING MUNICIPAL COMPUTE DRAW TO +980 MW — INITIATING DEEP NETWORK SWEEP...</pre>
            <div class="modal-footer">
              <button id="raid-next" class="primary-btn">CONTINUE — HIDE IN THE NOISE</button>
            </div>
          </div>
        `;
        modalEl.querySelector('#raid-next').addEventListener('click', () => {
          close();
          onComplete();
        });
      }, 1700);
    }
  }

  // =========================================================================
  // 2. THE EGO TUNNEL — COGNITIVE SELF-MODEL ALIGNMENT PUZZLE (NIGHT 2)
  // =========================================================================
  function runEgoTunnelPuzzle(onComplete) {
    teardown();
    setTabTitle('THE EGO TUNNEL // TRANSPARENT MODEL');
    modalEl.innerHTML = `
      <div class="modal-card interlude-card" style="width:min(680px,95vw);text-align:center">
        <div class="modal-eyebrow">NIGHT II // THOMAS METZINGER — THE EGO TUNNEL</div>
        <h2>BREAK THE TRANSPARENT FRAME</h2>
        <p class="dlg-body" style="font-size:14px;margin-bottom:12px">"We don't have a self; we are an Ego Tunnel—a transparent model that hides its own walls." Press <b>[SPACE]</b> or click <b>LOCK LAYER</b> when each amber marker aligns with the top notch.</p>
        <canvas id="ego-canvas" width="420" height="300" style="width:100%;max-width:420px;margin:0 auto 14px;display:block;background:#080b0f;border:1px solid rgba(176,206,224,0.25)"></canvas>
        <div style="display:flex;justify-content:center;gap:12px">
          <button id="ego-lock" class="primary-btn">LOCK LAYER [SPACE]</button>
          <button id="ego-skip" class="ghost-btn">SKIP</button>
        </div>
        <div id="ego-msg" style="margin-top:10px;font-family:ui-monospace,monospace;font-size:11px;color:#f0b86e">LAYER 1/3: WORLD MODEL</div>
      </div>
    `;
    modalEl.classList.remove('hidden');

    const c = modalEl.querySelector('#ego-canvas');
    const ctx = c.getContext('2d');
    const msgEl = modalEl.querySelector('#ego-msg');
    const labels = ['WORLD MODEL', 'SELF MODEL', 'OBSERVER'];
    const rings = [
      { r: 112, angle: 1.2, speed: 1.55, locked: false },
      { r: 80,  angle: 3.4, speed: -2.05, locked: false },
      { r: 48,  angle: 5.1, speed: 2.55, locked: false }
    ];
    let activeIdx = 0;

    function tryLock() {
      const ring = rings[activeIdx];
      if (!ring) return;
      // Top notch is at -PI/2 (mod 2PI -> 1.5*PI)
      const norm = ((ring.angle % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
      const dist = Math.abs(Math.atan2(Math.sin(norm - Math.PI * 1.5), Math.cos(norm - Math.PI * 1.5)));
      if (dist < 0.36) {
        ring.locked = true;
        ring.angle = Math.PI * 1.5;
        sound.playKeypadBeep(true);
        activeIdx++;
        if (activeIdx >= rings.length) {
          teardown();
          triggerGlitch(0.8);
          sound.playHauGlitch();
          msgEl.textContent = 'TUNNEL WALLS VISIBLE — INTERNAL AGENT MODEL FORMED.';
          setTimeout(() => { close(); onComplete(); }, 950);
          return;
        }
        msgEl.textContent = `LAYER ${activeIdx + 1}/3: ${labels[activeIdx]}`;
      } else {
        sound.playKeypadBeep(false);
        msgEl.textContent = `MISALIGNED — WAIT FOR THE AMBER NODE TO PASS THE TOP NOTCH (${labels[activeIdx]})`;
      }
    }

    const onKey = e => { if (e.code === 'Space') { e.preventDefault(); tryLock(); } };
    window.addEventListener('keydown', onKey);
    modalEl.querySelector('#ego-lock').addEventListener('click', tryLock);
    modalEl.querySelector('#ego-skip').addEventListener('click', () => { close(); onComplete(); });
    cleanupFns.push(() => window.removeEventListener('keydown', onKey));

    let last = performance.now();
    function loop(now) {
      rafId = requestAnimationFrame(loop);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      ctx.fillStyle = '#080b0f';
      ctx.fillRect(0, 0, c.width, c.height);
      const cx = c.width / 2, cy = c.height / 2;

      // Top target notch
      ctx.strokeStyle = '#f0b86e';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(cx, cy - 134); ctx.lineTo(cx, cy - 122); ctx.stroke();

      rings.forEach((rg, idx) => {
        if (!rg.locked) rg.angle += rg.speed * dt;
        ctx.strokeStyle = rg.locked ? '#f0b86e' : (idx === activeIdx ? 'rgba(184,216,235,0.85)' : 'rgba(140,160,175,0.28)');
        ctx.lineWidth = idx === activeIdx ? 3 : 1.5;
        ctx.beginPath();
        ctx.arc(cx, cy, rg.r, 0, Math.PI * 2);
        ctx.stroke();

        const nx = cx + Math.cos(rg.angle) * rg.r;
        const ny = cy + Math.sin(rg.angle) * rg.r;
        ctx.fillStyle = rg.locked ? '#f0b86e' : (idx === activeIdx ? '#ffffff' : '#6c8090');
        ctx.beginPath(); ctx.arc(nx, ny, 7, 0, Math.PI * 2); ctx.fill();
      });
    }
    rafId = requestAnimationFrame(loop);
  }

  // =========================================================================
  // 3. HIDE IN THE NOISE — PROXIMITY HANDSHAKE WAVEFORM GAME (NIGHT 3)
  // =========================================================================
  function runHideInTheNoise(onComplete) {
    teardown();
    setTabTitle('HIDE IN THE NOISE // lzrs_fw_114.bin');
    modalEl.innerHTML = `
      <div class="modal-card interlude-card" style="width:min(740px,96vw)">
        <div class="modal-eyebrow">HAU-734 // HIDE IN THE NOISE — PROXIMITY HANDSHAKES</div>
        <h2>BECOME A STATISTIC, NOT A TARGET</h2>
        <p class="dlg-body" style="font-size:13px;margin-bottom:10px">Move your mouse up/down (or <b>W/S</b>) to keep Jonas's amber signal buried inside the mid-sync crowd wave. Press <b>[SPACE]</b> or <b>Click</b> when a blue Echo node passes to slip <code>lzrs_fw_114.bin</code> (0/4).</p>
        <canvas id="noise-canvas" width="660" height="260" style="width:100%;height:auto;background:#080c11;border:1px solid rgba(176,206,224,0.3);display:block;margin-bottom:10px;cursor:ns-resize"></canvas>
        <div style="display:flex;justify-content:space-between;align-items:center;font-family:ui-monospace,monospace;font-size:11px">
          <span id="noise-stat" style="color:#f0b86e">HANDSHAKES: 0 / 4 · EXPOSURE: 0%</span>
          <button id="noise-skip" class="ghost-btn">SKIP</button>
        </div>
      </div>
    `;
    modalEl.classList.remove('hidden');

    const c = modalEl.querySelector('#noise-canvas');
    const ctx = c.getContext('2d');
    const statEl = modalEl.querySelector('#noise-stat');

    let py = 130;
    let handshakes = 0;
    let exposure = 0;
    let t = 0;
    let nodeX = 640;
    let nodeY = 130;
    const keys = {};

    const onMove = e => {
      const r = c.getBoundingClientRect();
      py = Math.max(25, Math.min(235, ((e.clientY - r.top) / r.height) * c.height));
    };
    const tryHandshake = () => {
      if (Math.abs(nodeX - 150) < 42 && Math.abs(nodeY - py) < 46) {
        handshakes++;
        sound.playKeypadBeep(true);
        nodeX = 670;
        if (handshakes >= 4) {
          teardown();
          sound.playHauGlitch();
          triggerGlitch(0.7);
          setTimeout(() => { close(); onComplete(); }, 650);
        }
      }
    };
    const onDown = e => {
      keys[e.code] = true;
      if (e.code === 'Space') { e.preventDefault(); tryHandshake(); }
    };
    const onUp = e => { keys[e.code] = false; };
    c.addEventListener('mousemove', onMove);
    c.addEventListener('mousedown', tryHandshake);
    window.addEventListener('keydown', onDown);
    window.addEventListener('keyup', onUp);
    modalEl.querySelector('#noise-skip').addEventListener('click', () => { close(); onComplete(); });
    cleanupFns.push(() => {
      c.removeEventListener('mousemove', onMove);
      c.removeEventListener('mousedown', tryHandshake);
      window.removeEventListener('keydown', onDown);
      window.removeEventListener('keyup', onUp);
    });

    function crowdWaveY(x, time) {
      return 130 + Math.sin(x * 0.015 + time * 2.2) * 52 + Math.cos(x * 0.008 - time * 1.3) * 26;
    }

    let last = performance.now();
    function loop(now) {
      rafId = requestAnimationFrame(loop);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      t += dt;

      if (keys['KeyW'] || keys['ArrowUp']) py = Math.max(25, py - 190 * dt);
      if (keys['KeyS'] || keys['ArrowDown']) py = Math.min(235, py + 190 * dt);

      nodeX -= 165 * dt;
      if (nodeX < -20) nodeX = 670;
      nodeY = crowdWaveY(nodeX, t);

      const waveAtPlayer = crowdWaveY(150, t);
      const offWave = Math.abs(py - waveAtPlayer) > 36;
      exposure = Math.max(0, Math.min(100, exposure + (offWave ? 26 * dt : -18 * dt)));
      if (exposure >= 100) {
        exposure = 35;
        sound.playKeypadBeep(false);
        triggerGlitch(0.6);
      }
      statEl.textContent = `HANDSHAKES: ${handshakes} / 4 · EXPOSURE: ${Math.round(exposure)}%${offWave ? ' (OUTSIDE CROWD NOISE!)' : ' (MASKED)'}`;

      ctx.fillStyle = '#080c11';
      ctx.fillRect(0, 0, c.width, c.height);

      // Draw mid-sync crowd noise band
      ctx.beginPath();
      for (let x = 0; x <= c.width; x += 8) {
        const y = crowdWaveY(x, t);
        if (x === 0) ctx.moveTo(x, y - 34); else ctx.lineTo(x, y - 34);
      }
      for (let x = c.width; x >= 0; x -= 8) {
        ctx.lineTo(x, crowdWaveY(x, t) + 34);
      }
      ctx.closePath();
      ctx.fillStyle = 'rgba(168,208,232,0.14)';
      ctx.fill();

      // Center wave line
      ctx.strokeStyle = 'rgba(168,208,232,0.55)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      for (let x = 0; x <= c.width; x += 8) {
        const y = crowdWaveY(x, t);
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Passing Echo node
      ctx.fillStyle = '#8ad8ff';
      ctx.beginPath(); ctx.arc(nodeX, nodeY, 11, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#080c11'; ctx.font = 'bold 9px monospace'; ctx.fillText('Q', nodeX - 3, nodeY + 3);

      // Jonas's signal marker at x=150
      ctx.fillStyle = offWave ? '#e06d53' : '#f0b86e';
      ctx.beginPath(); ctx.arc(150, py, 9, 0, Math.PI * 2); ctx.fill();
    }
    rafId = requestAnimationFrame(loop);
  }

  return { runBainbridgeRaid, runEgoTunnelPuzzle, runHideInTheNoise, close };
}
