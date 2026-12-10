/* =========================================================
   RR GAMES  |  script.js
   ========================================================= */

const WHATSAPP = "5511972161784";
const IMG = "assets/produtos/";

/* ---------------------------------------------------------
   CATÁLOGO (sem preços: o valor depende dos itens do kit e sai na cotação)
   cat: atari | nintendo | playstation | xbox  (o logo vem de assets/logos/<cat>.png)
   models: opcional. Cada modelo tem nome, ano, foto e uma frase.
   Para adicionar fotos, coloque os arquivos em assets/produtos/ e liste aqui.
   A ordem desta lista é a ordem da vitrine.
   --------------------------------------------------------- */
const PRODUCTS = [
  {
    id: 9, title: "Atari 2600", brand: "Atari", cat: "atari", tag: "3 modelos",
    items: ["Console Atari 2600", "1 Joystick", "Fonte", "Cabo de vídeo"],
    models: [
      { name: "Madeira", year: 1980, img: "atari-wood.jpg", note: "O visual clássico, com a frente em madeira e 4 chaves." },
      { name: "Vader", year: 1982, img: "atari-vader.jpg", note: "Todo preto. Os fãs apelidaram de Darth Vader." },
      { name: "Jr", year: 1986, img: "atari-jr.jpg", note: "A versão compacta, com faixa prateada na frente." },
    ],
  },
  {
    id: 2, title: "Super Nintendo Baby", brand: "Nintendo", cat: "nintendo",
    images: ["snes-baby-1.png", "snes-baby-2.png", "snes-baby-3.png", "snes-baby-4.png", "snes-baby-5.png"],
    items: ["Super Nintendo SNES Baby Americano (roda jogos originais e réplica)", "1 Controle", "1 Fonte", "1 Cabo RF", "1 Jogo (Bomberman)"],
  },
  {
    id: 3, title: "Super Nintendo FAT", brand: "Nintendo", cat: "nintendo",
    images: ["snes-fat-1.png", "snes-fat-2.png", "snes-fat-3.png", "snes-fat-4.png", "snes-fat-5.png"],
    items: ["Super Nintendo SNES FAT Americano (roda jogos originais e réplica)", "1 Controle", "1 Fonte", "1 Cabo AV", "1 Jogo (Pac-Man)"],
  },
  {
    id: 4, title: "Nintendo 64 Americano", brand: "Nintendo", cat: "nintendo", tag: "Desbloqueado",
    images: ["n64-1.jpg", "n64-2.jpg", "n64-3.jpg"],
    items: ["Nintendo 64 Americano desbloqueado", "1 Controle", "1 Fonte", "1 Cabo AV", "1 Jumper Pack", "1 Cartão de memória"],
  },
  {
    id: 10, title: "PlayStation 1", brand: "Sony", cat: "playstation", tag: "2 modelos",
    items: ["Console PlayStation 1", "1 Controle", "Fonte / cabo de força", "Cabo AV"],
    models: [
      { name: "Fat", year: 1994, img: "ps1-fat.jpg", note: "O cinza clássico que levou o CD para os videogames." },
      { name: "PSone", year: 2000, img: "ps1-psone.jpg", note: "Versão compacta e arredondada do PS1." },
    ],
  },
  {
    id: 6, title: "PlayStation 2 FAT", brand: "Sony", cat: "playstation", tag: "10 jogos",
    images: ["ps2-fat-1.png", "ps2-fat-2.png", "ps2-fat-3.png", "ps2-fat-4.png"],
    items: ["PlayStation 2 FAT desbloqueado com OPL", "1 Controle original", "1 Fonte original", "1 Cabo AV original", "10 Jogos à sua escolha no OPL", "Memory Card 8MB original", "Leitor de disco 100% funcionando"],
  },
  {
    id: 7, title: "PlayStation 3", brand: "Sony", cat: "playstation", tag: "3 modelos",
    items: ["Console PlayStation 3", "1 Controle DualShock 3", "Cabo de força", "Cabo de vídeo"],
    models: [
      { name: "Fat", year: 2006, img: "ps3-fat.jpg", note: "O primeiro PS3, com acabamento preto brilhante. Visual imponente na estante." },
      { name: "Slim", year: 2009, img: "ps3-slim.jpg", note: "Menor, mais leve e mais silencioso que o Fat." },
      { name: "Super Slim", year: 2012, img: "ps3-superslim.jpg", note: "O mais compacto. O disco entra por uma tampa deslizante em cima." },
    ],
  },
  {
    id: 8, title: "Xbox 360", brand: "Microsoft", cat: "xbox", tag: "4 modelos",
    items: ["Console Xbox 360", "1 Controle", "Fonte / cabo de força", "Cabo de vídeo"],
    models: [
      { name: "Fat", year: 2005, img: "x360-fat.jpg", note: "O branco clássico que abriu a geração." },
      { name: "Elite", year: 2007, img: "x360-elite.jpg", note: "Versão toda preta, já com saída HDMI." },
      { name: "Slim", year: 2010, img: "x360-slim.jpg", note: "Wi-Fi integrado e acabamento preto brilhante." },
      { name: "Super Slim", year: 2013, img: "x360-e.jpg", note: "O último 360, com visual inspirado no Xbox One." },
    ],
  },
];

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const waLink = (msg) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
const imagesOf = (p, mi = 0) => (p.models ? [p.models[mi].img] : p.images).map((f) => IMG + f);
const fullName = (p, mi) => (p.models ? `${p.title} ${p.models[mi].name}` : p.title);

