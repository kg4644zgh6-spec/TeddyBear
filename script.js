// ---------- Helpers ----------
const $ = (id) => document.getElementById(id);

function fmtDate(d){
  return d.toLocaleDateString(undefined, { weekday:"long", year:"numeric", month:"long", day:"numeric" });
}
function rand(min, max){ return Math.random() * (max - min) + min; }

// ---------- Date + year ----------
$("today").textContent = fmtDate(new Date());
$("year").textContent = new Date().getFullYear();

// ---------- Floating background hearts ----------
(function makeBackgroundHearts(){
  const layer = document.querySelector(".floating-hearts");
  const count = 18;

  for(let i=0;i<count;i++){ 
    const s = document.createElement("span");
    s.textContent = Math.random() > 0.2 ? "♡" : "♥";
    s.style.position = "absolute";
    s.style.left = rand(0, 100) + "vw";
    s.style.top = rand(0, 100) + "vh";
    s.style.fontSize = rand(14, 28) + "px";
    s.style.transform = `rotate(${rand(-18, 18)}deg)`;
    s.style.opacity = rand(0.25, 0.85);

    const dur = rand(6, 12);
    s.animate([
      { transform: `translateY(0px) rotate(${rand(-18, 18)}deg)` },
      { transform: `translateY(${rand(-40, -120)}px) rotate(${rand(-18, 18)}deg)` }
    ], { duration: dur * 1000, direction:"alternate", iterations: Infinity, easing:"ease-in-out" });

    layer.appendChild(s);
  }
})();

// ---------- Tabs ----------
const tabMap = [
  { tab: "tab-story", panel: "panel-story" },
  { tab: "tab-notes", panel: "panel-notes" },
];

tabMap.forEach(({tab}) => {
  $(tab).addEventListener("click", () => setTab(tab));
});

function setTab(activeTabId){
  tabMap.forEach(({tab, panel}) => {
    const isActive = tab === activeTabId;
    $(tab).classList.toggle("active", isActive);
    $(tab).setAttribute("aria-selected", isActive ? "true" : "false");
    $(panel).classList.toggle("active", isActive);
  });
}

// ---------- Valentine buttons ----------
const yesBtn = $("yesBtn");
const noBtn = $("noBtn");
const resetBtn = $("resetBtn");
const status = $("status");
const result = $("result");

const loveLines = [
  "Then it’s settled. My heart knows exactly where it belongs. 💖",
  "You choosing me is everything I hoped for — and more. 🌹",
  "Come closer. This is where love begins. 💘",
  "I promise you tenderness, laughter, and devotion — always. 💞",
];

yesBtn.addEventListener("click", () => {
  status.textContent = "she said yes 💖";
  result.textContent = loveLines[Math.floor(Math.random()*loveLines.length)];
  celebrate(34);
  noBtn.disabled = true;
  noBtn.style.filter = "grayscale(1)";
});

function dodge(){
  const dx = rand(-90, 90);
  const dy = rand(-35, 35);
  noBtn.style.transform = `translate(${dx}px, ${dy}px)`;
}

noBtn.addEventListener("mouseenter", () => {
  if (!noBtn.disabled) dodge();
});

noBtn.addEventListener("click", () => {
  if (!noBtn.disabled){
    dodge();
    status.textContent = "try again 😇";
    result.textContent = "That button is feeling shy today.";
  }
});

resetBtn.addEventListener("click", () => {
  status.textContent = "waiting…";
  result.textContent = "";
  noBtn.disabled = false;
  noBtn.style.filter = "";
  noBtn.style.transform = "";
});

// heart confetti
function celebrate(count){
  for(let i=0;i<count;i++){ 
    setTimeout(() => {
      const h = document.createElement("div");
      h.className = "confetti";
      h.textContent = Math.random() > 0.2 ? "💖" : "💘";

      const x = rand(5, 95) + "vw";
      const y = rand(10, 85) + "vh";
      h.style.setProperty("--x", x);
      h.style.setProperty("--y", y);
      h.style.setProperty("--dx", rand(-140, 140) + "px");
      h.style.setProperty("--dy", rand(-260, -70) + "px");

      document.body.appendChild(h);
      setTimeout(() => h.remove(), 1500);
    }, i * 22);
  }
}

