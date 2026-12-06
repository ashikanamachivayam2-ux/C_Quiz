/* Fox C Quiz — game logic */
const $ = (s) => document.querySelector(s);
const SAVE_KEY = "fox-c-quiz-save-v1";
const PASS_MARK = 2; // correct answers needed out of 3

// ---------- Save data ----------
let save = loadSave();
function loadSave() {
  try { return JSON.parse(localStorage.getItem(SAVE_KEY)) || { stars: {} }; }
  catch { return { stars: {} }; }
}
function persist() {
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch { /* ignore */ }
}
const cleared = (n) => (save.stars[n] || 0) >= PASS_MARK;
const unlocked = (n) => n === 1 || cleared(n - 1);
const clearedCount = () => LEVELS.filter((_, i) => cleared(i + 1)).length;

// ---------- Helpers ----------
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const fmt = (s) => esc(s).replace(/`([^`]+)`/g, "<code>$1</code>");
const shuffle = (arr) => {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
function show(id) {
  document.querySelectorAll(".screen").forEach((s) => s.classList.remove("active"));
  $(id).classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}
function setHue(n) { document.documentElement.style.setProperty("--h", String((n * 23) % 360)); }

// ---------- Animated fox (inline SVG, animated in CSS) ----------
function foxSVG() {
  return `
  <svg class="fox" viewBox="0 0 220 220" role="img" aria-label="Animated fox">
    <ellipse class="shadow" cx="110" cy="205" rx="55" ry="9" fill="rgba(60,30,80,.15)"/>
    <g class="tail">
      <path d="M150 165 C215 170 222 100 186 82 C190 120 170 135 140 140 Z" fill="#ff9a5a"/>
      <path d="M186 82 C204 92 214 112 208 134 C196 122 190 104 186 82 Z" fill="#fff7ee"/>
    </g>
    <g class="bodyg">
      <ellipse cx="110" cy="165" rx="42" ry="38" fill="#ff9a5a"/>
      <ellipse cx="110" cy="174" rx="23" ry="26" fill="#fff7ee"/>
      <ellipse cx="88" cy="198" rx="13" ry="8" fill="#6b3f4f"/>
      <ellipse cx="132" cy="198" rx="13" ry="8" fill="#6b3f4f"/>
    </g>
    <g class="head">
      <polygon points="55,82 62,28 98,62" fill="#ff9a5a"/>
      <polygon points="165,82 158,28 122,62" fill="#ff9a5a"/>
      <polygon points="66,70 69,42 88,62" fill="#ffb6c8"/>
      <polygon points="154,70 151,42 132,62" fill="#ffb6c8"/>
      <ellipse cx="110" cy="96" rx="58" ry="48" fill="#ff9a5a"/>
      <path d="M52 106 Q80 140 110 128 Q140 140 168 106 Q140 112 110 100 Q80 112 52 106Z" fill="#fff7ee"/>
      <ellipse class="eye" cx="86" cy="92" rx="6.5" ry="8.5" fill="#3b2a3f"/>
      <ellipse class="eye" cx="134" cy="92" rx="6.5" ry="8.5" fill="#3b2a3f"/>
      <circle cx="88" cy="89" r="2.3" fill="#fff"/><circle cx="136" cy="89" r="2.3" fill="#fff"/>
      <ellipse cx="72" cy="108" rx="9" ry="5.5" fill="#ff8fab" opacity=".6"/>
      <ellipse cx="148" cy="108" rx="9" ry="5.5" fill="#ff8fab" opacity=".6"/>
      <ellipse cx="110" cy="111" rx="6.5" ry="4.5" fill="#3b2a3f"/>
      <path class="smile" d="M100 118 Q110 128 120 118" stroke="#3b2a3f" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path class="frown" d="M101 124 Q110 115 119 124" stroke="#3b2a3f" stroke-width="3" fill="none" stroke-linecap="round"/>
    </g>
  </svg>`;
}
function mountFoxes() {
  ["#homeFox", "#quizFox", "#resultFox"].forEach((id) => { $(id).innerHTML = foxSVG(); });
}
function foxMood(slot, mood) { // mood: '', 'cheer', 'sad'
  const el = $(slot);
  el.classList.remove("cheer", "sad");
  void el.offsetWidth; // restart animation
  if (mood) el.classList.add(mood);
}

// ---------- Home screen ----------
function renderHome() {
  setHue(0);
  const done = clearedCount();
  $("#progressText").textContent = `${done} / ${LEVELS.length} cleared`;
  $("#progressBar").style.width = `${(done / LEVELS.length) * 100}%`;
  $("#continueBtn").textContent = done >= LEVELS.length ? "🏆 Replay a level" : done === 0 ? "▶ Start adventure" : "▶ Continue adventure";

  const grid = $("#grid");
  grid.innerHTML = "";
  LEVELS.forEach((lv, i) => {
    const n = i + 1;
    const stars = save.stars[n] || 0;
    const b = document.createElement("button");
    b.className = "tile" + (unlocked(n) ? "" : " locked") + (cleared(n) ? " done" : "");
    b.style.setProperty("--th", String((n * 23) % 360));
    b.disabled = !unlocked(n);
    b.setAttribute("aria-label", `Level ${n}: ${lv.name}${unlocked(n) ? "" : " (locked)"}`);
    b.innerHTML = `
      <span class="num">${n}</span>
      <span class="emo">${unlocked(n) ? lv.emoji : "🔒"}</span>
      <span class="nm">${esc(lv.name)}</span>
      <span class="st">${"★".repeat(stars)}${"☆".repeat(3 - stars)}</span>`;
    b.addEventListener("click", () => startLevel(n));
    grid.appendChild(b);
  });

  const shelf = $("#shelf");
  shelf.innerHTML = "";
  LEVELS.forEach((lv, i) => {
    const got = cleared(i + 1);
    const d = document.createElement("div");
    d.className = "slot" + (got ? " got" : "");
    d.title = got ? lv.reward.name : "Clear this level to unlock";
    d.innerHTML = `<span>${got ? lv.reward.icon : "❔"}</span><small>${got ? esc(lv.reward.name) : `Lv ${i + 1}`}</small>`;
    shelf.appendChild(d);
  });
}

// ---------- Quiz ----------
let run = null; // { n, qs, i, correct }

function startLevel(n) {
  const lv = LEVELS[n - 1];
  run = {
    n, i: 0, correct: 0,
    qs: lv.qs.map((q) => {
      const opts = shuffle(q.o.map((text, idx) => ({ text, ok: idx === q.a })));
      return { q: q.q, opts };
    }),
  };
  setHue(n);
  $("#lvlTitle").innerHTML = `<b>Level ${n}</b> · ${esc(lv.name)} ${lv.emoji}`;
  show("#quiz");
  renderQuestion();
}

function renderQuestion() {
  const q = run.qs[run.i];
  foxMood("#quizFox", "");
  $("#qCount").textContent = `Question ${run.i + 1} of ${run.qs.length}`;
  $("#qText").innerHTML = fmt(q.q);
  $("#feedback").textContent = "";
  $("#feedback").className = "feedback";
  $("#nextBtn").hidden = true;
  $("#nextBtn").textContent = run.i === run.qs.length - 1 ? "See result ✨" : "Next →";

  $("#dots").innerHTML = run.qs.map((_, k) =>
    `<i class="${k < run.i ? "past" : k === run.i ? "now" : ""}"></i>`).join("");

  const box = $("#options");
  box.innerHTML = "";
  q.opts.forEach((o, k) => {
    const b = document.createElement("button");
    b.className = "opt";
    b.innerHTML = `<span class="key">${"ABCD"[k]}</span><span>${fmt(o.text)}</span>`;
    b.addEventListener("click", () => answer(b, o));
    box.appendChild(b);
  });
}

function answer(btn, opt) {
  const q = run.qs[run.i];
  const buttons = [...document.querySelectorAll("#options .opt")];
  buttons.forEach((b, k) => {
    b.disabled = true;
    if (q.opts[k].ok) b.classList.add("right");
  });
  const fb = $("#feedback");
  if (opt.ok) {
    run.correct++;
    foxMood("#quizFox", "cheer");
    fb.textContent = pick(["Yes! Well done! 🎉", "Correct! Fox approves 🦊", "Nailed it! ✨", "Brilliant! 🧡"]);
    fb.className = "feedback good";
  } else {
    btn.classList.add("wrong");
    foxMood("#quizFox", "sad");
    fb.textContent = pick(["Not quite — the right answer is highlighted 🍂", "Oops! Learn it, then try again 🌱", "Close one! Check the green answer 💭"]);
    fb.className = "feedback bad";
  }
  $("#nextBtn").hidden = false;
  $("#nextBtn").focus();
}
const pick = (a) => a[Math.floor(Math.random() * a.length)];

function next() {
  run.i++;
  if (run.i >= run.qs.length) return finish();
  renderQuestion();
}

// ---------- Result ----------
function finish() {
  const { n, correct, qs } = run;
  const lv = LEVELS[n - 1];
  const passed = correct >= PASS_MARK;
  const firstClear = passed && !cleared(n);

  if (passed) {
    save.stars[n] = Math.max(save.stars[n] || 0, correct);
    persist();
  }
  setHue(n);
  $("#resStars").textContent = "★".repeat(correct) + "☆".repeat(qs.length - correct);
  $("#resReward").hidden = !passed;

  const allDone = clearedCount() >= LEVELS.length;
  if (passed) {
    $("#resTitle").textContent = allDone && n === LEVELS.length ? "You mastered the C forest! 🦊👑" : `Level ${n} cleared! 🎉`;
    $("#resSub").textContent = `${correct}/${qs.length} correct${firstClear ? " — you earned a reward!" : " — reward already in your shelf."}`;
    $("#rewardIcon").textContent = lv.reward.icon;
    $("#rewardName").textContent = lv.reward.name;
    foxMood("#resultFox", "cheer");
    confetti(firstClear ? 120 : 50);
  } else {
    $("#resTitle").textContent = "So close! 🍂";
    $("#resSub").textContent = `You got ${correct}/${qs.length}. You need ${PASS_MARK} to clear the level — try again!`;
    foxMood("#resultFox", "sad");
  }
  $("#nextLevelBtn").hidden = !(passed && n < LEVELS.length);
  $("#retryBtn").hidden = false;
  show("#result");
}

// ---------- Confetti ----------
function confetti(count = 80) {
  const colors = ["#ff9a5a", "#ffb6c8", "#ffd86b", "#9be7c4", "#a9c8ff", "#d4b5ff"];
  const layer = document.createElement("div");
  layer.className = "confetti";
  for (let i = 0; i < count; i++) {
    const p = document.createElement("i");
    p.style.left = Math.random() * 100 + "vw";
    p.style.background = colors[i % colors.length];
    p.style.animationDelay = Math.random() * 0.6 + "s";
    p.style.animationDuration = 2 + Math.random() * 2 + "s";
    p.style.transform = `rotate(${Math.random() * 360}deg)`;
    p.style.width = 6 + Math.random() * 8 + "px";
    p.style.height = 8 + Math.random() * 10 + "px";
    layer.appendChild(p);
  }
  document.body.appendChild(layer);
  setTimeout(() => layer.remove(), 4800);
}

// ---------- Wire up ----------
$("#nextBtn").addEventListener("click", next);
$("#quitBtn").addEventListener("click", () => { renderHome(); show("#home"); });
$("#mapBtn").addEventListener("click", () => { renderHome(); show("#home"); });
$("#retryBtn").addEventListener("click", () => startLevel(run.n));
$("#nextLevelBtn").addEventListener("click", () => startLevel(run.n + 1));
$("#continueBtn").addEventListener("click", () => {
  const nextN = LEVELS.findIndex((_, i) => !cleared(i + 1)) + 1;
  startLevel(nextN || 1);
});
$("#resetBtn").addEventListener("click", () => {
  if (confirm("Reset all progress and rewards?")) {
    save = { stars: {} };
    persist();
    renderHome();
  }
});
document.addEventListener("keydown", (e) => {
  if (!$("#quiz").classList.contains("active")) return;
  const idx = "abcd".indexOf(e.key.toLowerCase());
  const btns = document.querySelectorAll("#options .opt");
  if (idx > -1 && btns[idx] && !btns[idx].disabled) btns[idx].click();
  else if ((e.key === "Enter" || e.key === " ") && !$("#nextBtn").hidden) { e.preventDefault(); next(); }
});

mountFoxes();
renderHome();