// foto que ainda não existe vira um placeholder em vez de ícone quebrado
window.imgFallback = (img) => {
  const ph = document.createElement("div");
  ph.className = "img-missing";
  ph.innerHTML = "<span>📷</span>Fotos em breve";
  img.replaceWith(ph);
};

/* ---------- Loader ---------- */
setTimeout(() => {
  $("#loader").classList.add("done");
  $(".hero-content").classList.add("in");
}, reduceMotion ? 0 : 1400);

$("#year").textContent = new Date().getFullYear();

/* ---------- Nav ---------- */
const nav = $("#nav");
const burger = $("#burger");
const navLinks = $("#navLinks");
window.addEventListener("scroll", () => nav.classList.toggle("scrolled", scrollY > 40), { passive: true });
burger.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  burger.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", open);
});
$$("#navLinks a").forEach((a) => a.addEventListener("click", () => {
  navLinks.classList.remove("open");
  burger.classList.remove("open");
  burger.setAttribute("aria-expanded", false);
}));

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      $$("#navLinks a").forEach((a) => a.classList.toggle("current", a.getAttribute("href") === "#" + e.target.id));
    }
  });
}, { rootMargin: "-45% 0px -50% 0px" });
$$("#loja, #impressao3d, #sobre, #duvidas, #contato").forEach((s) => navObserver.observe(s));

/* ---------- Banner dos mundos ---------- */
const worlds = $$(".world");
const dotsWrap = $("#worldDots");
let current = 0;
let worldTimer;

worlds.forEach((w, i) => {
  const dot = document.createElement("button");
  dot.setAttribute("aria-label", "Mostrar " + $("strong", w).textContent);
  dot.addEventListener("click", () => { setWorld(i); restartWorlds(); });
  dotsWrap.appendChild(dot);
  w.addEventListener("click", () => { setWorld(i); restartWorlds(); });
  w.addEventListener("mouseenter", () => { if (matchMedia("(hover: hover)").matches) { setWorld(i); restartWorlds(); } });
  w.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setWorld(i); restartWorlds(); } });
});

function setWorld(i) {
  current = i;
  worlds.forEach((w, j) => w.classList.toggle("active", j === i));
  $$("button", dotsWrap).forEach((d, j) => d.classList.toggle("active", j === i));
  const title = $(".world-label strong", worlds[i]);
  title.style.animation = "none";
  void title.offsetWidth;
  title.style.animation = "";
}
function restartWorlds() {
  clearInterval(worldTimer);
  if (!reduceMotion) worldTimer = setInterval(() => setWorld((current + 1) % worlds.length), 4200);
}
setWorld(0);
restartWorlds();

