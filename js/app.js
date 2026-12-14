(function () {
  "use strict";

  // ---------- library: several books, each with its own parts ----------
  const BOOKS = window.BOOKS || [{ id: "ramayana", title: "రామాయణం", titleEn: "Ramayana", emoji: "🏹", status: "live" }];
  const ALL = (window.STORIES || []).map((s) => Object.assign({ bookId: "ramayana" }, s));
  const ALL_ROAD = (window.ROADMAP || []).map((r) => Object.assign({ bookId: "ramayana" }, r));
  let BOOK = null, STORIES = [], UPCOMING = [];
  function useBook(id) {
    BOOK = BOOKS.find((b) => b.id === id);
    STORIES = ALL.filter((s) => s.bookId === id).sort((a, b) => a.id - b.id);
    // Show only the next unwritten part from the roadmap as "coming soon".
    UPCOMING = ALL_ROAD.filter((r) => r.bookId === id && !STORIES.some((s) => s.id === r.id)).slice(0, 1);
  }
  const isLive = (id) => ALL.some((s) => s.bookId === id);
  // Ramayana progress keeps its old plain ids so saved progress carries over.
  const doneKey = (bookId, id) => (bookId === "ramayana" ? id : `${bookId}:${id}`);
  const kandaOf = (s) => (s.book || "").split("·").pop().trim();
  const TABS = [
    { id: "listen", ico: "🎧", label: "వినండి" },
    { id: "little", ico: "👧", label: "3 ఏళ్ళు" },
    { id: "big", ico: "📖", label: "8 ఏళ్ళు" },
    { id: "india", ico: "🗺️", label: "భారతదేశం" },
    { id: "activity", ico: "🎨", label: "ఆటలు" }
  ];
  const STORE_KEY = "ramayana-kathalu";

  const $ = (sel, root = document) => root.querySelector(sel);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // ---------- saved progress ----------
  function loadSaved() {
    try { return JSON.parse(localStorage.getItem(STORE_KEY)) || {}; } catch { return {}; }
  }
  function save(patch) {
    const s = Object.assign(loadSaved(), patch);
    try { localStorage.setItem(STORE_KEY, JSON.stringify(s)); } catch { /* private mode */ }
    return s;
  }

  // ---------- routing: #b=ramayana&p=1&t=listen (#b=home for the library) ----------
  function savedPart(b) {
    const saved = loadSaved();
    return (saved.parts && saved.parts[b]) || (b === "ramayana" ? saved.part : null);
  }
  function readHash() {
    const h = new URLSearchParams(location.hash.slice(1));
    // Old links (#p=3&t=…) belong to the Ramayana; an empty hash opens the library.
    let b = h.get("b") || (h.get("p") ? "ramayana" : "home");
    if (b !== "home" && !isLive(b)) b = "home";
    if (b === "home") return { b, p: null, t: null };
    const list = ALL.filter((s) => s.bookId === b);
    let p = parseInt(h.get("p") || savedPart(b) || "1", 10);
    if (!list.some((s) => s.id === p)) p = Math.min(...list.map((s) => s.id));
    let t = h.get("t") || "listen";
    if (!TABS.some((x) => x.id === t)) t = "listen";
    return { b, p, t };
  }
  function go(p, t) {
    location.hash = `b=${BOOK.id}&p=${p}&t=${t}`;
  }
  function goBook(b) {
    location.hash = `b=${b}&p=${savedPart(b) || 1}&t=listen`;
  }

  // ---------- speech ----------
  const synth = window.speechSynthesis;
  let voices = [];
  let speaking = null; // { lang, queue, idx, paused }
  let rate = parseFloat(loadSaved().rate || "0.9");

  function refreshVoices() {
    voices = synth ? synth.getVoices() : [];
    updateVoiceNote();
  }
  if (synth) {
    refreshVoices();
    synth.addEventListener && synth.addEventListener("voiceschanged", refreshVoices);
  }
  function voiceFor(lang) {
    if (synth && !voices.length) voices = synth.getVoices();
    if (lang === "te") {
      return voices.find((x) => x.lang && x.lang.replace("_", "-").toLowerCase().startsWith("te")) ||
        voices.find((x) => /telugu/i.test(x.name)) || null;
    }
    for (const code of ["en-IN", "en-US", "en-GB", "en"]) {
      const v = voices.find((x) => x.lang && x.lang.replace("_", "-").toLowerCase().startsWith(code.toLowerCase()));
      if (v) return v;
    }
    return null;
  }
  const isEdge = /Edg\//.test(navigator.userAgent);
  const isWindows = /Windows/.test(navigator.userAgent);
  const isIOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  function noTeluguHelp() {
    if (isWindows && !isEdge) return "This browser has no Telugu voice. On Windows, open this page in Microsoft Edge (it has Telugu voices built in), or tap \"Listen in English\". You can also use 📖 storyteller mode and read it yourself.";
    if (isWindows) return "No Telugu voice found. In Edge, Telugu voices are online voices, so check your internet connection and reload. Or tap \"Listen in English\".";
    if (isIOS) return "iPhone and iPad don't have a Telugu read-aloud voice, so Telugu can't be read out on this device yet. Tap \"Listen in English\" (turn off the silent switch on the side of the iPhone first), or use 📖 storyteller mode and read it to the kids.";
    return "No Telugu voice found on this device. On Android, install Telugu in Settings → Text-to-speech (Google). On iPhone/iPad, Telugu read-aloud isn't available yet. Tap \"Listen in English\", or use 📖 storyteller mode.";
  }
  function showSoundProblem(msg) {
    const note = $("#voice-note");
    if (!note) { alert(msg); return; }
    note.textContent = "🔇 " + msg;
    note.classList.add("warn");
    note.scrollIntoView({ behavior: "smooth", block: "center" });
  }
  // Chrome stops long speech after ~15s and can get stuck; nudging it with resume() keeps it alive.
  let keepAlive = null;
  function startKeepAlive() {
    clearInterval(keepAlive);
    keepAlive = setInterval(() => {
      if (!speaking) { clearInterval(keepAlive); return; }
      if (!speaking.paused && synth.speaking) synth.resume();
    }, 8000);
  }
  function speakable(text) {
    return text.replace(/\[[^\]]*\]/g, " ").replace(/[“”"]/g, "").replace(/\s+/g, " ").trim();
  }
  // ---------- recorded Telugu audio (works on every device, including iPhone) ----------
  const player = typeof Audio !== "undefined" ? new Audio() : null;
  if (player) player.preload = "auto";
  const pad2 = (n) => String(n).padStart(2, "0");
  function recordedTe(story) {
    if (!player || !BOOK || !story) return null;
    const hashes = window.AUDIO_TE && window.AUDIO_TE[`${BOOK.id}:${story.id}`];
    return hashes && hashes.length === story.listen.te.length ? hashes : null;
  }
  function startRecorded(story, hashes) {
    speaking = { lang: "te", audio: true, hashes, story, idx: 0, paused: false };
    playPara();
    updatePlayer();
    const started = speaking;
    setTimeout(() => {
      if (speaking === started && speaking && !speaking.started) {
        stopSpeech();
        showSoundProblem("The Telugu audio didn't start. Check the internet connection and the volume (on iPhone, turn off the silent switch), then try again.");
      }
    }, 12000);
  }
  function playPara() {
    if (!speaking || !speaking.audio) return;
    const run = speaking;
    const i = run.idx;
    if (i >= run.hashes.length) { stopSpeech(); markDone(run.story.id); return; }
    player.onplaying = () => {
      if (speaking !== run) return;
      run.started = true;
      const note = $("#voice-note");
      if (note && note.classList.contains("warn")) { note.classList.remove("warn"); updateVoiceNote(); }
      highlight("te", i);
    };
    player.onended = () => {
      if (speaking !== run) return;
      run.idx += 1;
      setTimeout(playPara, 350);
    };
    player.onerror = () => {
      if (speaking !== run) return;
      stopSpeech();
      showSoundProblem("Couldn't load the Telugu audio. Check the internet connection and try again.");
    };
    player.src = `audio/${BOOK.id}/${pad2(run.story.id)}/${pad2(i + 1)}.mp3?h=${run.hashes[i]}`;
    player.playbackRate = rate / 0.9;
    const pr = player.play();
    if (pr && pr.catch) pr.catch((e) => {
      if (speaking !== run || (e && e.name === "AbortError")) return;
      stopSpeech();
      showSoundProblem("The browser blocked the audio. Tap the Telugu button again (on iPhone, turn off the silent switch).");
    });
  }

  // Split a paragraph into shorter sentences: some browsers stop long utterances early.
  function sentences(text) {
    const parts = text.split(/(?<=[.!?।…])\s+/).filter(Boolean);
    return parts.length ? parts : [text];
  }

  function stopSpeech() {
    if (synth) synth.cancel();
    if (player && speaking && speaking.audio) { player.onended = player.onerror = player.onplaying = null; player.pause(); }
    clearInterval(keepAlive);
    speaking = null;
    document.querySelectorAll(".story p.now").forEach((el) => el.classList.remove("now"));
    updatePlayer();
  }

  function startSpeech(lang) {
    stopSpeech();
    if (lang === "te") {
      const hashes = recordedTe(current());
      if (hashes) { startRecorded(current(), hashes); return; }
    }
    if (!synth) { showSoundProblem("This browser can't read aloud. Try Chrome or Edge, or use 📖 storyteller mode."); return; }
    if (lang === "te" && !voiceFor("te")) { showSoundProblem(noTeluguHelp()); return; }
    const story = current();
    const paras = lang === "te" ? story.listen.te : story.listen.en;
    const queue = [];
    paras.forEach((para, pi) => {
      sentences(speakable(para)).forEach((s) => queue.push({ text: s, pi }));
    });
    speaking = { lang, queue, idx: 0, paused: false };
    if (lang === "en") showEnglish(true);
    startKeepAlive();
    speakNext();
    updatePlayer();
    // If nothing starts within a few seconds, say so instead of staying silent.
    const started = speaking;
    setTimeout(() => {
      if (speaking === started && speaking && !speaking.started) {
        stopSpeech();
        showSoundProblem(lang === "te" ? noTeluguHelp()
          : (isIOS ? "The iPhone didn't start speaking. Turn off the silent switch on the side of the iPhone, turn the volume up, and try again." : "The device didn't start speaking. Check the volume and that the tab isn't muted, then try again. Restarting the browser can help too."));
      }
    }, 4000);
  }

  function speakNext() {
    if (!speaking) return;
    const item = speaking.queue[speaking.idx];
    if (!item) { stopSpeech(); markDone(current().id); return; }
    const u = new SpeechSynthesisUtterance(item.text);
    const v = voiceFor(speaking.lang);
    u.lang = speaking.lang === "te" ? "te-IN" : (v ? v.lang : "en-US");
    if (v) u.voice = v;
    u.rate = rate;
    u.onstart = () => {
      if (speaking) speaking.started = true;
      const note = $("#voice-note");
      if (note && note.classList.contains("warn")) { note.classList.remove("warn"); updateVoiceNote(); }
      highlight(speaking && speaking.lang, item.pi);
    };
    u.onend = () => {
      if (!speaking) return;
      speaking.idx += 1;
      // a short breath between paragraphs
      const nextItem = speaking.queue[speaking.idx];
      const gap = nextItem && nextItem.pi !== item.pi ? 450 : 120;
      setTimeout(speakNext, gap);
    };
    u.onerror = (e) => {
      if (e.error === "interrupted" || e.error === "canceled") return;
      const lang = speaking && speaking.lang;
      stopSpeech();
      showSoundProblem(e.error === "language-unavailable" || e.error === "voice-unavailable" || lang === "te"
        ? noTeluguHelp()
        : "Read-aloud stopped with an error (" + e.error + "). Please try again.");
    };
    synth.speak(u);
  }

  function togglePause() {
    if (speaking && speaking.audio) {
      if (speaking.paused) { player.play(); speaking.paused = false; }
      else { player.pause(); speaking.paused = true; }
      updatePlayer();
      return;
    }
    if (!synth || !speaking) return;
    if (speaking.paused) { synth.resume(); speaking.paused = false; }
    else { synth.pause(); speaking.paused = true; }
    updatePlayer();
  }

  function highlight(lang, pi) {
    document.querySelectorAll(".story p.now").forEach((el) => el.classList.remove("now"));
    const el = document.querySelector(`.story[data-lang="${lang}"] p[data-i="${pi}"]`);
    if (el) {
      el.classList.add("now");
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  function updatePlayer() {
    const pause = $("#btn-pause");
    const stop = $("#btn-stop");
    if (!pause) return;
    pause.disabled = !speaking;
    stop.disabled = !speaking;
    pause.textContent = speaking && speaking.paused ? "▶ కొనసాగించు" : "⏸ ఆపు";
  }

  function updateVoiceNote() {
    const note = $("#voice-note");
    if (!note) return;
    if (recordedTe(current())) {
      if (!note.classList.contains("warn")) note.textContent = "🎧 తెలుగు ఆడియో రికార్డ్ చేసి ఉంది · Recorded Telugu audio: plays on any phone or computer.";
      return;
    }
    if (!synth) {
      note.textContent = "This browser can't read aloud. A parent can read the story below. 💛";
      return;
    }
    if (note.classList.contains("warn")) return;
    if (!voiceFor("te")) {
      note.textContent = "ℹ️ " + noTeluguHelp();
    } else {
      note.textContent = "";
    }
  }

  // ---------- render ----------
  function current() {
    const { p } = readHash();
    return STORIES.find((s) => s.id === p);
  }

  function markDone(id) {
    const s = loadSaved();
    const done = new Set(s.done || []);
    done.add(doneKey(BOOK.id, id));
    save({ done: [...done] });
    renderParts();
  }

  function renderParts() {
    const { p } = readHash();
    const done = new Set(loadSaved().done || []);
    const nav = $("#parts");
    nav.hidden = false;
    let lastKanda = "";
    const kandaLabel = (k) => {
      if (!k || k === lastKanda) return "";
      lastKanda = k;
      return `<span class="kanda-label" aria-hidden="true">${esc(k)}</span>`;
    };
    nav.innerHTML =
      STORIES.map((s) =>
        kandaLabel(kandaOf(s)) +
        `<button class="part-chip" data-p="${s.id}" aria-current="${s.id === p}">
           భాగం ${s.id} ${done.has(doneKey(BOOK.id, s.id)) ? "✅" : s.emoji}
           <small>${esc(s.titleEn)}</small>
         </button>`).join("") +
      UPCOMING.map((u) =>
        kandaLabel(u.kanda) +
        `<span class="part-chip soon" aria-disabled="true">భాగం ${u.id} 🔜<small>${esc(u.titleEn)}</small></span>`).join("");
    nav.querySelectorAll("button[data-p]").forEach((b) =>
      b.addEventListener("click", () => go(+b.dataset.p, "listen")));
    const active = nav.querySelector('[aria-current="true"]');
    if (active) {
      const a = active.getBoundingClientRect(), n = nav.getBoundingClientRect();
      nav.scrollLeft += (a.left + a.width / 2) - (n.left + n.width / 2);
    }
  }

  // ---------- storyteller mode (a parent tells the story) ----------
  let tell = { part: null, idx: 0, lang: "te" };

  function modeSwitch(mode) {
    return `
      <div class="mode-switch" role="radiogroup" aria-label="How do you want the story?">
        <button class="mode-btn" role="radio" data-mode="app" aria-checked="${mode === "app"}">
          <span class="ico">🔊</span><b>యాప్ చదివి వినిపిస్తుంది</b><small>The app reads it aloud to us</small>
        </button>
        <button class="mode-btn" role="radio" data-mode="tell" aria-checked="${mode === "tell"}">
          <span class="ico">📖</span><b>నేనే కథ చెబుతాను</b><small>I'll tell it to the kids, step by step</small>
        </button>
      </div>`;
  }

  function renderTell(s) {
    const tk = `${s.bookId}:${s.id}`;
    if (tell.part !== tk) tell = { part: tk, idx: 0, lang: tell.lang };
    return `
      <div class="tell-tips">
        💡 <b>కథ చెప్పే చిట్కాలు:</b> "…" దగ్గర ఆగండి. 🎭 గుర్తు ఉన్నచోట ఆ పాత్ర గొంతుతో చెప్పండి. ఢమ ఢమ, గల గల లాంటి శబ్దాలు పిల్లలతో కలిసి చెప్పండి!
        <span class="en-text">Tip: pause at "…", do the voices where you see 🎭, and make the sound words together with the kids.</span>
      </div>
      <div class="tell-bar">
        <div class="seg" role="group" aria-label="Language">
          <button data-lang="te" aria-pressed="${tell.lang === "te"}">తెలుగు</button>
          <button data-lang="en" aria-pressed="${tell.lang === "en"}">English</button>
        </div>
        <button class="btn ghost" id="tell-full">⛶ పెద్ద తెర</button>
      </div>
      <div class="tell-stage" id="tell-stage">
        <div class="tell-progress"><span id="tell-fill"></span></div>
        <div class="tell-card" id="tell-card" tabindex="0" aria-live="polite"></div>
        <div class="tell-nav">
          <button class="btn ghost" id="tell-prev">◀ వెనక్కి</button>
          <span id="tell-count"></span>
          <button class="btn" id="tell-next">ముందుకు ▶</button>
        </div>
        <p class="tell-hint en-text">Tap the card or press → / Space for the next part.</p>
      </div>`;
  }

  function drawTell() {
    const s = current();
    const card = $("#tell-card");
    if (!card || !s) return;
    const paras = s.listen[tell.lang];
    const total = paras.length;
    tell.idx = Math.max(0, Math.min(tell.idx, total)); // idx === total → finished screen
    let html;
    if (tell.idx === total) {
      html = `<div class="tell-end">🎉<br>కథ అయిపోయింది!<br><span class="en-text">The end of today's story!</span>
              <br><button class="btn" id="tell-again">↺ మళ్ళీ మొదటి నుంచి</button></div>`;
      markDone(s.id);
    } else {
      const raw = paras[tell.idx];
      const cues = [];
      const text = raw.replace(/\[([^\]]*)\]\s*/g, (_, c) => { cues.push(c); return ""; });
      html = cues.map((c) => `<div class="tell-cue">🎭 ${esc(c)}</div>`).join("") +
             `<p>${esc(text)}</p>`;
    }
    card.innerHTML = html;
    card.className = "tell-card" + (tell.lang === "en" ? " en" : "");
    $("#tell-count").textContent = tell.idx < total ? `${tell.idx + 1} / ${total}` : `${total} / ${total}`;
    $("#tell-fill").style.width = `${Math.round((Math.min(tell.idx + 1, total) / total) * 100)}%`;
    $("#tell-prev").disabled = tell.idx === 0;
    $("#tell-next").disabled = tell.idx === total;
    const again = $("#tell-again");
    if (again) again.addEventListener("click", (e) => { e.stopPropagation(); tell.idx = 0; drawTell(); });
  }

  function tellStep(d) {
    tell.idx += d;
    drawTell();
  }

  function onTellKey(e) {
    if (!$("#tell-card")) return;
    if (e.target.closest && e.target.closest("input, textarea")) return;
    if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown") { e.preventDefault(); tellStep(1); }
    if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); tellStep(-1); }
  }
  document.addEventListener("keydown", onTellKey);

  function renderListen(s) {
    const mode = loadSaved().mode === "tell" ? "tell" : "app";
    return modeSwitch(mode) + (mode === "tell" ? renderTell(s) : renderReadAloud(s));
  }

  function renderReadAloud(s) {
    const para = (t, i, last) => {
      const html = esc(t).replace(/\[([^\]]*)\]/g, '<span class="cue">[$1]</span>');
      return `<p data-i="${i}"${last ? ' class="ending"' : ""}>${html}</p>`;
    };
    return `
      <div class="player" role="group" aria-label="Read aloud">
        <button class="btn" id="btn-te">🔊 తెలుగులో వినండి</button>
        <button class="btn alt" id="btn-en">🔊 Listen in English</button>
        <button class="btn ghost" id="btn-pause" disabled>⏸ ఆపు</button>
        <button class="btn ghost" id="btn-stop" disabled>⏹ Stop</button>
        <label class="rate">వేగం <input type="range" id="rate" min="0.6" max="1.2" step="0.05" value="${rate}"></label>
        <p class="voice-note" id="voice-note"></p>
      </div>
      <div class="card story" data-lang="te">
        <h3>🎧 కథ</h3>
        ${s.listen.te.map((t, i) => para(t, i, i === s.listen.te.length - 1)).join("")}
      </div>
      <button class="btn ghost toggle-en" id="toggle-en">🇺🇸 Show English version</button>
      <div class="card story en-text" data-lang="en" id="en-story" hidden>
        <h3>🇺🇸 English version</h3>
        ${s.listen.en.map((t, i) => para(t, i, false)).join("")}
      </div>`;
  }

  function renderLittle(s) {
    const l = s.little;
    return `
      <div class="card">
        <h3>👧 చిన్నారికి</h3>
        <div class="little-lines">${l.lines.map((x) => `<p>${esc(x)}</p>`).join("")}</div>
      </div>
      <div class="chant">
        🗣️ కలిసి చెప్పండి<br>${esc(l.chant)}
        <div class="en-text">${esc(l.chantHint)}</div>
        <button class="btn" id="say-chant">🔊 వినండి</button>
      </div>
      <div class="card">
        <h3>💛 పాఠం</h3>
        <p>${esc(l.lesson)}</p>
        <p class="en-text">${esc(l.lessonEn)}</p>
      </div>`;
  }

  function renderBig(s) {
    const b = s.big;
    return `
      <div class="card">
        <h3>1. కథ సారాంశం</h3>
        <p>${esc(b.summary)}</p>
        <p class="en-text">${esc(b.summaryEn)}</p>
      </div>
      <div class="card">
        <h3>2. పాత్రలు</h3>
        <div class="chars">
          ${b.characters.map(([n, d, e]) => `<div class="char"><b>${esc(n)}</b><br>${esc(d)}<div class="en-text">${esc(e)}</div></div>`).join("")}
        </div>
      </div>
      <div class="card">
        <h3>3. శ్లోకం</h3>
        <p class="src">${esc(b.verse.source)}</p>
        <div class="verse">${esc(b.verse.text)}</div>
        <button class="btn ghost" id="say-verse">🔊 శ్లోకం వినండి</button>
        <h4>అర్థం</h4>
        <p>${esc(b.verse.meaning)}</p>
        <p class="en-text">${esc(b.verse.meaningEn)}</p>
        <p>👉 ${esc(b.verse.note)}</p>
      </div>
      <div class="card">
        <h3>4. ధర్మ సందేశం: ${esc(b.lesson.title)}</h3>
        <p>${esc(b.lesson.te)}</p>
        <p class="en-text">${esc(b.lesson.en)}</p>
        <h4>ఈ రోజు ప్రయత్నించండి</h4>
        <p>${esc(b.lesson.today)}</p>
      </div>`;
  }

  function renderIndia(s) {
    const d = s.india;
    return `
      <div class="card">
        <h3>🗺️ ప్రదేశాలు (Places)</h3>
        <div class="places">
          ${d.places.map(([n, st, t]) => `<div class="place"><b>${esc(n)}</b> <span class="state">📍 ${esc(st)}</span><br>${esc(t)}</div>`).join("")}
        </div>
      </div>
      <div class="card">
        <h3>🎉 పండుగలు & ఆచారాలు</h3>
        <ul class="plain">${d.festivals.map((x) => `<li>${x}</li>`).join("")}</ul>
      </div>
      <div class="card">
        <h3>🏛️ చరిత్ర & సంస్కృతి</h3>
        <ul class="plain">${d.culture.map((x) => `<li>${x}</li>`).join("")}</ul>
      </div>
      <div class="card">
        <h3>🌏 వేరు వేరు రామాయణాలు</h3>
        <p>రామకథను చాలా ప్రాంతాల్లో, చాలా దేశాల్లో ప్రేమతో కొంచెం వేరు వేరుగా చెబుతారు.</p>
        <ul class="plain">${d.versions.map((x) => `<li>${x}</li>`).join("")}</ul>
        <p><span class="tag orig">✅ Valmiki's text</span>${esc(d.original)}</p>
        <p><span class="tag later">📜 Later / folk</span>${esc(d.later)}</p>
      </div>`;
  }

  function renderActivity(s) {
    const a = s.activity;
    return `
      <div class="card">
        <h3>❓ క్విజ్</h3>
        ${a.quiz.map(([lvl, q, ans], i) => `
          <div class="quiz-item">
            <div class="level">${esc(lvl)}</div>
            <div>${i + 1}. ${esc(q)}</div>
            <button class="btn ghost reveal" data-i="${i}">జవాబు చూడండి 👀</button>
            <div class="answer" id="ans-${i}" hidden>✅ ${esc(ans)}</div>
          </div>`).join("")}
      </div>
      <div class="card">
        <h3>🖍️ ${esc(a.craft.title)}</h3>
        <p class="en-text">${esc(a.craft.text)}</p>
      </div>
      <div class="card">
        <h3>🍽️ భోజనం దగ్గర ప్రశ్న</h3>
        <p>${esc(a.dinner.te)}</p>
        <p class="en-text">${esc(a.dinner.en)}</p>
      </div>`;
  }

  // ---------- header/footer follow the chosen book ----------
  function setChrome() {
    const home = !BOOK;
    $("#brand-title").textContent = home ? "పిల్లల కథల పెట్టె" : `${BOOK.title} కథలు`;
    $("#brand-sub").textContent = home
      ? "Stories from our Itihasas and Puranas for little listeners · తెలుగు + English"
      : `${BOOK.titleEn} stories for little listeners · తెలుగు + English`;
    $("#brand-emoji").textContent = home ? "🪔" : BOOK.emoji;
    $("#home-btn").hidden = home;
    $("#foot-note").textContent = home
      ? "Each book is retold for children from the original text. Verses quoted are from the source; places and folk details are marked as tradition where they are not in the text."
      : BOOK.footer || "";
    $("#foot-bless").textContent = home ? "🌸" : BOOK.blessing || "🌸";
    document.title = home ? "పిల్లల కథల పెట్టె · Telugu stories for kids" : `${BOOK.title} కథలు · ${BOOK.titleEn} Stories for Kids`;
  }

  function renderHome() {
    BOOK = null;
    setChrome();
    $("#parts").hidden = true;
    $("#parts").innerHTML = "";
    const done = new Set(loadSaved().done || []);
    const card = (bk) => {
      const live = isLive(bk.id);
      const parts = ALL.filter((s) => s.bookId === bk.id);
      const total = ALL_ROAD.filter((r) => r.bookId === bk.id).length || parts.length;
      const heard = parts.filter((s) => done.has(doneKey(bk.id, s.id))).length;
      const status = !live
        ? '<span class="book-status soon">త్వరలో 🔜 Coming soon</span>'
        : `<span class="book-status">${parts.length < total ? `${parts.length} / ${total} భాగాలు సిద్ధం · ` : `${total} భాగాలు · `}${heard} విన్నాం ✅</span>`;
      return `
        <${live ? "button" : "div"} class="book-card${live ? "" : " soon"}" ${live ? `data-book="${bk.id}"` : 'aria-disabled="true"'}>
          <span class="book-emoji" aria-hidden="true">${bk.emoji}</span>
          <span class="book-title">${esc(bk.title)}</span>
          <span class="book-en">${esc(bk.titleEn)}</span>
          <span class="book-desc">${esc(bk.desc || "")}</span>
          ${status}
        </${live ? "button" : "div"}>`;
    };
    $("#app").innerHTML = `
      <div class="home-head">
        <h2>📚 ఏ కథ వినాలి?</h2>
        <p class="en-text">Which story shall we hear today? Pick a book.</p>
      </div>
      <div class="books">${BOOKS.map(card).join("")}</div>`;
    document.querySelectorAll(".book-card[data-book]").forEach((b) =>
      b.addEventListener("click", () => goBook(b.dataset.book)));
  }

  function render() {
    stopSpeech();
    const { b, p, t } = readHash();
    if (b === "home") { renderHome(); return; }
    useBook(b);
    setChrome();
    const saved = loadSaved();
    save({ book: b, parts: Object.assign({}, saved.parts, { [b]: p }) });
    const s = STORIES.find((x) => x.id === p);
    const idx = STORIES.indexOf(s);
    const nextStory = STORIES[idx + 1];
    const done = (loadSaved().done || []).includes(doneKey(b, s.id));
    renderParts();

    const body = { listen: renderListen, little: renderLittle, big: renderBig, india: renderIndia, activity: renderActivity }[t](s);

    $("#app").innerHTML = `
      <div class="part-head">
        <p class="book">${esc(s.book)} · ${esc(s.sargas)}</p>
        <h2>భాగం ${s.id}: ${esc(s.title)} ${s.emoji}</h2>
        <p class="en">${esc(s.titleEn)}</p>
      </div>
      <div class="tabs" role="tablist">
        ${TABS.map((x) => `<button class="tab" role="tab" data-t="${x.id}" aria-selected="${x.id === t}"><span class="ico">${x.ico}</span>${x.label}</button>`).join("")}
      </div>
      ${body}
      <div class="next">
        <div>
          ${done ? '<div class="done-badge">✅ ఈ భాగం విన్నాం!</div>' : ""}
          <div class="en-text">${nextStory ? "🔜 " : ""}${esc(s.next)}</div>
        </div>
        ${nextStory
          ? `<button class="btn" id="go-next">తర్వాతి భాగం ▶</button>`
          : `<button class="btn ghost" id="mark-done">${done ? "✅ Done" : "✔ మేము విన్నాం!"}</button>`}
      </div>`;

    wire(s, t, nextStory);
    updatePlayer();
    updateVoiceNote();
  }

  function sayOnce(text, lang) {
    if (!synth) return;
    stopSpeech();
    if (lang === "te" && !voiceFor("te")) { alert("🔇 " + noTeluguHelp()); return; }
    const u = new SpeechSynthesisUtterance(speakable(text));
    u.lang = lang === "te" ? "te-IN" : "en-US";
    const v = voiceFor(lang);
    if (v) u.voice = v;
    u.rate = rate * 0.9;
    synth.speak(u);
  }

  function showEnglish(on) {
    const box = $("#en-story");
    const btn = $("#toggle-en");
    if (!box) return;
    box.hidden = !on;
    btn.textContent = on ? "🙈 Hide English version" : "🇺🇸 Show English version";
  }

  function wire(s, t, nextStory) {
    document.querySelectorAll(".tab").forEach((b) =>
      b.addEventListener("click", () => go(s.id, b.dataset.t)));

    if (t === "listen") {
      document.querySelectorAll(".mode-btn").forEach((b) =>
        b.addEventListener("click", () => { save({ mode: b.dataset.mode }); render(); }));
    }
    if (t === "listen" && $("#tell-card")) {
      $("#tell-prev").addEventListener("click", () => tellStep(-1));
      $("#tell-next").addEventListener("click", () => tellStep(1));
      $("#tell-card").addEventListener("click", () => tellStep(1));
      document.querySelectorAll(".seg button").forEach((b) =>
        b.addEventListener("click", () => {
          if (tell.lang === b.dataset.lang) return;
          tell.lang = b.dataset.lang;
          tell.idx = 0;
          document.querySelectorAll(".seg button").forEach((x) => x.setAttribute("aria-pressed", x === b));
          drawTell();
        }));
      $("#tell-full").addEventListener("click", () => {
        const st = $("#tell-stage");
        if (document.fullscreenElement) document.exitFullscreen();
        else if (st.requestFullscreen) st.requestFullscreen().catch(() => st.classList.toggle("big"));
        else st.classList.toggle("big");
      });
      drawTell();
    }
    if (t === "listen" && $("#btn-te")) {
      $("#btn-te").addEventListener("click", () => startSpeech("te"));
      $("#btn-en").addEventListener("click", () => startSpeech("en"));
      $("#btn-pause").addEventListener("click", togglePause);
      $("#btn-stop").addEventListener("click", stopSpeech);
      $("#rate").addEventListener("input", (e) => { rate = parseFloat(e.target.value); save({ rate }); if (player && speaking && speaking.audio) player.playbackRate = rate / 0.9; });
      $("#toggle-en").addEventListener("click", () => showEnglish($("#en-story").hidden));
    }
    if (t === "little") $("#say-chant").addEventListener("click", () => sayOnce(s.little.chant, "te"));
    if (t === "big") $("#say-verse").addEventListener("click", () => sayOnce(s.big.verse.text, "te"));
    if (t === "activity") {
      document.querySelectorAll(".reveal").forEach((b) =>
        b.addEventListener("click", () => {
          const ans = $("#ans-" + b.dataset.i);
          ans.hidden = !ans.hidden;
          b.textContent = ans.hidden ? "జవాబు చూడండి 👀" : "దాచు 🙈";
        }));
    }

    const next = $("#go-next");
    if (next) next.addEventListener("click", () => { markDone(s.id); go(nextStory.id, "listen"); window.scrollTo(0, 0); });
    const md = $("#mark-done");
    if (md) md.addEventListener("click", () => { markDone(s.id); render(); });
  }

  $("#home-btn").addEventListener("click", () => { location.hash = "b=home"; });
  window.addEventListener("hashchange", () => { render(); window.scrollTo({ top: 0 }); });
  window.addEventListener("beforeunload", () => synth && synth.cancel());
  render();
})();
