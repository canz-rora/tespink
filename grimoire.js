/* =========================================================
   ✏️ EDIT BAGIAN INI UNTUK PERSONALISASI
   ========================================================= */
const CONFIG = {
  nama: "Sayangku",       // panggilan pacar kamu
  dari: "Pacarmu",        // nama / panggilan kamu
  sambutan:
    "Buku ini isinya sihir-sihir kecil yang cuma berlaku buat kamu. Siap-siap ya, bakal banyak yang bikin kamu senyum-senyum sendiri 💕",
  ramuan: [
    ["1 sendok", "tawa kamu yang renyah"],
    ["2 genggam", "pelukan hangat"],
    ["1 cubit", "kesabaran buat aku yang suka ngeselin"],
    ["Sebanyak-banyaknya", "makan enak bareng"]
  ],
  alasan: [
    "Kamu bikin hari-hariku lebih berwarna",
    "Senyum kamu itu obat paling manjur",
    "Kamu selalu ada, bahkan pas aku lagi kusut",
    "Kamu apa adanya, dan itu favoritku"
  ],
  tarot: [
    "Hari ini bakal ada yang kangen sama kamu 💭",
    "Kamu lebih cantik dari yang kamu kira ✨",
    "Bakal ada traktiran dadakan 🍰",
    "Kamu itu rumah buat seseorang 🏡",
    "Hal baik lagi jalan menuju kamu 🌷"
  ],
  mantra: "✨ Abra-kadabra, cinta kita nggak ada habisnya! ✨",
  segel: "Terima kasih udah jadi penyihir paling manis di hidupku."
};
/* ========================================================= */

const $ = (s) => document.querySelector(s);
const bookEl = $("#book");

/* ---------- Isi halaman ---------- */
let n = 0;
const r = (html, extra = "") => `<div class="rise" style="--i:${n++}" ${extra}>${html}</div>`;

const pages = [
  // 0 — Cover
  () => `<div class="cover">
      <div class="ribbon"></div>
      <div class="stars">✦ ✧ ✦</div>
      <div class="emblem">🔮</div>
      <h1>Grimoire<br>Cinta</h1>
      <p class="owner">milik ${CONFIG.nama} 🎀</p>
      <div class="clasp">🎀</div>
    </div>`,

  // 1 — Sambutan
  () => { n = 0; return `<div class="paper" data-corner="🌸">
      ${r(`<h2>Halo, penyihir kecilku ✨</h2>`)}
      ${r(`<p>${CONFIG.sambutan}</p>`)}
      ${r(`<p style="font-size:2.4rem">🦄🌈🧚‍♀️</p>`)}
      ${r(`<p class="sub">geser / ketuk › untuk lanjut</p>`)}
    </div>`; },

  // 2 — Ramuan
  () => { n = 0; return `<div class="paper" data-corner="🧪">
      ${r(`<h2>Resep Ramuan Bahagia 🧪</h2>`)}
      <ul class="list">
        ${CONFIG.ramuan.map(([a, b]) => `<li class="rise" style="--i:${n++}"><b>${a}</b> ${b}</li>`).join("")}
      </ul>
      ${r(`<p class="sub">Aduk pelan-pelan sambil mikirin aku 😚</p>`)}
    </div>`; },

  // 3 — Alasan
  () => { n = 0; return `<div class="paper" data-corner="💗">
      ${r(`<h2>Kenapa Aku Sayang Kamu 💗</h2>`)}
      <ul class="list">
        ${CONFIG.alasan.map((t) => `<li class="rise" style="--i:${n++}">✔️ ${t}</li>`).join("")}
      </ul>
    </div>`; },

  // 4 — Tarot
  () => {
    n = 0;
    const picks = [...CONFIG.tarot].sort(() => Math.random() - 0.5).slice(0, 3);
    return `<div class="paper" data-corner="🔮">
      ${r(`<h2>Ramalan Hari Ini 🔮</h2>`)}
      ${r(`<p class="sub">Ketuk kartunya satu-satu~</p>`)}
      <div class="tarot rise" style="--i:${n++}">
        ${picks.map((t) => `<div class="tcard"><div class="in"><div class="f">🌙</div><div class="b">${t}</div></div></div>`).join("")}
      </div>
    </div>`;
  },

  // 5 — Segel terakhir
  () => { n = 0; return `<div class="paper" data-corner="💌">
      ${r(`<h2>Segel Terakhir 💌</h2>`)}
      ${r(`<p>${CONFIG.segel}</p>`)}
      ${r(`<button class="btn" id="castBtn">Ucapkan Mantra ✨</button>`)}
      ${r(`<p id="spell"></p>`)}
      ${r(`<p class="sign">— ${CONFIG.dari} 💖</p>`)}
    </div>`; }
];

const leaves = pages.map((fn, i) => {
  const el = document.createElement("div");
  el.className = "leaf";
  el.style.zIndex = pages.length - i;
  el.innerHTML = fn();
  bookEl.appendChild(el);
  return el;
});

