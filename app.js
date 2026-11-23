/* =========================================================
   MURO — Posters de autor
   Las ilustraciones de los posters se generan en SVG, así que
   la página funciona sin imágenes externas. Para usar vuestras
   propias fotos basta con cambiar `art` por una URL de imagen
   (ver función posterMarkup).
   ========================================================= */

const FONT = 'font-family="Inter, Helvetica, Arial, sans-serif"';
let uidCounter = 0;
const uid = (p) => `${p}${++uidCounter}`;

function rng(seed) {
  return function () {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const svg = (inner) =>
  `<svg viewBox="0 0 250 350" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;

const label = (text, fill, y = 330) =>
  `<text x="125" y="${y}" text-anchor="middle" ${FONT} font-size="8" letter-spacing="3" fill="${fill}">${text}</text>`;

/* ---------- Ilustraciones ---------- */
const ART = {
  sol() {
    let lines = '';
    for (let i = 0; i < 7; i++) {
      const w = 130 - i * 17;
      lines += `<rect x="${125 - w / 2}" y="${214 + i * 13}" width="${w}" height="3" fill="#D9611E" opacity="${0.85 - i * 0.1}"/>`;
    }
    return svg(`<rect width="250" height="350" fill="#F1E4CC"/>
      <circle cx="125" cy="150" r="78" fill="#D9611E"/>
      <rect y="200" width="250" height="150" fill="#25344A"/>${lines}
      ${label('SOL DE TARDE', '#F1E4CC')}`);
  },

  bauhaus() {
    return svg(`<rect width="250" height="350" fill="#EEE8DC"/>
      <line x1="30" y1="40" x2="220" y2="40" stroke="#111" stroke-width="3"/>
      <circle cx="92" cy="120" r="60" fill="#E2A72E"/>
      <rect x="122" y="142" width="98" height="138" fill="#2F4B8C"/>
      <path d="M30 320 L30 220 A100 100 0 0 1 130 320 Z" fill="#C8402F"/>
      <circle cx="198" cy="92" r="12" fill="#111"/>
      <text x="220" y="335" text-anchor="end" ${FONT} font-size="8" letter-spacing="2" fill="#111">FORMA 01</text>`);
  },

  ondas() {
    let paths = '';
    for (let i = 0; i < 15; i++) {
      const y0 = 50 + i * 17;
      let d = `M0 ${y0}`;
      for (let x = 0; x <= 250; x += 10) d += ` L${x} ${(y0 + Math.sin(x / 24 + i * 0.55) * 9).toFixed(1)}`;
      paths += `<path d="${d}" fill="none" stroke="${i === 7 ? '#D9611E' : '#E8D5B5'}" stroke-width="${i === 7 ? 2.4 : 1.3}" opacity="${i === 7 ? 1 : 0.75}"/>`;
    }
    return svg(`<rect width="250" height="350" fill="#1D2836"/>${paths}${label('MAREA', '#E8D5B5', 335)}`);
  },

  cumbres() {
    const g = uid('sky');
    return svg(`<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#D5E1EA"/><stop offset="1" stop-color="#F4EEE5"/></linearGradient></defs>
      <rect width="250" height="350" fill="url(#${g})"/>
      <circle cx="172" cy="108" r="26" fill="#E9B48A"/>
      <polygon points="0,228 60,148 110,198 160,118 250,208 250,350 0,350" fill="#A5B8C8"/>
      <polygon points="0,262 70,190 130,250 190,178 250,238 250,350 0,350" fill="#61798F"/>
      <polygon points="0,302 90,240 150,290 210,250 250,280 250,350 0,350" fill="#2D4258"/>
      ${label('CUMBRES', '#E8EEF2', 332)}`);
  },

  orbita() {
    let rings = '';
    for (let r = 22; r <= 112; r += 15) rings += `<circle cx="125" cy="160" r="${r}" fill="none" stroke="#EDE6DA" stroke-width="0.9" opacity="${0.25 + r / 200}"/>`;
    const a = -0.7;
    return svg(`<rect width="250" height="350" fill="#121212"/>${rings}
      <circle cx="125" cy="160" r="10" fill="#EDE6DA"/>
      <circle cx="${125 + Math.cos(a) * 82}" cy="${160 + Math.sin(a) * 82}" r="8" fill="#D9611E"/>
      <circle cx="${125 + Math.cos(2.4) * 112}" cy="${160 + Math.sin(2.4) * 112}" r="4" fill="#EDE6DA"/>
      ${label('ÓRBITA', '#EDE6DA', 325)}`);
  },

  tipo() {
    return svg(`<rect width="250" height="350" fill="#E4552F"/>
      <text x="22" y="40" ${FONT} font-size="9" letter-spacing="2" fill="#111">MURO / TIPO 01</text>
      <text x="125" y="250" text-anchor="middle" ${FONT} font-weight="300" font-size="170" letter-spacing="-8" fill="#F5EFE6">Aa</text>
      <line x1="22" y1="300" x2="228" y2="300" stroke="#111" stroke-width="1"/>
      <text x="22" y="320" ${FONT} font-size="8" fill="#111">abcdefghijklmnñopqrstuvwxyz</text>`);
  },

  reticula() {
    let dots = '';
    for (let i = 0; i < 7; i++) {
      for (let j = 0; j < 9; j++) {
        const r = 2 + 9 * Math.abs(Math.sin(i * 0.7 + j * 0.5));
        const accent = i === 4 && j === 3;
        dots += `<circle cx="${35 + i * 30}" cy="${45 + j * 30}" r="${r.toFixed(1)}" fill="${accent ? '#D9611E' : '#111'}"/>`;
      }
    }
    return svg(`<rect width="250" height="350" fill="#F2EFE8"/>${dots}${label('RETÍCULA', '#111', 335)}`);
  },

  dunas() {
    const cols = ['#E8C590', '#DCA56A', '#C47D47', '#94542F', '#5E3322'];
    let bands = '';
    cols.forEach((c, i) => {
      const y = 150 + i * 38;
      bands += `<path d="M0 ${y} C 80 ${y - 42}, 160 ${y + 40}, 250 ${y - 12} L250 350 L0 350 Z" fill="${c}"/>`;
    });
    return svg(`<rect width="250" height="350" fill="#F3E1C2"/>
      <circle cx="72" cy="82" r="22" fill="#FFF6E8"/>${bands}${label('DUNAS', '#F3E1C2', 336)}`);
  },

  eclipse() {
    const g = uid('glow');
    return svg(`<defs><radialGradient id="${g}">
        <stop offset="0.68" stop-color="#F6C98F"/><stop offset="0.8" stop-color="#D9611E" stop-opacity=".55"/>
        <stop offset="1" stop-color="#D9611E" stop-opacity="0"/></radialGradient></defs>
      <rect width="250" height="350" fill="#0D0D0F"/>
      <circle cx="125" cy="160" r="104" fill="url(#${g})"/>
      <circle cx="129" cy="157" r="70" fill="#0D0D0F"/>
      ${label('ECLIPSE · 2026', '#F6C98F', 326)}`);
  },

  composicion() {
    return svg(`<rect width="250" height="350" fill="#F4F1EA"/>
      <rect x="20" y="20" width="130" height="170" fill="#2F4B8C"/>
      <rect x="158" y="20" width="72" height="80" fill="#E2A72E"/>
      <rect x="158" y="108" width="72" height="82" fill="#E6DFD1"/>
      <rect x="20" y="198" width="72" height="132" fill="#C8402F"/>
      <rect x="100" y="198" width="130" height="132" fill="#1B1B1B"/>
      <circle cx="165" cy="264" r="34" fill="#F4F1EA"/>`);
  },

  flora() {
    let leaves = '';
    for (let i = 0; i < 7; i++) {
      const side = i % 2 ? 1 : -1;
      const cy = 90 + i * 30;
      leaves += `<ellipse cx="${125 + side * 30}" cy="${cy}" rx="32" ry="11" fill="${i % 3 ? '#5F805E' : '#3F5D44'}" transform="rotate(${side * -28} ${125 + side * 30} ${cy})"/>`;
    }
    return svg(`<rect width="250" height="350" fill="#E8EEE3"/>
      <path d="M125 315 C 122 240, 130 160, 125 60" stroke="#3F5D44" stroke-width="2.4" fill="none"/>
      ${leaves}<ellipse cx="125" cy="58" rx="12" ry="22" fill="#5F805E"/>
      ${label('FLORA', '#3F5D44', 336)}`);
  },

  noche() {
    const g = uid('night');
    const r = rng(7);
    let stars = '';
    for (let i = 0; i < 46; i++) stars += `<circle cx="${(r() * 250).toFixed(1)}" cy="${(r() * 220).toFixed(1)}" r="${(0.4 + r() * 1.2).toFixed(2)}" fill="#F3E9D2" opacity="${(0.4 + r() * 0.6).toFixed(2)}"/>`;
    return svg(`<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#0E1830"/><stop offset="1" stop-color="#2B3A60"/></linearGradient></defs>
      <rect width="250" height="350" fill="url(#${g})"/>${stars}
      <circle cx="172" cy="92" r="30" fill="#F3E9D2"/>
      <circle cx="184" cy="84" r="27" fill="#16223E" opacity=".9"/>
      <path d="M0 270 C 60 240, 120 290, 250 250 L250 350 L0 350 Z" fill="#0A1224"/>
      ${label('NOCTURNO', '#F3E9D2', 334)}`);
  },

  pausa() {
    return svg(`<rect width="250" height="350" fill="#EDEBE6"/>
      <line x1="30" y1="210" x2="220" y2="210" stroke="#111" stroke-width="1"/>
      <rect x="150" y="196" width="28" height="14" fill="#D9611E"/>
      <text x="30" y="60" ${FONT} font-weight="300" font-size="30" letter-spacing="-1" fill="#111">pausa.</text>
      <text x="30" y="326" ${FONT} font-size="8" letter-spacing="2" fill="#7a7b7f">MURO — MINIMAL 03</text>`);
  },
};

/* ---------- Catálogo ---------- */
const FRAMES = { black: '#1b1b1b', oak: '#b8925f', white: '#ffffff' };

const PRODUCTS = [
  { id: 1,  name: 'Sol de tarde',  artist: 'Lucía Ferrer',  cat: 'Naturaleza', price: 39, art: 'sol',         frame: 'black', tag: 'Nuevo' },
  { id: 2,  name: 'Forma 01',      artist: 'Estudio Bau',   cat: 'Geométrico', price: 45, art: 'bauhaus',     frame: 'oak',   tag: 'Más vendido' },
  { id: 3,  name: 'Marea',         artist: 'Pau Climent',   cat: 'Abstracto',  price: 35, art: 'ondas',       frame: 'white' },
  { id: 4,  name: 'Cumbres',       artist: 'Irene Sala',    cat: 'Naturaleza', price: 42, art: 'cumbres',     frame: 'black' },
  { id: 5,  name: 'Órbita',        artist: 'Nil Romero',    cat: 'Abstracto',  price: 49, art: 'orbita',      frame: 'white', tag: 'Edición limitada' },
  { id: 6,  name: 'Tipo 01',       artist: 'Marta Vidal',   cat: 'Tipografía', price: 32, art: 'tipo',        frame: 'black' },
  { id: 7,  name: 'Retícula',      artist: 'Estudio Bau',   cat: 'Geométrico', price: 36, art: 'reticula',    frame: 'oak' },
  { id: 8,  name: 'Dunas',         artist: 'Lucía Ferrer',  cat: 'Naturaleza', price: 44, art: 'dunas',       frame: 'oak',   tag: 'Nuevo' },
  { id: 9,  name: 'Eclipse',       artist: 'Nil Romero',    cat: 'Nocturno',   price: 55, art: 'eclipse',     frame: 'black', tag: 'Edición limitada' },
  { id: 10, name: 'Composición',   artist: 'Irene Sala',    cat: 'Geométrico', price: 48, art: 'composicion', frame: 'white' },
  { id: 11, name: 'Flora',         artist: 'Pau Climent',   cat: 'Naturaleza', price: 29, art: 'flora',       frame: 'oak' },
  { id: 12, name: 'Nocturno',      artist: 'Marta Vidal',   cat: 'Nocturno',   price: 39, art: 'noche',       frame: 'black' },
  { id: 13, name: 'Pausa',         artist: 'Estudio MURO',  cat: 'Tipografía', price: 29, art: 'pausa',       frame: 'white', tag: 'Nuevo' },
];

const CATEGORIES = ['Todos', ...new Set(PRODUCTS.map((p) => p.cat))];
const state = { cat: 'Todos', sort: 'featured', cart: 0 };

// Si `art` es una URL (p. ej. "img/mi-poster.jpg") se usa como imagen.
function posterMarkup(art) {
  if (ART[art]) return ART[art]();
  return `<img src="${art}" alt="" style="width:100%;height:100%;object-fit:cover;display:block">`;
}

const grid = document.getElementById('grid');
const filtersEl = document.getElementById('filters');
const countEl = document.getElementById('resultCount');

function renderFilters() {
  filtersEl.innerHTML = CATEGORIES.map(
    (c) => `<button class="chip" role="tab" aria-selected="${c === state.cat}" data-cat="${c}">${c}</button>`
  ).join('');
}

function renderGrid() {
  let list = PRODUCTS.filter((p) => state.cat === 'Todos' || p.cat === state.cat);
  if (state.sort === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
  if (state.sort === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
  if (state.sort === 'name') list = [...list].sort((a, b) => a.name.localeCompare(b.name, 'es'));

  countEl.textContent = `${list.length} ${list.length === 1 ? 'poster' : 'posters'}`;
  grid.innerHTML = list.length
    ? list.map((p, i) => `
      <article class="card" style="animation-delay:${i * 50}ms">
        <div class="card-media">
          ${p.tag ? `<span class="tag">${p.tag}</span>` : ''}
          <div class="card-poster ${p.frame}">${posterMarkup(p.art)}</div>
          <button class="quick-add" data-id="${p.id}">Añadir al carrito</button>
        </div>
        <div class="card-info">
          <div>
            <h3 class="card-title">${p.name}</h3>
            <p class="card-meta">${p.artist} · ${p.cat}</p>
            <div class="swatches" aria-label="Marcos disponibles">
              ${Object.values(FRAMES).map((c) => `<span style="background:${c}"></span>`).join('')}
            </div>
          </div>
          <p class="card-price">${p.price} €<small>50×70 cm</small></p>
        </div>
      </article>`).join('')
    : '<p class="empty">No hay posters en esta categoría.</p>';
}

filtersEl.addEventListener('click', (e) => {
  const btn = e.target.closest('.chip');
  if (!btn) return;
  state.cat = btn.dataset.cat;
  renderFilters();
  renderGrid();
});

document.getElementById('sortSelect').addEventListener('change', (e) => {
  state.sort = e.target.value;
  renderGrid();
});

/* ---------- Carrito / toast ---------- */
const cartCount = document.getElementById('cartCount');
const toast = document.getElementById('toast');
let toastTimer;
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
}

grid.addEventListener('click', (e) => {
  const btn = e.target.closest('.quick-add');
  if (!btn) return;
  const p = PRODUCTS.find((x) => x.id === Number(btn.dataset.id));
  state.cart++;
  cartCount.textContent = state.cart;
  cartCount.classList.add('show');
  cartCount.classList.remove('bump');
  void cartCount.offsetWidth;
  cartCount.classList.add('bump');
  showToast(`«${p.name}» añadido al carrito`);
});

document.getElementById('newsForm').addEventListener('submit', (e) => {
  e.preventDefault();
  e.target.reset();
  showToast('¡Gracias! Te hemos suscrito.');
});

document.querySelectorAll('[data-jump]').forEach((a) =>
  a.addEventListener('click', () => {
    state.cat = a.dataset.jump;
    renderFilters();
    renderGrid();
  })
);

/* ---------- Navegación ---------- */
const nav = document.getElementById('nav');
const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 10);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');
menuBtn.addEventListener('click', () => {
  const open = mobileMenu.hidden;
  mobileMenu.hidden = !open;
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.textContent = open ? 'Cerrar' : 'Menú';
  nav.classList.toggle('scrolled', open || window.scrollY > 10);
});
mobileMenu.addEventListener('click', (e) => {
  if (e.target.tagName === 'A') menuBtn.click();
});

/* =========================================================
   HERO — habitación 3D llena de posters
   Coordenadas en px dentro de cada pared (escena de 1600×900)
   ========================================================= */
const ROOM_D = 800;
const room = document.getElementById('room');
const walls = {
  back: document.getElementById('wallBack'),
  left: document.getElementById('wallLeft'),
  right: document.getElementById('wallRight'),
};

// alto = ancho ajustado para que el interior mantenga la proporción 5:7
function hang(wall, x, y, w, art, style = '') {
  const mat = !style.includes('nomat');
  const pad = mat ? Math.round(w * 0.08) : 0; // paspartú
  const h = Math.round(14 + 2 * pad + 1.4 * (w - 14 - 2 * pad));
  const el = document.createElement('div');
  el.className = `frame ${style}`;
  el.style.cssText = `left:${x}px;top:${y}px;width:${w}px;height:${h}px;padding:${pad}px;transition-delay:${200 + Math.random() * 700}ms`;
  el.innerHTML = posterMarkup(art);
  walls[wall].appendChild(el);
}

// Pared del fondo (estilo "salon", varios tamaños)
hang('back', 660, 196, 280, 'eclipse');
hang('back', 420, 150, 190, 'sol', 'oak');
hang('back', 440, 438, 150, 'reticula', 'white');
hang('back', 990, 150, 210, 'cumbres');
hang('back', 990, 462, 140, 'tipo', 'nomat');
hang('back', 1160, 462, 150, 'flora', 'oak');
hang('back', 200, 226, 170, 'bauhaus', 'white');
hang('back', 1250, 196, 160, 'ondas');

// Paredes laterales: x = 0 es la esquina más cercana al visitante en la izquierda
[[60, 210, 230, 'composicion', ''], [360, 238, 190, 'orbita', 'white'], [610, 266, 130, 'pausa', 'oak']]
  .forEach(([x, y, w, art, s]) => hang('left', x, y, w, art, s));
[[60, 210, 230, 'dunas', 'oak'], [360, 238, 190, 'noche', ''], [610, 266, 130, 'tipo', 'white']]
  .forEach(([x, y, w, art, s]) => hang('right', ROOM_D - x - w, y, w, art, s));

// Mueble bajo con lámpara, libros y planta
walls.back.insertAdjacentHTML('beforeend', `
  <div class="credenza"></div>
  <div class="lamp"></div>
  <div class="books">
    <i style="height:28px;background:#d9611e"></i><i style="height:22px;background:#2f4b8c"></i>
    <i style="height:26px;background:#e6dfd1"></i><i style="height:20px;background:#111"></i>
  </div>
  <div class="plant"><span class="leaf"></span><span class="leaf"></span><span class="leaf"></span><span class="leaf"></span><span class="pot"></span></div>
`);

// Escalar la escena para cubrir el hero (como object-fit: cover)
const hero = document.getElementById('hero');
const stage = document.getElementById('stage');
function fitStage() {
  const s = Math.max(hero.clientWidth / 1600, hero.clientHeight / 900);
  stage.style.setProperty('--s', s.toFixed(4));
}
fitStage();
window.addEventListener('resize', fitStage);

// Entrada: la cámara avanza dentro de la habitación y los cuadros aparecen
room.classList.add('intro');
requestAnimationFrame(() =>
  requestAnimationFrame(() => {
    room.classList.remove('intro');
    room.classList.add('ready');
  })
);

// Parallax suave con el ratón
const fine = window.matchMedia('(pointer: fine)').matches;
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (fine && !reduced) {
  hero.addEventListener('mousemove', (e) => {
    const r = hero.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    room.style.setProperty('--ry', `${(x * -5).toFixed(2)}deg`);
    room.style.setProperty('--rx', `${(y * 2.5).toFixed(2)}deg`);
  });
  hero.addEventListener('mouseleave', () => {
    room.style.setProperty('--ry', '0deg');
    room.style.setProperty('--rx', '0deg');
  });
}

renderFilters();
renderGrid();
