(() => {
  const shippingFee = 490;
  const freeShippingMinimum = 6000;
  const currency = new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' });
  const formatPrice = (cents) => currency.format(cents / 100);

  function mount({ products, storageKey = 'poster-wall-cart', catalogId = 'catalogo' }) {
    const productById = new Map(products.map((product) => [String(product.id), product]));
    const cart = loadCart();
    let screen = 'cart';
    let returnFocus;
    let orderTotal = 0;

    const dialog = document.createElement('dialog');
    dialog.className = 'checkout-drawer';
    dialog.setAttribute('aria-labelledby', 'poster-checkout-title');
    dialog.innerHTML = `
      <header class="checkout-header">
        <h2 id="poster-checkout-title" class="checkout-title" tabindex="-1">Tu cesta</h2>
        <button type="button" class="checkout-close" data-checkout-action="close" aria-label="Cerrar cesta">×</button>
      </header>
      <div class="checkout-body"></div>
      <footer class="checkout-footer"></footer>`;
    document.body.append(dialog);

    const title = dialog.querySelector('.checkout-title');
    const body = dialog.querySelector('.checkout-body');
    const footer = dialog.querySelector('.checkout-footer');

    function loadCart() {
      try {
        const savedCart = JSON.parse(localStorage.getItem(storageKey) ?? '[]');
        if (!Array.isArray(savedCart)) return new Map();

        return new Map(savedCart.filter((item) => (
          Array.isArray(item) && productById.has(item[0]) && Number.isSafeInteger(item[1]) && item[1] > 0
        )));
      } catch {
        return new Map();
      }
    }

    function syncCart() {
      try {
        localStorage.setItem(storageKey, JSON.stringify(Array.from(cart)));
      } catch {
        // The in-memory basket still works when storage is unavailable.
      }
      updateCount();
    }

    function updateCount() {
      const count = Array.from(cart.values()).reduce((total, quantity) => total + quantity, 0);
      document.querySelectorAll('[data-cart-count]').forEach((element) => {
        element.textContent = String(count);
      });
      document.querySelectorAll('[data-cart-open]').forEach((button) => {
        button.setAttribute('aria-label', `Abrir cesta, ${count} ${count === 1 ? 'póster' : 'pósters'}`);
      });
    }

    function totals() {
      let subtotal = 0;
      for (const [id, quantity] of cart) {
        subtotal += Math.round(productById.get(id).price * 100) * quantity;
      }
      const shipping = subtotal >= freeShippingMinimum || cart.size === 0 ? 0 : shippingFee;
      return { subtotal, shipping, total: subtotal + shipping };
    }

    function summary(offerFreeShipping = false) {
      const { subtotal, shipping, total } = totals();
      return `
        <dl class="checkout-summary">
          <div class="checkout-summary-row"><dt>Subtotal</dt><dd>${formatPrice(subtotal)}</dd></div>
          <div class="checkout-summary-row"><dt>Envío</dt><dd>${shipping ? formatPrice(shipping) : 'Gratis'}</dd></div>
          <div class="checkout-summary-row checkout-total"><dt>Total</dt><dd>${formatPrice(total)}</dd></div>
        </dl>
        ${offerFreeShipping && shipping ? `<p class="checkout-shipping-note">Envío gratis a partir de ${formatPrice(freeShippingMinimum)}.</p>` : ''}`;
    }

    function renderCart() {
      title.textContent = 'Tu cesta';

      if (cart.size === 0) {
        body.innerHTML = '<div class="checkout-empty"><p>Tu cesta está vacía.</p></div>';
        footer.innerHTML = '<button type="button" class="checkout-primary" data-checkout-action="catalog">Explorar el catálogo</button>';
        return;
      }

      const list = document.createElement('ul');
      list.className = 'checkout-items';
      for (const [id, quantity] of cart) {
        const product = productById.get(id);
        const item = document.createElement('li');
        item.className = 'checkout-item';
        item.dataset.productId = id;
        item.innerHTML = `
          <img class="checkout-image" alt="" loading="lazy">
          <div class="checkout-info">
            <h3 class="checkout-item-title"></h3>
            <p class="checkout-meta"></p>
            <div class="checkout-stepper" role="group">
              <button type="button" data-checkout-action="decrease">−</button>
              <output class="checkout-quantity">${quantity}</output>
              <button type="button" data-checkout-action="increase">+</button>
            </div>
          </div>
          <div class="checkout-item-end">
            <p class="checkout-item-price">${formatPrice(Math.round(product.price * 100) * quantity)}</p>
            <button type="button" class="checkout-remove" data-checkout-action="remove">Quitar</button>
          </div>`;
        item.querySelector('img').src = product.image;
        item.querySelector('h3').textContent = product.title;
        item.querySelector('.checkout-meta').textContent = product.category ?? '';
        item.querySelector('.checkout-stepper').setAttribute('aria-label', `Cantidad para ${product.title}`);
        item.querySelector('[data-checkout-action="decrease"]').setAttribute('aria-label', `Reducir cantidad de ${product.title}`);
        item.querySelector('[data-checkout-action="increase"]').setAttribute('aria-label', `Aumentar cantidad de ${product.title}`);
        item.querySelector('[data-checkout-action="remove"]').setAttribute('aria-label', `Quitar ${product.title}`);
        list.append(item);
      }
      body.replaceChildren(list);
      footer.innerHTML = `${summary(true)}<button type="button" class="checkout-primary" data-checkout-action="delivery">Ir a la compra</button>`;
    }

    function renderDelivery() {
      title.textContent = 'Finalizar compra';
      body.innerHTML = `
        <p class="checkout-notice">Compra de demostración con datos ficticios. El pedido se simula sin cargos.</p>
        <form id="poster-checkout-form" class="checkout-form" method="dialog" autocomplete="off">
          <div class="checkout-fields">
            <label class="checkout-field">Nombre completo <input name="name" type="text" value="Ana García" required></label>
            <label class="checkout-field">Correo electrónico <input name="email" type="email" value="ana@example.com" required></label>
            <label class="checkout-field">Dirección de envío <input name="address" type="text" value="Calle del Arte, 5" required></label>
            <label class="checkout-field">Código postal <input name="postalcode" type="text" value="28001" required></label>
            <label class="checkout-field">Ciudad <input name="city" type="text" value="Madrid" required></label>
          </div>
        </form>`;
      footer.innerHTML = `
        ${summary()}
        <button type="submit" form="poster-checkout-form" class="checkout-primary">Confirmar pedido de prueba</button>
        <button type="button" class="checkout-secondary" data-checkout-action="cart">Volver a la cesta</button>`;
    }

    function renderConfirmation() {
      title.textContent = 'Pedido de prueba completado';
      body.innerHTML = `
        <div class="checkout-confirmation">
          <p>Has completado la compra de demostración.</p>
          <p>Total simulado <strong>${formatPrice(orderTotal)}</strong></p>
        </div>`;
      footer.innerHTML = '<button type="button" class="checkout-primary" data-checkout-action="catalog">Seguir explorando</button>';
    }

    function goTo(nextScreen) {
      screen = nextScreen;
      if (screen === 'delivery') renderDelivery();
      else if (screen === 'confirmation') renderConfirmation();
      else renderCart();

      body.scrollTop = 0;
      title.focus();
    }

    function open(trigger = document.activeElement) {
      if (dialog.open) return;

      returnFocus = trigger instanceof HTMLElement ? trigger : document.activeElement;
      screen = 'cart';
      renderCart();
      dialog.showModal();
      body.scrollTop = 0;
      title.focus();
    }

    function add(productId, trigger) {
      const id = String(productId);
      if (!productById.has(id)) return;

      cart.set(id, (cart.get(id) ?? 0) + 1);
      syncCart();

      if (dialog.open) goTo('cart');
      else open(trigger);
    }

    function changeQuantity(action, item) {
      const id = item.dataset.productId;
      const quantity = cart.get(id);
      const list = Array.from(body.querySelectorAll('.checkout-item'));
      const itemIndex = list.indexOf(item);
      const newQuantity = action === 'remove' ? 0 : quantity + (action === 'increase' ? 1 : -1);

      if (newQuantity > 0) cart.set(id, newQuantity);
      else cart.delete(id);

      syncCart();
      renderCart();

      const newList = body.querySelectorAll('.checkout-item');
      const newItem = newList[Math.min(itemIndex, newList.length - 1)];
      const focusButton = newItem?.querySelector(`[data-checkout-action="${action}"]`);
      (focusButton ?? title).focus();
    }

    let clickedOutside = false;
    function isBackdrop(event) {
      if (event.target !== dialog) return false;
      const box = dialog.getBoundingClientRect();
      return event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom;
    }

    dialog.addEventListener('pointerdown', (event) => { clickedOutside = isBackdrop(event); });
    dialog.addEventListener('click', (event) => {
      if (clickedOutside && isBackdrop(event)) dialog.close();
      clickedOutside = false;

      const control = event.target.closest('[data-checkout-action]');
      if (!control) return;

      const action = control.dataset.checkoutAction;
      if (action === 'close' || action === 'catalog') dialog.close(action);
      else if (action === 'delivery' || action === 'cart') goTo(action);
      else changeQuantity(action, control.closest('.checkout-item'));
    });

    dialog.addEventListener('submit', (event) => {
      if (event.target.id !== 'poster-checkout-form') return;
      event.preventDefault();
      if (screen !== 'delivery' || cart.size === 0) return;

      orderTotal = totals().total;
      cart.clear();
      syncCart();
      goTo('confirmation');
    });

    dialog.addEventListener('close', () => {
      const catalog = dialog.returnValue === 'catalog' ? document.getElementById(catalogId) : null;
      dialog.returnValue = '';
      if (catalog) {
        const heading = catalog.querySelector('h2') ?? catalog;
        heading.tabIndex = -1;
        heading.focus({ preventScroll: true });
        catalog.scrollIntoView();
        return;
      }
      if (returnFocus instanceof HTMLElement && returnFocus.isConnected) returnFocus.focus();
    });

    document.addEventListener('click', (event) => {
      const trigger = event.target.closest('[data-cart-open]');
      if (trigger) {
        event.preventDefault();
        open(trigger);
      }
    });

    updateCount();
    return { add, open };
  }

  window.PosterCheckout = { mount };
})();