/* ---------- Navigasi ---------- */
let idx = 0;
const dots = $("#dots");
leaves.forEach(() => dots.appendChild(document.createElement("i")));
const bgm = $("#bgm");
let musicStarted = false;

function update() {
  leaves.forEach((l, i) => l.classList.toggle("current", i === idx));
  [...dots.children].forEach((d, i) => d.classList.toggle("on", i === idx));
  $("#prev").disabled = idx === 0;
  $("#next").disabled = idx === leaves.length - 1;
  $("#hint").textContent = idx === 0 ? "Ketuk buku untuk membukanya ✨" : "";
}
function next() {
  if (idx >= leaves.length - 1) return;
  leaves[idx].classList.add("turned");
  idx++;
  update();
  burst(12);
  if (!musicStarted) {
    musicStarted = true;
    bgm.volume = 0.7;
    bgm.play().then(() => $("#musicBtn").classList.remove("hidden")).catch(() => {});
  }
}
function prev() {
  if (idx <= 0) return;
  idx--;
  leaves[idx].classList.remove("turned");
  update();
}
$("#next").onclick = next;
$("#prev").onclick = prev;
leaves[0].addEventListener("click", next);
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") next();
  if (e.key === "ArrowLeft") prev();
});
let sx = null;
document.addEventListener("touchstart", (e) => (sx = e.touches[0].clientX), { passive: true });
document.addEventListener("touchend", (e) => {
  if (sx === null) return;
  const dx = e.changedTouches[0].clientX - sx;
  if (Math.abs(dx) > 60) dx < 0 ? next() : prev();
  sx = null;
});
$("#musicBtn").onclick = () => {
  if (bgm.paused) { bgm.play(); $("#musicBtn").textContent = "🎵"; }
  else { bgm.pause(); $("#musicBtn").textContent = "🔇"; }
};
update();

/* ---------- Kartu tarot ---------- */
document.querySelectorAll(".tcard").forEach((c) =>
  c.addEventListener("click", () => { c.classList.toggle("open"); burst(8); })
);

/* ---------- Mantra ---------- */
$("#castBtn").addEventListener("click", async () => {
  const out = $("#spell");
  out.textContent = "";
  burst(120);
  for (const ch of CONFIG.mantra) { out.textContent += ch; await new Promise((r) => setTimeout(r, 45)); }
});

/* ---------- Kelopak sakura jatuh ---------- */
const petalEmoji = ["🌸", "💮", "🎀", "✨", "💗"];
setInterval(() => {
  const p = document.createElement("span");
  p.className = "petal";
  p.textContent = petalEmoji[Math.floor(Math.random() * petalEmoji.length)];
  p.style.left = Math.random() * 100 + "vw";
  p.style.fontSize = 14 + Math.random() * 16 + "px";
  p.style.setProperty("--dx", (Math.random() - 0.5) * 160 + "px");
  p.style.animationDuration = 7 + Math.random() * 6 + "s";
  $("#petals").appendChild(p);
  setTimeout(() => p.remove(), 13000);
}, 600);

/* ---------- Jejak glitter kursor ---------- */
let lastSpark = 0;
document.addEventListener("pointermove", (e) => {
  const now = Date.now();
  if (now - lastSpark < 50) return;
  lastSpark = now;
  const s = document.createElement("span");
  s.className = "sparkle";
  s.textContent = Math.random() > 0.5 ? "✦" : "♡";
  s.style.left = e.clientX + "px";
  s.style.top = e.clientY + "px";
  s.style.fontSize = 10 + Math.random() * 12 + "px";
  document.body.appendChild(s);
  setTimeout(() => s.remove(), 800);
});

/* ---------- Confetti hati ---------- */
const cv = $("#fx"), ctx = cv.getContext("2d");
const fit = () => { cv.width = innerWidth; cv.height = innerHeight; };
addEventListener("resize", fit); fit();
let parts = [];
const sym = ["💖", "💗", "💕", "🌸", "✨", "🎀"];
function burst(count = 40) {
  for (let i = 0; i < count; i++) {
    parts.push({
      x: innerWidth / 2 + (Math.random() - 0.5) * 120,
      y: innerHeight / 2,
      vx: (Math.random() - 0.5) * 12,
      vy: -4 - Math.random() * 9,
      s: 16 + Math.random() * 18,
      rot: 0, vr: (Math.random() - 0.5) * 0.2,
      t: sym[Math.floor(Math.random() * sym.length)]
    });
  }
}
(function loop() {
  ctx.clearRect(0, 0, cv.width, cv.height);
  parts = parts.filter((p) => p.y < cv.height + 40);
  for (const p of parts) {
    p.vy += 0.22; p.x += p.vx; p.y += p.vy; p.rot += p.vr;
    ctx.save();
    ctx.translate(p.x, p.y); ctx.rotate(p.rot);
    ctx.font = p.s + "px serif";
    ctx.fillText(p.t, 0, 0);
    ctx.restore();
  }
  requestAnimationFrame(loop);
})();