function onSwipe(el, cb) {
  let sx = null, sy = null;
  el.addEventListener("touchstart", (e) => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
  el.addEventListener("touchend", (e) => {
    if (sx === null) return;
    const dx = e.changedTouches[0].clientX - sx;
    const dy = e.changedTouches[0].clientY - sy;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) cb(dx < 0 ? 1 : -1);
    sx = null;
  });
}
onSwipe($("#worlds"), (d) => { setWorld((current + d + worlds.length) % worlds.length); restartWorlds(); });

// parallax leve: a imagem do banner ativo acompanha o mouse
$("#worlds").addEventListener("mousemove", (e) => {
  if (reduceMotion) return;
  const r = e.currentTarget.getBoundingClientRect();
  const x = ((e.clientX - r.left) / r.width - 0.5) * 2;
  const y = ((e.clientY - r.top) / r.height - 0.5) * 2;
  e.currentTarget.style.setProperty("--px", `${x * -14}px`);
  e.currentTarget.style.setProperty("--py", `${y * -10}px`);
});

/* =========================================================
   LOJA (vitrine de cotação: sem preços)
   ========================================================= */
const productsEl = $("#products");
const selectedModel = {}; // id -> índice do modelo escolhido no card
let currentFilter = "all";

function cardHTML(p) {
  const mi = selectedModel[p.id] || 0;
  const img = imagesOf(p, mi)[0];
  const models = p.models
    ? `<div class="model-chips" role="radiogroup" aria-label="Modelo">${p.models.map((m, i) =>
        `<button class="mchip ${i === mi ? "on" : ""}" data-model="${i}" role="radio" aria-checked="${i === mi}">${m.name}</button>`).join("")}</div>`
    : "";
  return `
  <article class="product glass" data-id="${p.id}" data-cat="${p.cat}">
    <button class="cover" data-open aria-label="Ver detalhes de ${p.title}">
      <img class="cover-logo logo-${p.cat}" src="assets/logos/${p.cat}.png" alt="${p.brand}">
      ${p.tag ? `<span class="cover-type">${p.tag}</span>` : ""}
      <img src="${img}" alt="${fullName(p, mi)}" loading="lazy" onerror="imgFallback(this)">
      <span class="cover-hint">Ver fotos e itens</span>
    </button>
    <div class="product-body">
      <h3>${p.title}</h3>
      ${models}
      <small class="model-note">${p.models ? `${p.models[mi].year} · ${p.models[mi].note}` : `${p.items.length} itens no kit`}</small>
      <div class="product-foot">
        <span class="quote-label">Sob cotação</span>
        <button class="add-btn" data-add aria-label="Adicionar ${p.title} ao pedido">+</button>
      </div>
    </div>
  </article>`;
}

function renderProducts() {
  const list = PRODUCTS.filter((p) => currentFilter === "all" || p.cat === currentFilter);
  productsEl.innerHTML = list.map(cardHTML).join("");
  $$(".product", productsEl).forEach((c, i) => {
    c.style.animationDelay = i * 0.05 + "s";
    c.classList.add("enter");
  });
}

function applyFilter(f) {
  currentFilter = f;
  $$(".filter").forEach((b) => b.classList.toggle("active", b.dataset.filter === f));
  renderProducts();
}
$$(".filter").forEach((b) => b.addEventListener("click", () => applyFilter(b.dataset.filter)));
$$(".cat-card[data-filter]").forEach((c) => c.addEventListener("click", () => applyFilter(c.dataset.filter)));
renderProducts();

productsEl.addEventListener("click", (e) => {
  const card = e.target.closest(".product[data-id]");
  if (!card) return;
  const p = PRODUCTS.find((x) => x.id === +card.dataset.id);

  const chip = e.target.closest(".mchip");
  if (chip) {
    selectedModel[p.id] = +chip.dataset.model;
    swapCardModel(card, p);
    return;
  }
  const add = e.target.closest("[data-add]");
  if (add) { addToCart(p.id, selectedModel[p.id] || 0, add); return; }
  if (e.target.closest("[data-open]")) openModal(p.id, selectedModel[p.id] || 0);
});