// ---------- Our Story (localStorage) ----------
const STORY_KEY = "my_babes_day_story_v1";

const storyTitle = $("storyTitle");
const storyVibe  = $("storyVibe");
const storyText  = $("storyText");
const saveStory  = $("saveStory");
const clearStory = $("clearStory");
const demoStory  = $("demoStory");
const storyStatus = $("storyStatus");
const storyPreview = $("storyPreview");

const DEFAULT_TITLE = "Well, where do I begin?";
const DEFAULT_VIBE  = "steady love + real growth + choosing each other, daily 💞";
const DEFAULT_TEXT = `Well, where do I begin?

Our journey began in the spring of 2020 — quietly, almost unexpectedly. It blossomed in the summer of 2021, took flight in the fall of that same year, and has remained deeply engaging ever since. What we’ve built hasn’t been perfect, and it was never meant to be. Like every real connection, it has come with its own roller coaster of emotions — moments of closeness, moments of distance, moments that tested us. And still, we have held on to each other in every way possible.

Here we are in 2026, and if there is one thing I know with certainty, it’s that this is real. This isn’t habit or comfort — it’s choice. I choose you every single day, even on the difficult ones, and I make sure you know that, mi amor. I choose you in the quiet moments, in the laughter, in the pauses where words aren’t needed. I choose the way your presence feels like home, and the way your closeness still softens me.

And as long as this heart continues to beat, I will keep choosing you — tenderly, deliberately, and without hesitation.
`;

function renderPreview(){
  const t = storyTitle.value.trim();
  const v = storyVibe.value.trim();
  const s = storyText.value.trim();

  let out = "";
  if (t) out += t + "\n\n";
  if (v) out += "Our vibe: " + v + "\n\n";
  out += s || "Start writing your story above…";
  storyPreview.textContent = out;
}

[storyTitle, storyVibe, storyText].forEach(el => el.addEventListener("input", renderPreview));

saveStory.addEventListener("click", () => {
  const payload = {
    title: storyTitle.value.trim(),
    vibe: storyVibe.value.trim(),
    text: storyText.value.trim(),
    savedAt: Date.now()
  };
  localStorage.setItem(STORY_KEY, JSON.stringify(payload));
  storyStatus.textContent = "Saved on this device 💾";
  celebrate(12);
});

clearStory.addEventListener("click", () => {
  localStorage.removeItem(STORY_KEY);
  storyTitle.value = "";
  storyVibe.value = "";
  storyText.value = "";
  storyStatus.textContent = "Cleared.";
  renderPreview();
});

demoStory.addEventListener("click", () => {
  storyTitle.value = DEFAULT_TITLE;
  storyVibe.value  = DEFAULT_VIBE;
  storyText.value  = DEFAULT_TEXT;
  renderPreview();
});

(function loadStory(){
  const raw = localStorage.getItem(STORY_KEY);
  if(!raw){
    storyTitle.value = DEFAULT_TITLE;
    storyVibe.value = DEFAULT_VIBE;
    storyText.value = DEFAULT_TEXT;
    storyStatus.textContent = "Loaded your story (edit anytime) ✨";
    renderPreview();
    return;
  }
  try{
    const data = JSON.parse(raw);
    storyTitle.value = data.title || "";
    storyVibe.value  = data.vibe || "";
    storyText.value  = data.text || "";
    storyStatus.textContent = "Loaded from this device ✅";
    renderPreview();
  }catch{
    storyStatus.textContent = "Saved story couldn’t be read (corrupted).";
    storyTitle.value = DEFAULT_TITLE;
    storyVibe.value = DEFAULT_VIBE;
    storyText.value = DEFAULT_TEXT;
    renderPreview();
  }
})();

// ---------- Custom Notes ----------
const NOTE_KEY = "my_babes_day_notes_v1";
const customNotes = $("customNotes");
const addNoteBtn = $("addNote");
const clearNotesBtn = $("clearNotes");

