(function () {
  "use strict";

  const STORIES = window.STORIES || [];
  const TABS = [
    { id: "listen", ico: "🎧", label: "వినండి" },
    { id: "little", ico: "👧", label: "3 ఏళ్ళు" },
    { id: "big", ico: "📖", label: "8 ఏళ్ళు" },
    { id: "india", ico: "🗺️", label: "భారతదేశం" },
    { id: "activity", ico: "🎨", label: "ఆటలు" }
  ];
  const UPCOMING = [{ title: "విశ్వామిత్రుడి రాక", titleEn: "Vishwamitra arrives" }];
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

  // ---------- routing: #p=1&t=listen ----------
  function readHash() {
    const h = new URLSearchParams(location.hash.slice(1));
    const saved = loadSaved();
    let p = parseInt(h.get("p") || saved.part || "1", 10);
    if (!STORIES.some((s) => s.id === p)) p = STORIES[0].id;
    let t = h.get("t") || "listen";
    if (!TABS.some((x) => x.id === t)) t = "listen";
    return { p, t };
  }
  function go(p, t) {
    location.hash = `p=${p}&t=${t}`;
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
    const pref = lang === "te" ? ["te-IN", "te"] : ["en-IN", "en-US", "en-GB", "en"];
    for (const code of pref) {
      const v = voices.find((x) => x.lang && x.lang.replace("_", "-").toLowerCase().startsWith(code.toLowerCase()));
      if (v) return v;
    }
    return null;
  }
  function speakable(text) {
    return text.replace(/\[[^\]]*\]/g, " ").replace(/[“”"]/g, "").replace(/\s+/g, " ").trim();
  }
  // Split a paragraph into shorter sentences: some browsers stop long utterances early.
  function sentences(text) {
    const parts = text.split(/(?<=[.!?।…])\s+/).filter(Boolean);
    return parts.length ? parts : [text];
  }

  function stopSpeech() {
    if (synth) synth.cancel();
    speaking = null;
    document.querySelectorAll(".story p.now").forEach((el) => el.classList.remove("now"));
    updatePlayer();
  }

  function startSpeech(lang) {
    if (!synth) return;
    stopSpeech();
    const story = current();
    const paras = lang === "te" ? story.listen.te : story.listen.en;
    const queue = [];
    paras.forEach((para, pi) => {
      sentences(speakable(para)).forEach((s) => queue.push({ text: s, pi }));
    });
    speaking = { lang, queue, idx: 0, paused: false };
    if (lang === "en") showEnglish(true);
    speakNext();
    updatePlayer();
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
    u.onstart = () => highlight(speaking && speaking.lang, item.pi);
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
      stopSpeech();
    };
    synth.speak(u);
  }

  function togglePause() {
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
    if (!synth) {
      note.textContent = "This browser can't read aloud. A parent can read the story below. 💛";
      return;
    }
    if (!voiceFor("te")) {
      note.textContent = "No Telugu voice was found on this device, so Telugu may sound odd or be silent. Android phones and Chrome usually have one; on Windows add Telugu under Settings → Time & language → Speech. Or a parent can read it aloud. 💛";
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
    done.add(id);
    save({ done: [...done] });
    renderParts();
  }

  function renderParts() {
    const { p } = readHash();
    const done = new Set(loadSaved().done || []);
    const nav = $("#parts");
    nav.innerHTML =
      STORIES.map((s) =>
        `<button class="part-chip" data-p="${s.id}" aria-current="${s.id === p}">
           భాగం ${s.id} ${done.has(s.id) ? "✅" : s.emoji}
           <small>${esc(s.titleEn)}</small>
         </button>`).join("") +
      UPCOMING.map((u, i) =>
        `<span class="part-chip soon" aria-disabled="true">భాగం ${STORIES.length + i + 1} 🔜<small>${esc(u.titleEn)}</small></span>`).join("");
    nav.querySelectorAll("button[data-p]").forEach((b) =>
      b.addEventListener("click", () => go(+b.dataset.p, "listen")));
  }

  function renderListen(s) {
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

  function render() {
    stopSpeech();
    const { p, t } = readHash();
    save({ part: p });
    const s = STORIES.find((x) => x.id === p);
    const idx = STORIES.indexOf(s);
    const nextStory = STORIES[idx + 1];
    const done = (loadSaved().done || []).includes(s.id);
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
          <div class="en-text">🔜 ${esc(s.next)}</div>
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
      $("#btn-te").addEventListener("click", () => startSpeech("te"));
      $("#btn-en").addEventListener("click", () => startSpeech("en"));
      $("#btn-pause").addEventListener("click", togglePause);
      $("#btn-stop").addEventListener("click", stopSpeech);
      $("#rate").addEventListener("input", (e) => { rate = parseFloat(e.target.value); save({ rate }); });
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

  window.addEventListener("hashchange", () => { render(); window.scrollTo({ top: 0 }); });
  window.addEventListener("beforeunload", () => synth && synth.cancel());
  render();
})();