// troca o modelo no card com animação, sem redesenhar a grade inteira
function swapCardModel(card, p) {
  const mi = selectedModel[p.id];
  const img = $(".cover img:not(.cover-logo)", card);
  $$(".mchip", card).forEach((c, i) => { c.classList.toggle("on", i === mi); c.setAttribute("aria-checked", i === mi); });
  $(".model-note", card).textContent = `${p.models[mi].year} · ${p.models[mi].note}`;
  if (!img) return;
  img.classList.add("swap-out");
  setTimeout(() => {
    img.src = imagesOf(p, mi)[0];
    img.alt = fullName(p, mi);
    img.classList.remove("swap-out");
    img.classList.add("swap-in");
    setTimeout(() => img.classList.remove("swap-in"), 500);
  }, 220);
}

/* =========================================================
   DETALHE DO CONSOLE (modal com galeria)
   ========================================================= */
const modal = $("#modal");
let mProduct = null, mModel = 0, mIndex = 0, mImages = [], lastFocus = null;

function openModal(id, model = 0) {
  mProduct = PRODUCTS.find((p) => p.id === id);
  mModel = model;
  lastFocus = document.activeElement;
  fillModal();
  modal.hidden = false;
  requestAnimationFrame(() => modal.classList.add("open"));
  document.body.classList.add("lock");
  $(".modal-close", modal).focus();
}
function closeModal() {
  modal.classList.remove("open");
  document.body.classList.remove("lock");
  setTimeout(() => { modal.hidden = true; }, 350);
  if (lastFocus) lastFocus.focus();
}

function fillModal() {
  const p = mProduct;
  mImages = imagesOf(p, mModel);
  mIndex = 0;

  $("#mBrand").src = `assets/logos/${p.cat}-white.png`;
  $("#mBrand").alt = p.brand;
  $("#mBrand").className = `m-brand logo-${p.cat}`;
  $("#mTitle").textContent = fullName(p, mModel);
  $("#mModels").innerHTML = p.models
    ? `<p class="m-label">Escolha o modelo</p><div class="model-chips big">${p.models.map((m, i) =>
        `<button class="mchip ${i === mModel ? "on" : ""}" data-mm="${i}">${m.name}<small>${m.year}</small></button>`).join("")}</div>
       <p class="m-note">${p.models[mModel].note}</p>`
    : "";
  $("#mPrice").innerHTML = `<strong>Valor sob cotação</strong><span>O valor depende dos itens do kit. Quer mais controles ou jogos? Escreva nas observações do pedido.</span>`;
  $("#mItems").innerHTML = `<li class="m-items-title">Kit base</li>` + p.items.map((it) => `<li><svg viewBox="0 0 24 24"><rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 11v3M5.5 12.5h3"/><circle cx="16" cy="11.5" r="1"/><circle cx="18" cy="13.5" r="1"/></svg>${it}</li>`).join("");
  const msg = `Olá, RR Games! Quero uma cotação do ${fullName(p, mModel)}.`;
  $("#mActions").innerHTML = `
    <button class="btn btn-primary" id="mAdd">Adicionar ao pedido</button>
    <a class="btn btn-glass" href="${waLink(msg)}" target="_blank" rel="noopener">Cotar só este no WhatsApp</a>`;

  $("#mTrack").innerHTML = mImages.map((src, i) => `<div class="m-slide"><img src="${src}" alt="${fullName(p, mModel)}, foto ${i + 1}" onerror="imgFallback(this)"></div>`).join("");
  $("#mThumbs").innerHTML = mImages.length > 1
    ? mImages.map((src, i) => `<button class="m-thumb" data-i="${i}" aria-label="Foto ${i + 1}"><img src="${src}" alt="" onerror="this.parentElement.remove()"></button>`).join("")
    : "";
  $("#mStage").classList.toggle("single", mImages.length < 2);
  goSlide(0);
}

