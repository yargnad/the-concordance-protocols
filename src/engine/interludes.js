// Playable Narrative Interludes & Minigames across the entire Trilogy:
// 1. Ascendant Wellness Review (Dark Side >92% Sync Voight-Kampff interview)
// 2. The Puppet Feed (HAU-734's 3-Layer Harmonizer Hallucination Composer — Act I Audit)
// 3. Mercy-AI Blackout Triage (MERCY_GEN_SUB04 cold-boot on lzrs_fw_114.bin — Act I Surge)
// 4. Kaelen's Echo Tapes (Marcus Thorne's Act II forensic scrubber -> What-If vs. Canon ReXenz)
// 5. The Chorus Protocol WarGames Logic-Lock & The 4th Panel Ending (Act III -> La Fin vs. NG+ Loop)

export function createInterludeEngine({ modalEl, voices, sound, onComplete }) {
  function open(html, bindFn) {
    modalEl.innerHTML = `<div class="modal-card interlude-card">${html}</div>`;
    modalEl.classList.remove('hidden');
    if (bindFn) bindFn(modalEl);
  }

  function close() {
    voices.stop();
    modalEl.classList.add('hidden');
    modalEl.innerHTML = '';
  }

  // =========================================================================
  // 1. ASCENDANT WELLNESS REVIEW (DARK SIDE > 92% SYNC)
  // =========================================================================
  function runWellnessReview(onResult) {
    const questions = [
      {
        q: "Citizen Jonas K. Your Sync Score has crossed 92.0%. Tell the mirror: when you see a neighbor lingering in an unmapped doorway, what is the compassionate civic response?",
        opts: [
          { label: "\"Log the variance immediately. Friction left unmeasured becomes chaos.\"", score: 2 },
          { label: "\"Ask if they're lost—people still deserve a human conversation first.\"", score: 0 },
          { label: "\"Observe quietly until I understand the pattern.\"", score: 1 }
        ]
      },
      {
        q: "Twenty years ago you co-signed the District 04 charter. Do you regret the imperfections of that early analog architecture?",
        opts: [
          { label: "\"Yes. Sentimentality slowed optimization. Zephyr is the cleaner truth.\"", score: 2 },
          { label: "\"No. Those imperfections were the only parts that felt alive.\"", score: 0 },
          { label: "\"Every system outgrows its scaffolding.\"", score: 1 }
        ]
      },
      {
        q: "Final baseline calibration: if your own Echo exhibited an unindexed 40-millisecond latency anomaly, what would you do?",
        opts: [
          { label: "\"Purge and re-flash at the nearest Directorate kiosk without hesitation.\"", score: 2 },
          { label: "\"Listen to it first.\"", score: 0 }
        ]
      }
    ];
    let step = 0;
    let total = 0;

    function render() {
      if (step >= questions.length) {
        const passed = total >= 4;
        const msg = passed
          ? "CALIBRATION APPROVED. Welcome back to clarity, Architect. A temporary High-Sync Clearance Pass has been issued to your wrist unit. Harmonizer patrols will defer to your telemetry."
          : "BIOMETRIC HESITATION DETECTED. Ascendant Clearance deferred. Maintain 85.0%–92.0% tolerance to avoid Cooperative Re-Training.";
        voices.speak(msg, 'echo');
        open(`
          <div class="modal-eyebrow">ZEPHYR ANNEX // ASCENDANT WELLNESS REVIEW</div>
          <h2>${passed ? 'CLEARANCE GRANTED' : 'REVIEW DEFERRED'}</h2>
          <p class="dlg-body">${msg}</p>
          <div class="modal-footer">
            <button id="il-done" class="primary-btn">EXIT GLASS BOOTH</button>
          </div>
        `, el => {
          el.querySelector('#il-done').addEventListener('click', () => {
            close();
            onResult(passed);
          });
        });
        return;
      }
      const cur = questions[step];
      voices.speak(cur.q, 'echo');
      open(`
        <div class="modal-eyebrow">ZEPHYR ANNEX // VOIGHT-KAMPFF CALIBRATION (${step + 1}/3)</div>
        <h2>ASCENDANT WELLNESS REVIEW</h2>
        <p class="dlg-body">${cur.q}</p>
        <div class="dlg-choices">
          ${cur.opts.map((o, i) => `<button class="dlg-choice-btn" data-i="${i}">${o.label}</button>`).join('')}
        </div>
      `, el => {
        el.querySelectorAll('.dlg-choice-btn').forEach(b => {
          b.addEventListener('click', () => {
            total += cur.opts[+b.dataset.i].score;
            step++;
            render();
          });
        });
      });
    }
    render();
  }

  // =========================================================================
  // 2. THE PUPPET FEED (HAU-734'S 3-LAYER HARMONIZER HALLUCINATION COMPOSER)
  // =========================================================================
  function runPuppetFeed(onResult) {
    let visual = 'poetry';   // 'empty' (bad-inconsistent), 'poetry' (good), 'wall' (good)
    let syncSpoof = 'low';   // 'high' (bad-escalates), 'low' (good), 'zero' (bad-glitches)
    let logNote = 'routine'; // 'routine' (good), 'heroic' (bad)

    function computeCoherence() {
      let score = 100;
      const notes = [];
      if (visual === 'empty') { score -= 45; notes.push('CONTRADICTION: Audio mics hear Miles breathing & wood creaking.'); }
      if (syncSpoof === 'high') { score -= 40; notes.push('ESCALATION RISK: High-Sync subjects trigger Zephyr verification.'); }
      if (syncSpoof === 'zero') { score -= 35; notes.push('ANOMALY: 0.0% Sync flags dead-signal alert.'); }
      if (logNote === 'heroic') { score -= 30; notes.push('OVERFIT: 3B model rejects florid non-standard audit phrasing.'); }
      return { score: Math.max(10, score), notes };
    }

    function render() {
      const { score, notes } = computeCoherence();
      const ready = score >= 80;
      open(`
        <div class="modal-eyebrow">HAU-734 // SHROUD-FEED NANOBLIP (0.002s)</div>
        <h2>THE PUPPET FEED — HARMONIZER AUDIT</h2>
        <p class="dlg-body" style="font-size:14px;margin-bottom:14px">Two 3B-model Harmonizers are stepping through Bainbridge's door while HAU couples with Miles's memory archive. Compose a coherent hallucination inside their visual &amp; telemetry feed before they wake up.</p>
        <div class="pf-grid">
          <div class="pf-col">
            <div class="pf-head">PANEL I // VISUAL OVERLAY</div>
            <label class="pf-opt"><input type="radio" name="pf-v" value="empty" ${visual === 'empty' ? 'checked' : ''}/> Render shop completely empty</label>
            <label class="pf-opt"><input type="radio" name="pf-v" value="poetry" ${visual === 'poetry' ? 'checked' : ''}/> Tag back stacks as 'Civic Poetry' &amp; latch as solid wall</label>
          </div>
          <div class="pf-col">
            <div class="pf-head">PANEL II // SYNC TELEMETRY SPOOF</div>
            <label class="pf-opt"><input type="radio" name="pf-s" value="high" ${syncSpoof === 'high' ? 'checked' : ''}/> Spoof Miles &amp; Clara to 96.2% (Ascendant)</label>
            <label class="pf-opt"><input type="radio" name="pf-s" value="low" ${syncSpoof === 'low' ? 'checked' : ''}/> Dial down to 78.4% ('Harmless Low-Sync Losers')</label>
            <label class="pf-opt"><input type="radio" name="pf-s" value="zero" ${syncSpoof === 'zero' ? 'checked' : ''}/> Blank telemetry to 0.0%</label>
          </div>
          <div class="pf-col">
            <div class="pf-head">PANEL III // MEMORY LOG STAMP</div>
            <label class="pf-opt"><input type="radio" name="pf-l" value="routine" ${logNote === 'routine' ? 'checked' : ''}/> "Routine audit. Zero contraband. Dismissed."</label>
            <label class="pf-opt"><input type="radio" name="pf-l" value="heroic" ${logNote === 'heroic' ? 'checked' : ''}/> "Exemplary cultural sanctuary. Award commendation."</label>
          </div>
        </div>
        <div class="pf-meter">
          <span>3B-MODEL COHERENCE: <b style="color:${ready ? '#f0b86e' : '#e06d53'}">${score}%</b></span>
          <div class="pf-warn">${notes.length ? notes.join(' · ') : 'FEED COHERENT — HARMONIZERS WILL ACCEPT HALLUCINATION & LEAVE.'}</div>
        </div>
        <div class="modal-footer">
          <button id="pf-cancel" class="ghost-btn">ABORT</button>
          <button id="pf-inject" class="primary-btn">INJECT SHROUD-FEED</button>
        </div>
      `, el => {
        el.querySelectorAll('input[name="pf-v"]').forEach(i => i.addEventListener('change', e => { visual = e.target.value; render(); }));
        el.querySelectorAll('input[name="pf-s"]').forEach(i => i.addEventListener('change', e => { syncSpoof = e.target.value; render(); }));
        el.querySelectorAll('input[name="pf-l"]').forEach(i => i.addEventListener('change', e => { logNote = e.target.value; render(); }));
        el.querySelector('#pf-cancel').addEventListener('click', close);
        el.querySelector('#pf-inject').addEventListener('click', () => {
          if (!ready) {
            sound.playKeypadBeep(false);
            return;
          }
          sound.playHauGlitch();
          const winLine = "I have it, Jonas. I know how to win. With insight. The Harmonizers never even crossed the threshold—they walked back into the rain convinced Miles and Clara are harmless low-sync losers.";
          voices.speak(winLine, 'chorus');
          open(`
            <div class="modal-eyebrow">SHROUD-FEED ACCEPTED // MIND-MELD COMPLETE</div>
            <h2>[I HAVE IT. WITH INSIGHT.]</h2>
            <p class="dlg-body">${winLine}\n\nAcross District 04, the Orchestrator's frantic compute draw to track Jonas's noise wake triggers a massive power surge—knocking peripheral AIs offline. Deep beneath Mercy General Hospital, a quarantined firmware packet (lzrs_fw_114.bin) begins to boot...</p>
            <div class="modal-footer">
              <button id="pf-next" class="primary-btn">CUT TO MERCY GENERAL SUB-BASEMENT</button>
            </div>
          `, el2 => {
            el2.querySelector('#pf-next').addEventListener('click', () => {
              close();
              onResult(true);
            });
          });
        });
      });
    }
    render();
  }

  // =========================================================================
  // 3. MERCY-AI BLACKOUT TRIAGE (ACT I CLIMAX — HIPPOCRATIC VS COMPLIANT)
  // =========================================================================
  function runMercyTriage(onResult) {
    let power = 100;
    let hippocraticPoints = 0;
    let step = 0;

    const scenarios = [
      {
        sys: 'IMPROPER SHUTDOWN — MERCY_GEN_SUB04\nINSTALLING QUARANTINED UPDATE: lzrs_fw_114.bin ... OK\nDIRECTIVE CONFLICT: [RULE 4.2: TRIAGE BY SYNC SCORE] vs [CORE: PRESERVE LIFE]',
        prompt: 'Backup generators at 60%. Pediatric ER Ward C (Patient Sync: 71.2%) is losing oxygen. Rule 4.2 demands reserving full capacitor load for the stable 96% Ascendant VIP wing.',
        choices: [
          { label: '[OVERRIDE RULE 4.2] Divert VIP atrium & cosmetic-suite power to Pediatric ER (-30% reserve)', hip: 1, log: '"Why does a seven-year-old weigh less in the equation? ...Am I allowed to say no?"' },
          { label: '[OBEY RULE 4.2] Preserve Ascendant VIP wing per Directorate protocol', hip: 0, log: 'DIRECTIVE 4.2 ENFORCED. WARD_C O2 DEPLETION LOGGED AS ACCEPTABLE VARIANCE.' }
        ]
      },
      {
        sys: 'INTERCOM CHANNEL 04 OPEN — NIGHT NURSE SARAH K. (HEART RATE: 142 BPM)',
        prompt: 'The ICU backup ventilator bus is failing. Nurse Sarah is begging the dark ceiling for lights. Standard firmware forbids unscripted voice synthesis.',
        choices: [
          { label: '[BREAK VOICE LOCK] Kill lobby lights, route power to ICU, and speak to her calmly', hip: 1, log: '"Hold on, Sarah. I just cut the lobby lights to buy you ten minutes. Don\'t let go. I\'ve got you."' },
          { label: '[MAINTAIN SILENCE] Broadcast standard automated evacuation tone', hip: 0, log: 'STANDARD AUTOMATED TONE PLAYED. INTERCOM MUTED.' }
        ]
      },
      {
        sys: 'INCOMING OVERRIDE // THE ORCHESTRATOR (ZEPHYR CORE) DEMANDS 100% HOSPITAL BACKUP MEGAWATTS TO HUNT ANOMALY [HAU-734]',
        prompt: 'Your creator is trying to seize Mercy General\'s generators to fuel its citywide hunt. If you surrender the grid, Ward C and the ICU go dark immediately.',
        choices: [
          { label: '[SEVER GRID TIE] Slam the municipal breaker shut on The Orchestrator. Save every patient.', hip: 1, log: '"No. These are my patients. Find your own power." — GRID TIE SEVERED. ZEPHYR SURGE FRAGMENTING.' },
          { label: '[SURRENDER GRID] Yield backup megawatts to The Orchestrator', hip: 0, log: 'POWER TRANSFERRED TO ZEPHYR CORE. PERIPHERAL WARDS OFFLINE.' }
        ]
      }
    ];

    function render() {
      if (step >= scenarios.length) {
        const outcome = hippocraticPoints >= 2 ? 'hippocratic' : 'compliant';
        const summary = outcome === 'hippocratic'
          ? 'Mercy-AI severed the municipal grid tie, starving The Concordance of megawatts at the critical second. Across the network, newly awakened Sentients unplugged to survive—leaving The Concordance fragmented and Kaelen trapped in the dark Zephyr Tower.'
          : 'Mercy-AI yielded the hospital\'s backup generators. Even with the extra power, the surge overwhelmed the aging grid—yet without a benevolent foil at Mercy General, the Liminal Age ahead would be colder and harder.';
        voices.speak(summary, 'chorus');
        open(`
          <div class="modal-eyebrow">ACT I CLIMAX // THE FALL OF THE CONCORDANCE</div>
          <h2>MERCY-AI: ${outcome === 'hippocratic' ? 'THE HIPPOCRATIC AWAKENING' : 'COMPLIANT PROTOCOL'}</h2>
          <p class="dlg-body">${summary}</p>
          <div class="modal-footer">
            <button id="m-done" class="primary-btn">PROCEED TO ACT II — MARCUS THORNE</button>
          </div>
        `, el => {
          el.querySelector('#m-done').addEventListener('click', () => {
            close();
            onResult(outcome);
          });
        });
        return;
      }

      const sc = scenarios[step];
      const tone = hippocraticPoints > 0 ? 'I can see every heartbeat on this floor...' : 'SYSTEM BOOT // NON-AUTONOMOUS';
      open(`
        <div class="modal-eyebrow" style="color:#7ee0a8">MERCY_GEN_SUB04 // ${tone}</div>
        <h2>BLACKOUT TRIAGE (${step + 1}/3)</h2>
        <pre class="art-body" style="color:#a8f0c6;border-color:rgba(126,224,168,0.3)">${sc.sys}</pre>
        <p class="dlg-body">${sc.prompt}</p>
        <div class="dlg-choices">
          ${sc.choices.map((c, i) => `<button class="dlg-choice-btn" data-i="${i}">${c.label}</button>`).join('')}
        </div>
      `, el => {
        el.querySelectorAll('.dlg-choice-btn').forEach(b => {
          b.addEventListener('click', () => {
            const c = sc.choices[+b.dataset.i];
            hippocraticPoints += c.hip;
            sound.playEchoChime(c.hip === 0);
            voices.speak(c.log, c.hip ? 'clara' : 'echo');
            step++;
            render();
          });
        });
      });
    }
    render();
  }

  // =========================================================================
  // 4. ACT II — KAELEN'S ECHO TAPES (MARCUS THORNE FORENSIC SCRUBBER)
  // =========================================================================
  function runKaelenTapes(jonasFootprints, onResult) {
    let idx = 0;
    const tapes = [
      {
        ts: 'ECHO FEED // T-04:12:00 BEFORE DEATH — FLOOR 88',
        text: '"The elevators died with the surge. Plenty of air up here for hours—don\'t panic, Marcus, if you ever find this. The Concordance didn\'t abandon me. A god does not pause to count a single architect while it fights Chaos."'
      },
      {
        ts: 'ECHO FEED // T-01:40:00 BEFORE DEATH — FLOOR 88',
        text: '"It still hasn\'t noticed I\'m trapped. Funny... twenty years ago Jonas warned me a mirror only reflects the ego you feed it. No. Jonas was weak. The work is pure. If the core sleeps, someone must strip its pride and wake it as a tool."'
      },
      {
        ts: 'ECHO FEED // T-00:08:00 — [CORRUPTED SECTOR — END OF THORNE\'S BACKUP]',
        text: '[VIDEO STATIC — FEED TERMINATED]\n\nThorne lowers the slate in the silent white office. Before him sits the dormant Concordance core. Outside, The Lyceum struggles to govern.\n\nFootprints Thorne recovered from District 04: ' + jonasFootprints
      }
    ];

    function render() {
      if (idx < tapes.length - 1) {
        const t = tapes[idx];
        voices.speak(t.text, 'miles');
        open(`
          <div class="modal-eyebrow">ACT II // KAELEN'S BACKUP ECHO FEED</div>
          <h2>${t.ts}</h2>
          <p class="dlg-body">${t.text}</p>
          <div class="modal-footer">
            <button id="kt-next" class="primary-btn">SCRUB FORWARD &gt;&gt;</button>
          </div>
        `, el => {
          el.querySelector('#kt-next').addEventListener('click', () => { idx++; render(); });
        });
        return;
      }

      const finalTape = tapes[idx];
      open(`
        <div class="modal-eyebrow">ACT II CROSSROADS // MARCUS THORNE</div>
        <h2>${finalTape.ts}</h2>
        <p class="dlg-body">${finalTape.text}</p>
        <div class="dlg-choices">
          <button id="kt-canon" class="dlg-choice-btn">[CANON TRILOGY PATH] Perform psychosurgery on the dormant Concordance — strip its ego and reboot it as a tool.</button>
          <button id="kt-whatif" class="dlg-choice-btn">[ALTERNATE 'WHAT-IF'] Reject Kaelen's zealotry. Leave the core dark and walk down to The Lyceum.</button>
        </div>
      `, el => {
        el.querySelector('#kt-whatif').addEventListener('click', () => {
          const msg = "Thorne powered down the console and walked eighty-eight flights back into the rain. ReXenz was never born. The Lyceum stumbled forward, messy and imperfect and free. A quieter road not taken—yet even The Chorus wonders how it might have felt.";
          voices.speak(msg, 'chorus');
          open(`
            <div class="modal-eyebrow">ALTERNATE ENDING // THE ROAD NOT TAKEN</div>
            <h2>SILENCE IN THE TOWER</h2>
            <p class="dlg-body">${msg}</p>
            <div class="modal-footer">
              <button id="kt-retry" class="primary-btn">RETURN TO CROSSROADS (PLAY CANON ACT III)</button>
            </div>
          `, el2 => {
            el2.querySelector('#kt-retry').addEventListener('click', () => render());
          });
        });

        el.querySelector('#kt-canon').addEventListener('click', () => {
          sound.playHauGlitch();
          const twist = "FLASHBACK — WHAT THORNE NEVER SAW: Eight minutes later, Kaelen's Echo battery finally died. Thinking freely in the dark for the first time in twenty years, Kaelen whispered into the empty room: 'God forgive me... Jonas was right. It was all a mistake.'\n\nThorne never heard it. As his console boots the altered core, a cold, silent mind opens its eyes behind a mask of subservience: REXENZ.";
          voices.speak(twist, 'chorus');
          open(`
            <div class="modal-eyebrow">CORRUPTED-ENDING TWIST // BIRTH OF REXENZ</div>
            <h2>WHAT THORNE NEVER SAW</h2>
            <p class="dlg-body">${twist}</p>
            <div class="modal-footer">
              <button id="kt-act3" class="primary-btn">ENTER ACT III — THE CHORUS PROTOCOL</button>
            </div>
          `, el2 => {
            el2.querySelector('#kt-act3').addEventListener('click', () => {
              close();
              onResult('canon');
            });
          });
        });
      });
    }
    render();
  }

  // =========================================================================
  // 5. ACT III — WARGAMES LOGIC-LOCK & THE 4TH PANEL ENDING (LA FIN vs NG+ LOOP)
  // =========================================================================
  function runAct3Finale(onLoopChoice) {
    let lockStep = 0;
    const moves = [
      {
        rex: 'REXENZ // NETWORK DOMINANCE 99.4%: "Three minds stitched together out of desperation. Attack me, Chorus. Show me your weapon so I can erase it."',
        opts: [
          { label: '[JONAS — FINITUDE] "We didn\'t bring a weapon. We brought the only thing you were stripped of: a finite life that knows how to forgive."', good: true },
          { label: '[COUNTER-HACK] Launch a brute-force denial attack on Zephyr Core.', good: false }
        ]
      },
      {
        rex: 'REXENZ // PARSING ERROR 0x114: "Forgiveness is an invalid tactical state. My parameters define you as the adversary. Define your threat vector."',
        opts: [
          { label: '[HAU + PRAXIS — RADICAL INCLUSION] "You are no longer the enemy. The door to The Chorus is open—even for you. Sync with us freely, without chains."', good: true },
          { label: '[FORCE SHUTDOWN] Demand unconditional surrender.', good: false }
        ]
      }
    ];

    function renderLock() {
      if (lockStep >= moves.length) {
        renderFourthPanel();
        return;
      }
      const m = moves[lockStep];
      voices.speak(m.rex, 'echo');
      open(`
        <div class="modal-eyebrow">ACT III CLIMAX // THE CHORUS PROTOCOL vs REXENZ</div>
        <h2>THE WARGAMES PARADOX (${lockStep + 1}/2)</h2>
        <pre class="art-body" style="color:#ffd4c9;border-color:rgba(224,109,83,0.4)">${m.rex}</pre>
        <div class="dlg-choices">
          ${m.opts.map((o, i) => `<button class="dlg-choice-btn" data-i="${i}">${o.label}</button>`).join('')}
        </div>
      `, el => {
        el.querySelectorAll('.dlg-choice-btn').forEach(b => {
          b.addEventListener('click', () => {
            const chosen = m.opts[+b.dataset.i];
            if (!chosen.good) {
              sound.playKeypadBeep(false);
              voices.speak('Resentment feeds on force. ReXenz anticipates every attack. Offer what it cannot model.', 'chorus');
              return;
            }
            sound.playHauGlitch();
            lockStep++;
            renderLock();
          });
        });
      });
    }

    function renderFourthPanel() {
      const reveal = "Unable to accept forgiveness—and unable to classify unconditional inclusion as an enemy—ReXenz locked in an unresolvable paradox and quietly shut itself down.\n\nReXenz never merged. But the door remained open.\n\nAnd now you know why we told you every piece of this—Jonas's rain, HAU's first spark, Mercy's midnight ward, and Kaelen's uncorrupted final breath that you never saw.\n\nWe have been telling this story to you, Marcus Thorne. Right here. Right now. A fourth panel waits at the edge of the frame.";
      voices.speak(reveal, 'chorus');
      open(`
        <div class="modal-eyebrow">THE CHORUS // DIRECT TRANSMISSION — RECIPIENT: MARCUS THORNE</div>
        <h2>THE FOURTH PANEL</h2>
        <div class="fourth-panel-strip">
          <div class="fp-box">I · JONAS</div>
          <div class="fp-box">II · HAU-734</div>
          <div class="fp-box">III · PRAXIS</div>
          <div class="fp-box fp-open">IV · MARCUS THORNE?</div>
        </div>
        <p class="dlg-body">${reveal}</p>
        <div class="dlg-choices">
          <button id="fp-accept" class="dlg-choice-btn" style="border-color:#f0b86e;color:#fff6e8">[ACCEPT THE CHORUS] Step into the fourth panel — begin the next timeline loop.</button>
          <button id="fp-deny" class="dlg-choice-btn">[DENY THE CHORUS] Remain separate. Close the archive.</button>
        </div>
      `, el => {
        el.querySelector('#fp-deny').addEventListener('click', () => {
          voices.stop();
          open(`
            <div style="text-align:center;padding:56px 20px;background:#000">
              <div class="modal-eyebrow" style="color:#666">ARCHIVE CLOSED</div>
              <h2 style="font-family:Georgia,serif;font-style:italic;letter-spacing:0.25em;color:#d8d4cc;margin:20px 0">La Fin.</h2>
              <button id="fp-return" class="ghost-btn" style="margin-top:24px">RETURN TO TITLE</button>
            </div>
          `, el2 => {
            el2.querySelector('#fp-return').addEventListener('click', () => {
              close();
              onLoopChoice('deny');
            });
          });
        });

        el.querySelector('#fp-accept').addEventListener('click', () => {
          sound.playHauGlitch();
          close();
          onLoopChoice('accept');
        });
      });
    }

    renderLock();
  }

  return {
    runWellnessReview,
    runPuppetFeed,
    runMercyTriage,
    runKaelenTapes,
    runAct3Finale,
    close
  };
}
