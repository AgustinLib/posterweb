const products = [
  {
    id: 'alta-cota', title: 'Alta cota', category: 'Motor y deporte', price: 25,
    size: '30 × 40 cm', color: '#f0e5d7',
    alt: 'Esquiador rojo ante montañas nevadas sobre un cielo naranja',
    description: 'Una bajada entre cumbres, nieve y un cielo naranja. Inspirado en los carteles de esquí de los Alpes.'
  },
  {
    id: 'medianoche', title: 'Después de medianoche', category: 'Fotografía', price: 29,
    size: '30 × 40 cm', color: '#e3e5ec',
    alt: 'Calle nocturna en azul con reflejos sobre el asfalto mojado',
    description: 'Luces azules reflejadas en el asfalto mojado. La ciudad vista cuando casi todo el mundo se ha ido a casa.'
  },
  {
    id: 'forma-03', title: 'Forma 03', category: 'Diseño gráfico', price: 22,
    size: '30 × 40 cm', color: '#f1e5e3',
    alt: 'Curvas y planos geométricos en terracota, rosa y púrpura',
    description: 'Curvas, líneas y planos de color en terracota, rosa y púrpura. Una composición geométrica de bordes rotundos.'
  },
  {
    id: 'kilometro-cero', title: 'Kilómetro cero', category: 'Motor y deporte', price: 32,
    size: '30 × 40 cm', color: '#ece1da',
    alt: 'Automóvil deportivo rojo de estilo clásico',
    description: 'Un deportivo rojo de líneas clásicas, con la luz y el grano de un anuncio de motor de los ochenta.'
  },
  {
    id: 'costa-agosto', title: 'Costa de agosto', category: 'Diseño gráfico', price: 24,
    size: '30 × 40 cm', color: '#e9e9dc',
    alt: 'Piscina azul junto a una terraza soleada de estilo retro',
    description: 'Agua azul, azulejos y sol de sobremesa. Una ilustración de verano inspirada en las postales de viaje.'
  },
  {
    id: 'frecuencia', title: 'Frecuencia', category: 'Diseño gráfico', price: 25,
    size: '30 × 40 cm', color: '#eee0e3',
    alt: 'Disco de vinilo negro con elementos gráficos en rosa y crema',
    description: 'Los surcos de un vinilo en una composición de negro, rosa y crema inspirada en las portadas de discos.'
  },
  {
    id: 'flor-asfalto', title: 'Flor de asfalto', category: 'Fotografía', price: 27,
    size: '30 × 40 cm', color: '#e6e7db',
    alt: 'Flor blanca en primer plano sobre un fondo verde oliva oscuro',
    description: 'Una flor blanca aislada sobre un fondo verde oscuro. El contraste deja ver el detalle de cada pétalo.'
  },
  {
    id: 'orbita', title: 'Órbita', category: 'Diseño gráfico', price: 26,
    size: '30 × 40 cm', color: '#e1e5e8',
    alt: 'Saturno y sus anillos en una composición azul y crema',
    description: 'Saturno y sus anillos en azul y crema, con la textura de los antiguos carteles de astronomía.'
  }
].map(product => ({...product, image: `./assets/${product.id}.jpg`}));

const priceFormat = new Intl.NumberFormat('es-ES', {style: 'currency', currency: 'EUR'});
const productById = new Map(products.map(product => [product.id, product]));
const grid = document.querySelector('#products');
const count = document.querySelector('#catalog-count');
const sort = document.querySelector('#catalog-sort');
const filters = [...document.querySelectorAll('[data-filter]')];
const detail = document.querySelector('#product-detail');
const detailAdd = document.querySelector('#detail-add');
const detailClose = detail.querySelector('[data-detail-close]');
const checkout = window.PosterCheckout.mount({products});
let activeFilter = 'Todos';
let detailProduct;
let detailOpener;

function renderCatalog() {
  const visible = products.filter(product => activeFilter === 'Todos' || product.category === activeFilter);
  switch (sort.value) {
    case 'low': visible.sort((a, b) => a.price - b.price); break;
    case 'high': visible.sort((a, b) => b.price - a.price); break;
    case 'name': visible.sort((a, b) => a.title.localeCompare(b.title, 'es')); break;
  }
  count.textContent = `${visible.length} ${visible.length === 1 ? 'póster' : 'pósters'}`;
  grid.innerHTML = visible.map((product, index) => `
    <article class="product-card">
      <div class="product-media" style="--stage:${product.color}">
        <button class="product-art" type="button" data-detail="${product.id}" aria-label="Ver ${product.title}" aria-haspopup="dialog">
          <img src="${product.image}" alt="${product.alt}" width="441" height="441" loading="${index < 4 ? 'eager' : 'lazy'}" decoding="async">
        </button>
        <button class="product-add" type="button" data-add="${product.id}" aria-label="Añadir ${product.title} a la cesta" aria-haspopup="dialog"><span aria-hidden="true"></span></button>
      </div>
      <div class="product-info">
        <div>
          <h3><button type="button" data-detail="${product.id}" aria-haspopup="dialog">${product.title}</button></h3>
          <p>${product.category} <span aria-hidden="true">·</span> ${product.size}</p>
        </div>
        <p class="product-price">${priceFormat.format(product.price)}</p>
      </div>
    </article>`).join('');
}

function openDetail(product, opener) {
  detailProduct = product;
  detailOpener = opener;
  const image = document.querySelector('#detail-image');
  image.src = product.image;
  image.alt = product.alt;
  detail.style.setProperty('--stage', product.color);
  document.querySelector('#detail-title').textContent = product.title;
  document.querySelector('#detail-category').textContent = product.category;
  document.querySelector('#detail-description').textContent = product.description;
  document.querySelector('#detail-size').textContent = product.size;
  document.querySelector('#detail-price').textContent = priceFormat.format(product.price);
  detail.showModal();
  detailClose.focus();
}

for (const filter of filters) {
  filter.addEventListener('click', () => {
    activeFilter = filter.dataset.filter;
    for (const button of filters) button.setAttribute('aria-pressed', String(button === filter));
    renderCatalog();
  });
}
sort.addEventListener('change', renderCatalog);
grid.addEventListener('click', event => {
  const trigger = event.target.closest('[data-detail], [data-add]');
  if (!trigger) return;
  if (trigger.dataset.add) checkout.add(trigger.dataset.add, trigger);
  else openDetail(productById.get(trigger.dataset.detail), trigger);
});
detailClose.addEventListener('click', () => detail.close());
detail.addEventListener('click', event => {
  if (event.target === detail) detail.close();
});
detail.addEventListener('close', () => {
  if (detailOpener && !document.querySelector('.checkout-drawer[open]')) detailOpener.focus();
});
detailAdd.addEventListener('click', () => {
  detail.close();
  detailOpener?.focus();
  checkout.add(detailProduct.id, detailOpener);
});

renderCatalog();