function goSlide(i) {
  if (!mImages.length) return;
  mIndex = (i + mImages.length) % mImages.length;
  $("#mTrack").style.transform = `translateX(-${mIndex * 100}%)`;
  $$(".m-thumb").forEach((t) => t.classList.toggle("on", +t.dataset.i === mIndex));
}

$("#mPrev").addEventListener("click", () => goSlide(mIndex - 1));
$("#mNext").addEventListener("click", () => goSlide(mIndex + 1));
onSwipe($("#mStage"), (d) => goSlide(mIndex + d));
modal.addEventListener("click", (e) => {
  if (e.target.closest("[data-close]")) return closeModal();
  const t = e.target.closest(".m-thumb");
  if (t) return goSlide(+t.dataset.i);
  const mm = e.target.closest("[data-mm]");
  if (mm) {
    mModel = +mm.dataset.mm;
    selectedModel[mProduct.id] = mModel;
    fillModal();
    const card = $(`.product[data-id="${mProduct.id}"]`);
    if (card) swapCardModel(card, mProduct);
    return;
  }
  const add = e.target.closest("#mAdd");
  if (add) addToCart(mProduct.id, mModel, add);
});
document.addEventListener("keydown", (e) => {
  if (modal.hidden) return;
  if (e.key === "Escape") closeModal();
  if (e.key === "ArrowLeft") goSlide(mIndex - 1);
  if (e.key === "ArrowRight") goSlide(mIndex + 1);
});

/* =========================================================
   PEDIDO DE COTAÇÃO (carrinho que envia para o WhatsApp)
   ========================================================= */
let cart = [];
try { cart = JSON.parse(localStorage.getItem("rrgames-pedido")) || []; } catch (e) { cart = []; }
cart = cart.filter((c) => PRODUCTS.some((p) => p.id === c.id && (!p.models || p.models[c.m])));
const saveCart = () => { try { localStorage.setItem("rrgames-pedido", JSON.stringify(cart)); } catch (e) {} };

function addToCart(id, m, btn) {
  const item = cart.find((c) => c.id === id && c.m === m);
  item ? item.qty++ : cart.push({ id, m, qty: 1 });
  saveCart();
  renderCart();
  flyToCart(btn);
  btn.classList.remove("added"); void btn.offsetWidth; btn.classList.add("added");
  toast("Adicionado ao pedido 🎮");
}
function changeQty(id, m, d) {
  const item = cart.find((c) => c.id === id && c.m === m);
  if (!item) return;
  item.qty += d;
  if (item.qty <= 0) cart = cart.filter((c) => c !== item);
  saveCart();
  renderCart();
}

function renderCart() {
  const count = cart.reduce((s, c) => s + c.qty, 0);
  const cc = $("#cartCount");
  if (cc.textContent !== String(count)) { cc.textContent = count; cc.classList.remove("pop"); void cc.offsetWidth; cc.classList.add("pop"); }
  const list = $("#cartItems");
  if (!cart.length) {
    list.innerHTML = `<li class="cart-empty" style="background:none;display:block"><b>👾</b>Seu pedido está vazio.<br>Escolha um console e toque no +.</li>`;
  } else {
    list.innerHTML = cart.map((c) => {
      const p = PRODUCTS.find((x) => x.id === c.id);
      return `<li>
        <span class="ci-icon"><img src="${imagesOf(p, c.m)[0]}" alt="" onerror="this.remove()"></span>
        <div class="ci-info"><strong>${fullName(p, c.m)}</strong><span>Sob cotação</span></div>
        <div class="qty"><button data-q="-1" data-id="${p.id}" data-m="${c.m}" aria-label="Diminuir">−</button><span>${c.qty}</span><button data-q="1" data-id="${p.id}" data-m="${c.m}" aria-label="Aumentar">+</button></div>
      </li>`;
    }).join("");
  }
  $("#cartSummary").textContent = count ? `${count} ${count > 1 ? "itens" : "item"} no pedido` : "Nenhum item ainda";
}
renderCart();

$("#cartItems").addEventListener("click", (e) => {
  const b = e.target.closest("button[data-q]");
  if (b) changeQty(+b.dataset.id, +b.dataset.m, +b.dataset.q);
});