addNoteBtn.addEventListener("click", () => {
  const text = prompt("Write a short note for Tilly (sweet + romantic):");
  if(!text) return;
  const notes = loadNotes();
  notes.push(text.trim());
  localStorage.setItem(NOTE_KEY, JSON.stringify(notes));
  renderNotes();
  celebrate(10);
});

clearNotesBtn.addEventListener("click", () => {
  localStorage.removeItem(NOTE_KEY);
  renderNotes();
});

function loadNotes(){
  const raw = localStorage.getItem(NOTE_KEY);
  if(!raw) return [];
  try { return JSON.parse(raw) || []; } catch { return []; }
}

function renderNotes(){
  const notes = loadNotes();
  customNotes.innerHTML = "";
  for(const n of notes){
    const div = document.createElement("div");
    div.className = "note";
    div.textContent = n;
    customNotes.appendChild(div);
  }
}
renderNotes();

// ---------- Fur Elise (Web Audio, public domain melody) ----------
let audioCtx = null;

const audioGate = $("audioGate");
const startAudioBtn = $("startAudioBtn");

startAudioBtn.addEventListener("click", async () => {
  await startMusic(true);
});

async function startMusic(fromUserGesture){
  try {
    if(!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if(audioCtx.state === "suspended") await audioCtx.resume();

    // Hide overlay if it was shown
    audioGate.classList.remove("open");
    audioGate.setAttribute("aria-hidden", "true");

    playFurEliseIntro(audioCtx);
  } catch (e) {
    // If audio fails, just don't block the page.
    console.warn("Audio failed:", e);
  }
}

function freq(note){
  // note like "E5", "D#5", "A4"
  const map = { "C":0,"C#":1,"D":2,"D#":3,"E":4,"F":5,"F#":6,"G":7,"G#":8,"A":9,"A#":10,"B":11 };
  const m = note.match(/^([A-G]#?)(\d)$/);
  if(!m) return 440;
  const n = m[1], oct = parseInt(m[2],10);
  const semis = map[n] + (oct + 1) * 12; // MIDI note number
  return 440 * Math.pow(2, (semis - 69) / 12);
}

function scheduleNote(ctx, when, note, dur, gainVal=0.14){
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = "sine";
  o.frequency.value = freq(note);

  // Soft envelope
  g.gain.setValueAtTime(0.0001, when);
  g.gain.exponentialRampToValueAtTime(gainVal, when + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, when + dur);

  o.connect(g);
  g.connect(ctx.destination);
  o.start(when);
  o.stop(when + dur + 0.02);
}

function playFurEliseIntro(ctx){
  const now = ctx.currentTime + 0.05;
  const tempo = 132; // bpm-ish
  const beat = 60 / tempo; // seconds per quarter note

  // Approximate opening phrase (recognizable), using mostly 1/8 notes
  const seq = [
    ["E5", 0.5], ["D#5", 0.5], ["E5", 0.5], ["D#5", 0.5], ["E5", 0.5], ["B4", 0.5], ["D5", 0.5], ["C5", 0.5],
    ["A4", 1.0], ["C4", 0.5], ["E4", 0.5], ["A4", 0.5], ["B4", 1.0],
    ["E4", 0.5], ["G#4", 0.5], ["B4", 0.5], ["C5", 1.0],
    ["E4", 0.5], ["E5", 0.5], ["D#5", 0.5], ["E5", 0.5], ["D#5", 0.5], ["E5", 0.5], ["B4", 0.5], ["D5", 0.5],
    ["C5", 0.5], ["A4", 1.0]
  ];

  let t = now;
  for (const [n, beats] of seq) {
    scheduleNote(ctx, t, n, beats * beat, 0.12);
    t += beats * beat;
  }
}

// Try autoplay on load; if blocked, show the tap overlay.
(async function tryAutoplay(){
  try {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    // Some browsers require a gesture: state will remain "suspended"
    if(audioCtx.state === "suspended") {
      // Show overlay for one-tap start
      audioGate.classList.add("open");
      audioGate.setAttribute("aria-hidden", "false");
      return;
    }
    playFurEliseIntro(audioCtx);
  } catch {
    // If AudioContext cannot be created, do nothing.
  }
})();