const cartEl = $("#cart"), overlay = $("#cartOverlay");
const openCart = () => { cartEl.classList.add("open"); overlay.classList.add("show"); document.body.classList.add("lock"); };
const closeCart = () => { cartEl.classList.remove("open"); overlay.classList.remove("show"); if (modal.hidden) document.body.classList.remove("lock"); };
$("#cartBtn").addEventListener("click", openCart);
$("#cartClose").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeCart(); });

$("#checkout").addEventListener("click", () => {
  if (!cart.length) { toast("Adicione algum console primeiro 😉"); return; }
  const lines = cart.map((c) => `• ${c.qty}x ${fullName(PRODUCTS.find((x) => x.id === c.id), c.m)}`);
  const notes = $("#cartNotes").value.trim();
  const msg = `Olá, RR Games! Quero uma cotação para:\n\n${lines.join("\n")}${notes ? `\n\nObservações: ${notes}` : ""}`;
  window.open(waLink(msg), "_blank");
});

function flyToCart(btn) {
  if (reduceMotion) return;
  const from = btn.getBoundingClientRect();
  const to = $("#cartBtn").getBoundingClientRect();
  const dot = document.createElement("span");
  dot.className = "flying-dot";
  dot.style.left = from.left + from.width / 2 - 9 + "px";
  dot.style.top = from.top + from.height / 2 - 9 + "px";
  document.body.appendChild(dot);
  requestAnimationFrame(() => {
    dot.style.transform = `translate(${to.left - from.left}px, ${to.top - from.top}px) scale(.4)`;
    dot.style.opacity = ".3";
  });
  setTimeout(() => dot.remove(), 800);
}

/* ---------- Toast ---------- */
let toastT;
function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastT);
  toastT = setTimeout(() => t.classList.remove("show"), 2200);
}

/* ---------- Impressora 3D (constrói a figura em loop) ---------- */
const figure = $(".figure");
const pctEl = $("#printPct"), layerEl = $("#printLayer");
const gantry = $(".gantry");
let printP = 0;
function printLoop() {
  printP += 0.25;
  if (printP > 115) printP = 0;
  const p = Math.min(printP, 100);
  figure.style.setProperty("--clip", 100 - p + "%");
  gantry.style.top = 8 + (86 - p * 0.86) * 0.98 + "%";
  pctEl.textContent = Math.round(p) + "%";
  layerEl.textContent = Math.round(p * 4.2);
  requestAnimationFrame(printLoop);
}
let printStarted = false;
new IntersectionObserver((en) => {
  if (en[0].isIntersecting && !printStarted) {
    printStarted = true;
    if (reduceMotion) { figure.style.setProperty("--clip", "0%"); pctEl.textContent = "100%"; }
    else printLoop();
  }
}, { threshold: 0.2 }).observe($(".printer"));

/* ---------- Vitrine de impressões (avança sozinha a cada 2,5 s) ---------- */
(function printsCarousel() {
  const track = $("#printsTrack"), viewport = $("#printsViewport"), dotsEl = $("#printsDots");
  if (!track) return;
  const cards = $$(".print-card", track);
  let idx = 0, timer = null;
  const perView = () => parseInt(getComputedStyle(track.parentElement.parentElement).getPropertyValue("--per"), 10) || 1;
  const stops = () => Math.max(1, cards.length - perView() + 1);

  function renderDots() {
    dotsEl.innerHTML = "";
    for (let i = 0; i < stops(); i++) {
      const b = document.createElement("button");
      b.setAttribute("aria-label", "Ir para a peça " + (i + 1));
      b.addEventListener("click", () => { go(i); restart(); });
      dotsEl.appendChild(b);
    }
  }
  function go(i) {
    const n = stops();
    idx = ((i % n) + n) % n;
    track.style.transform = `translateX(${cards[0].offsetLeft - cards[idx].offsetLeft}px)`;
    $$("button", dotsEl).forEach((b, j) => b.classList.toggle("active", j === idx));
  }
  function restart() {
    clearInterval(timer);
    timer = setInterval(() => go(idx + 1), 2500);
  }

  viewport.addEventListener("mouseenter", () => clearInterval(timer));
  viewport.addEventListener("mouseleave", restart);
  let lastStops = stops();
  addEventListener("resize", () => {
    if (stops() !== lastStops) { lastStops = stops(); renderDots(); }
    go(idx);
  });

  renderDots();
  go(0);
  restart();
})();

$$("[data-wa]").forEach((a) => { a.href = waLink(a.dataset.wa || "Olá, RR Games!"); a.target = "_blank"; a.rel = "noopener"; });

/* ---------- Reveal ao rolar ---------- */
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); revealObs.unobserve(e.target); }
  });
}, { threshold: 0.12 });
$$(".reveal").forEach((el) => {
  if (el.classList.contains("hero-content")) return;
  const sibs = $$(":scope > .reveal", el.parentElement);
  el.style.setProperty("--d", Math.min(sibs.indexOf(el), 6) * 0.08 + "s");
  revealObs.observe(el);
});

/* ---------- Tilt 3D, botões magnéticos e brilho do cursor ---------- */
if (matchMedia("(hover: hover)").matches && !reduceMotion) {
  $$(".tilt").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      card.style.transform = `perspective(800px) rotateX(${(0.5 - y) * 12}deg) rotateY(${(x - 0.5) * 12}deg) translateY(-6px)`;
      card.style.setProperty("--mx", x * 100 + "%");
      card.style.setProperty("--my", y * 100 + "%");
    });
    card.addEventListener("mouseleave", () => { card.style.transform = ""; });
  });

  $$(".magnetic").forEach((b) => {
    b.addEventListener("mousemove", (e) => {
      const r = b.getBoundingClientRect();
      b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px, ${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
    });
    b.addEventListener("mouseleave", () => { b.style.transform = ""; });
  });

  const glow = $(".cursor-glow");
  const colors = ["56,182,255", "255,49,49", "0,191,99", "255,222,89"];
  let ci = 0;
  window.addEventListener("mousemove", (e) => { glow.style.left = e.clientX + "px"; glow.style.top = e.clientY + "px"; }, { passive: true });
  setInterval(() => { ci = (ci + 1) % colors.length; glow.style.background = `radial-gradient(circle, rgba(${colors[ci]},.14), transparent 65%)`; }, 2500);
}

/* ---------- Partículas de pixel no fundo ---------- */
(function pixels() {
  const c = $("#pixels");
  const ctx = c.getContext("2d");
  const cols = ["#ff3131", "#00bf63", "#38b6ff", "#ffde59"];
  let W, H, parts = [];
  const resize = () => {
    W = c.width = innerWidth; H = c.height = innerHeight;
    const n = Math.min(60, Math.floor(W / 24));
    parts = Array.from({ length: n }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      s: 2 + Math.floor(Math.random() * 3) * 2,
      v: 0.15 + Math.random() * 0.45,
      c: cols[Math.floor(Math.random() * 4)],
      a: 0.15 + Math.random() * 0.4,
    }));
  };
  resize();
  addEventListener("resize", resize);
  if (reduceMotion) return;
  (function draw() {
    ctx.clearRect(0, 0, W, H);
    parts.forEach((p) => {
      p.y -= p.v;
      if (p.y < -10) { p.y = H + 10; p.x = Math.random() * W; }
      ctx.globalAlpha = p.a;
      ctx.fillStyle = p.c;
      ctx.fillRect(Math.round(p.x), Math.round(p.y), p.s, p.s);
    });
    requestAnimationFrame(draw);
  })();
})();

/* ---------- Easter egg: código Konami ---------- */
const konami = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
let kIdx = 0;
document.addEventListener("keydown", (e) => {
  if (!modal.hidden) return;
  kIdx = e.key === konami[kIdx] ? kIdx + 1 : (e.key === konami[0] ? 1 : 0);
  if (kIdx === konami.length) {
    kIdx = 0;
    document.body.animate([{ filter: "hue-rotate(0)" }, { filter: "hue-rotate(360deg)" }], { duration: 1600 });
    toast("🕹️ +30 vidas! Você é das antigas.");
  }
});
