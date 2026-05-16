(function () {
  'use strict';

  /* ---------- DEFAULT CATALOGUE ---------- */
  /* ---------- DEFAULT CATALOGUE ---------- */
  const DEFAULT_CARS = [
    { id: 'd1', brand: 'Toyota', model: 'Supra GR', year: 2024, km: 8200, price: 52000, color: 'Negro', transmission: 'Automática', fuel: 'Gasolina', description: 'Edición especial con paquete de rendimiento. Interior de cuero, HUD, JBL audio.', contact: 'ventas@toyotademo.com', image: './img/supra.webp' },
    { id: 'd2', brand: 'BMW', model: 'M4 Competition', year: 2023, km: 15400, price: 74500, color: 'Negro', transmission: 'Automática', fuel: 'Gasolina', description: 'M4 Competition xDrive. 503 hp, carbon package, asientos M Sport.', contact: '+1 555-200-3001', image: './img/m4.webp' },
    { id: 'd3', brand: 'Mercedes-Benz', model: 'AMG GT', year: 2022, km: 22000, price: 89000, color: 'Blanco', transmission: 'Automática', fuel: 'Gasolina', description: 'V8 Biturbo 523 hp. Paquete aerodinámico, techo panorámico.', contact: 'amg@mercdemo.com', image: './img/amg.webp' },
    { id: 'd4', brand: 'Ford', model: 'Mustang GT', year: 2023, km: 12000, price: 42000, color: 'Blanco', transmission: 'Manual', fuel: 'Gasolina', description: '5.0 V8 Coyote 450 hp. Recaro seats, MagneRide, exhaust activo.', contact: '+1 555-400-5002', image: './img/mustang.webp' },
    { id: 'd5', brand: 'Audi', model: 'RS e-tron GT', year: 2024, km: 3500, price: 105000, color: 'Rojo', transmission: 'Automática', fuel: 'Eléctrico', description: '646 hp eléctricos. Autonomía 470 km. Matrix LED, virtual cockpit plus.', contact: 'electro@audidemo.com', image: './img/etron.webp' },
    { id: 'd6', brand: 'Honda', model: 'Civic Type R', year: 2024, km: 5100, price: 44000, color: 'Rojo', transmission: 'Manual', fuel: 'Gasolina', description: 'Turbo VTEC 315 hp. Limited Slip Diff, Brembo brakes, modo +R.', contact: '+1 555-600-7003', image: './img/civic.webp' },
    { id: 'd7', brand: 'Chevrolet', model: 'Corvette C8', year: 2023, km: 9800, price: 67000, color: 'Rojo', transmission: 'Automática', fuel: 'Gasolina', description: '6.2L V8 LT2, 490 hp. Z51 Performance Package, front-lift.', contact: 'corvette@chevdemo.com', image: './img/corvette.webp' },
    { id: 'd8', brand: 'Nissan', model: 'GT-R Nismo', year: 2022, km: 18000, price: 115000, color: 'Gris', transmission: 'Automática', fuel: 'Gasolina', description: '600 hp twin-turbo V6. Suspensión Bilstein, fibra de carbono.', contact: '+1 555-800-9004', image: './img/gtr.webp' },
    { id: 'd9', brand: 'Volkswagen', model: 'Golf GTI', year: 2024, km: 2100, price: 33000, color: 'Blanco', transmission: 'Automática', fuel: 'Gasolina', description: '2.0 TSI 241 hp. Digital cockpit, DCC adaptive chassis, Harman Kardon.', contact: 'vw@vwdemo.com', image: './img/golf.webp' },
    { id: 'd10', brand: 'Mazda', model: 'MX-5 Miata RF', year: 2024, km: 4300, price: 38000, color: 'Rojo', transmission: 'Manual', fuel: 'Gasolina', description: 'Techo retráctil, 2.0 SkyActiv-G 181 hp. Bose audio, Recaro.', contact: '+1 555-101-1105', image: './img/miata.webp' },
    { id: 'd11', brand: 'Hyundai', model: 'Ioniq 5 N', year: 2025, km: 1200, price: 67500, color: 'Azul', transmission: 'Automática', fuel: 'Eléctrico', description: '641 hp eléctricos. Drift mode, N e-shift, Track HUD.', contact: 'ioniq@hyundaidemo.com', image: './img/ioniq.webp' },
    { id: 'd12', brand: 'Kia', model: 'Stinger GT', year: 2023, km: 20000, price: 41000, color: 'Verde', transmission: 'Automática', fuel: 'Gasolina', description: '3.3L V6 Twin-Turbo 368 hp. AWD, Brembo, suspensión adaptativa.', contact: '+1 555-303-3307', image: './img/stinger.webp' }
  ];

  /* ---------- STORAGE HELPERS ---------- */
  const LS = {
    get(key, fallback) { try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch { return fallback; } },
    set(key, val) { localStorage.setItem(key, JSON.stringify(val)); }
  };

  /* ---------- STATE ---------- */
  let catalogue = LS.get('sc_catalogue_v2', [...DEFAULT_CARS]);
  let matches = LS.get('sc_matches_v2', []);
  let discarded = LS.get('sc_discarded_v2', []);
  let myCars = LS.get('sc_my_cars_v2', []);
  let undoStack = [];

  function save() {
    LS.set('sc_catalogue_v2', catalogue);
    LS.set('sc_matches_v2', matches);
    LS.set('sc_discarded_v2', discarded);
    LS.set('sc_my_cars_v2', myCars);
  }

  /* IDs already swiped */
  function swipedIds() { return new Set([...matches.map(m => m.id), ...discarded]); }

  /* Available cards for swiping (not mine, not swiped) */
  function availableCars() {
    const swiped = swipedIds();
    const myIds = new Set(myCars.map(c => c.id));
    return catalogue.filter(c => !swiped.has(c.id) && !myIds.has(c.id));
  }

  /* ---------- DOM CACHE ---------- */
  const $ = id => document.getElementById(id);
  const cardStack = $('card-stack');
  const emptyState = $('empty-state');
  const swipeActions = $('swipe-actions');

  /* ---------- SPLASH ---------- */
  setTimeout(() => {
    const splash = $('splash-screen');
    if (splash) splash.addEventListener('animationend', () => splash.remove());
    $('app').classList.remove('hidden');
  }, 2400);

  /* ---------- NAVIGATION ---------- */
  const views = ['home', 'search', 'publish', 'messages', 'profile'];
  const navBtns = document.querySelectorAll('.nav-btn');

  function navigate(viewName) {
    views.forEach(v => {
      const el = $('view-' + v);
      if (!el) return;
      el.classList.toggle('active', v === viewName);
    });
    navBtns.forEach(b => b.classList.toggle('active', b.dataset.view === viewName));
    if (viewName === 'home') renderCards();
    if (viewName === 'search') renderSearch();
    if (viewName === 'messages') renderMessages();
    if (viewName === 'profile') renderProfile();
  }
  navBtns.forEach(b => b.addEventListener('click', () => navigate(b.dataset.view)));

  /* Go-to-publish shortcuts */
  [$('btn-go-publish'), $('btn-go-publish-2')].forEach(b => {
    if (b) b.addEventListener('click', () => navigate('publish'));
  });

  /* ---------- FORMAT HELPERS ---------- */
  const fmt = n => Number(n).toLocaleString('en-US');
  const fmtPrice = n => '$' + fmt(n);

  /* Fallback image (gradient placeholder) */
  function fallbackImg() {
    return 'data:image/svg+xml,' + encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#6c63ff"/><stop offset="1" stop-color="#3b82f6"/></linearGradient></defs><rect fill="url(#g)" width="600" height="400"/><text x="50%" y="54%" fill="#fff" font-size="32" font-family="sans-serif" text-anchor="middle" dominant-baseline="middle">🚗</text></svg>`
    );
  }

  /* ---------- SWIPE CARD RENDERING ---------- */
  let currentCards = [];
  let activeCard = null;

  function renderCards() {
    currentCards = availableCars();
    cardStack.innerHTML = '';
    if (currentCards.length === 0) {
      emptyState.classList.remove('hidden');
      swipeActions.classList.add('hidden');
      return;
    }
    emptyState.classList.add('hidden');
    swipeActions.classList.remove('hidden');
    const show = currentCards.slice(0, 3);
    show.forEach((car, i) => {
      const el = createCardEl(car, i === show.length - 1);
      cardStack.appendChild(el);
    });
    activeCard = cardStack.lastElementChild;
    if (activeCard) attachSwipe(activeCard);
  }

  // Reemplazado: innerHTML por createElement para evitar XSS en el stack de cartas
  function createCardEl(car, isTop) {
    const div = document.createElement('div');
    div.className = 'swipe-card';
    div.dataset.id = car.id;

    const imgSrc = car.image || fallbackImg();

    const img = document.createElement('img');
    img.className = 'card-img';
    img.src = imgSrc;
    img.alt = `${car.brand} ${car.model}`;
    img.loading = 'lazy';
    img.onerror = () => { img.src = fallbackImg(); };

    const gradient = document.createElement('div');
    gradient.className = 'card-gradient';

    const overlayLike = document.createElement('div');
    overlayLike.className = 'overlay-like';
    overlayLike.textContent = 'LIKE';

    const overlayNope = document.createElement('div');
    overlayNope.className = 'overlay-nope';
    overlayNope.textContent = 'NOPE';

    const cardInfo = document.createElement('div');
    cardInfo.className = 'card-info';

    const h3 = document.createElement('h3');
    h3.textContent = `${car.brand} ${car.model}`;

    const cardPrice = document.createElement('div');
    cardPrice.className = 'card-price';
    cardPrice.textContent = fmtPrice(car.price);

    const cardMeta = document.createElement('div');
    cardMeta.className = 'card-meta';

    cardMeta.innerHTML = `
      <span>📅 ${car.year}</span>
      <span>🛣️ ${fmt(car.km)} km</span>
      <span>⛽ ${car.fuel || 'Gasolina'}</span>
    `; // Este innerHTML es seguro porque contiene datos controlados y formateados por JS (no texto libre plano)

    cardInfo.appendChild(h3);
    cardInfo.appendChild(cardPrice);
    cardInfo.appendChild(cardMeta);

    div.appendChild(img);
    div.appendChild(gradient);
    div.appendChild(overlayLike);
    div.appendChild(overlayNope);
    div.appendChild(cardInfo);

    return div;
  }
  //reemplazado por usar innerhtml
  /* ---------- LÓGICA DE SWIPE Y BOTONES (RESTAURADA) ---------- */
  function attachSwipe(card) {
    let startX = 0, startY = 0, currentX = 0, currentY = 0;
    let isDragging = false;
    const threshold = 100; // Píxeles que debes arrastrar para que cuente como swipe

    const likeOverlay = card.querySelector('.overlay-like');
    const nopeOverlay = card.querySelector('.overlay-nope');

    function startDrag(e) {
      if (e.target.closest('.swipe-actions')) return; // No hacer swipe si presiona los botones
      isDragging = true;
      startX = e.type.includes('mouse') ? e.pageX : e.touches[0].clientX;
      startY = e.type.includes('mouse') ? e.pageY : e.touches[0].clientY;
      card.style.transition = 'none'; // Quitamos la transición para que siga el dedo fluido
    }

    function drag(e) {
      if (!isDragging) return;
      e.preventDefault(); // Evita que la pantalla haga scroll hacia abajo mientras arrastras

      const x = e.type.includes('mouse') ? e.pageX : e.touches[0].clientX;
      const y = e.type.includes('mouse') ? e.pageY : e.touches[0].clientY;

      currentX = x - startX;
      currentY = y - startY;

      // Calculamos la rotación (mientras más lo mueves, más se inclina)
      const rotate = currentX * 0.05;
      card.style.transform = `translate(${currentX}px, ${currentY}px) rotate(${rotate}deg)`;

      // Mostramos los sellos de LIKE o NOPE dependiendo de la dirección
      if (currentX > 0) {
        likeOverlay.style.opacity = currentX / threshold;
        nopeOverlay.style.opacity = 0;
      } else {
        nopeOverlay.style.opacity = Math.abs(currentX) / threshold;
        likeOverlay.style.opacity = 0;
      }
    }

    function endDrag() {
      if (!isDragging) return;
      isDragging = false;
      card.style.transition = 'transform 0.4s ease, opacity 0.4s ease'; // Restauramos transición suave

      // Evaluamos si el arrastre superó el límite para ser un swipe válido
      if (currentX > threshold) {
        doSwipe('match');
      } else if (currentX < -threshold) {
        doSwipe('discard');
      } else {
        // Si no lo arrastró lo suficiente, la tarjeta regresa al centro (Snap back)
        card.style.transform = '';
        likeOverlay.style.opacity = 0;
        nopeOverlay.style.opacity = 0;
      }

      currentX = 0;
      currentY = 0;
    }

    // Eventos para Mouse (Computadora)
    card.addEventListener('mousedown', startDrag);
    document.addEventListener('mousemove', drag);
    document.addEventListener('mouseup', endDrag);
    card.addEventListener('mouseleave', endDrag); // Por si el mouse sale de la tarjeta

    // Eventos Touch (Teléfonos y Tablets)
    card.addEventListener('touchstart', startDrag, { passive: false });
    document.addEventListener('touchmove', drag, { passive: false });
    document.addEventListener('touchend', endDrag);
  }

  function doSwipe(action) {
    if (!activeCard) return;
    const carId = activeCard.dataset.id;
    const car = catalogue.find(c => c.id === carId);

    if (action === 'match') {
      activeCard.classList.add('swipe-exit-right');
      matches.push(car);
      undoStack.push({ car, action: 'match' });
      showMatchPopup(car);
    } else if (action === 'discard') {
      activeCard.classList.add('swipe-exit-left');
      discarded.push(carId);
      undoStack.push({ carId, action: 'discard' });
    }

    save();

    // Esperar a que termine la animación CSS para pasar a la siguiente carta
    setTimeout(() => {
      activeCard.remove();
      renderCards();
      updateBadge();
    }, 400);
  }

  function showMatchPopup(car) {
    $('match-popup-img').src = car.image || fallbackImg();
    $('match-popup-text').textContent = `Te gustó el ${car.brand} ${car.model}`;
    $('match-popup').classList.remove('hidden');
  }

  // Eventos de los botones del Popup de Match
  if ($('btn-match-continue')) {
    $('btn-match-continue').addEventListener('click', () => $('match-popup').classList.add('hidden'));
  }
  if ($('btn-match-msg')) {
    $('btn-match-msg').addEventListener('click', () => {
      $('match-popup').classList.add('hidden');
      navigate('messages');
    });
  }

  // Eventos de los botones principales (X, Undo, Corazón)
  $('btn-match').addEventListener('click', () => doSwipe('match'));
  $('btn-discard').addEventListener('click', () => doSwipe('discard'));

  $('btn-undo').addEventListener('click', () => {
    const last = undoStack.pop();
    if (!last) {
      showToast('No hay acciones para deshacer');
      return;
    }
    if (last.action === 'match') {
      matches = matches.filter(c => c.id !== last.car.id);
    } else {
      discarded = discarded.filter(id => id !== last.carId);
    }
    save();
    renderCards();
    updateBadge();
    showToast('Acción deshecha ↩️');
  });

  // Actualizar notificaciones en la campanita
  function updateBadge() {
    const badge = $('notification-badge');
    if (badge) {
      if (matches.length > 0) {
        badge.textContent = matches.length;
        badge.classList.remove('hidden');
      } else {
        badge.classList.add('hidden');
      }
    }
  }
  function renderSearch() {
    const q = $('search-input').value.toLowerCase().trim();
    const brand = $('filter-brand').value;
    const year = parseInt($('filter-year').value) || 0;
    const pMin = parseInt($('filter-price-min').value) || 0;
    const pMax = parseInt($('filter-price-max').value) || Infinity;
    const kmMax = parseInt($('filter-km-max').value) || Infinity;

    let results = catalogue.filter(c => {
      if (brand && c.brand !== brand) return false;
      if (c.year < year) return false;
      if (c.price < pMin || c.price > pMax) return false;
      if (c.km > kmMax) return false;
      if (q && !(c.brand + ' ' + c.model).toLowerCase().includes(q)) return false;
      return true;
    });

    const grid = $('search-results');
    const empty = $('search-empty');

    grid.innerHTML = '';

    if (results.length === 0) { empty.classList.remove('hidden'); return; }
    empty.classList.add('hidden');

    results.forEach(car => {
      const card = document.createElement('div');
      card.className = 'result-card';
      card.addEventListener('click', () => showDetail(car));

      const img = document.createElement('img');
      img.src = car.image || fallbackImg();
      img.alt = `${car.brand} ${car.model}`;
      img.loading = 'lazy';
      img.onerror = () => { img.src = fallbackImg(); };

      const rcBody = document.createElement('div');
      rcBody.className = 'rc-body';

      const h4 = document.createElement('h4');
      h4.textContent = `${car.brand} ${car.model}`;

      const rcPrice = document.createElement('div');
      rcPrice.className = 'rc-price';
      rcPrice.textContent = fmtPrice(car.price);

      const rcKm = document.createElement('div');
      rcKm.className = 'rc-km';
      rcKm.textContent = `${fmt(car.km)} km · ${car.year}`;

      rcBody.appendChild(h4);
      rcBody.appendChild(rcPrice);
      rcBody.appendChild(rcKm);

      card.appendChild(img);
      card.appendChild(rcBody);

      grid.appendChild(card);
    });
  }
  //reemplazado

  $('btn-apply-filters').addEventListener('click', renderSearch);
  $('btn-clear-filters').addEventListener('click', () => {
    $('search-input').value = '';
    $('filter-brand').value = '';
    $('filter-year').value = '';
    $('filter-price-min').value = '';
    $('filter-price-max').value = '';
    $('filter-km-max').value = '';
    renderSearch();
  });
  $('search-input').addEventListener('input', debounce(renderSearch, 300));

  /* ---------- CAR DETAIL MODAL ---------- */
  function showDetail(car) {
    $('modal-img').src = car.image || fallbackImg();
    $('modal-img').onerror = function () { this.src = fallbackImg(); };
    $('modal-title').textContent = `${car.brand} ${car.model} ${car.year}`;
    $('modal-price').textContent = fmtPrice(car.price);
    $('modal-specs').innerHTML = [
      `📅 ${car.year}`, `🛣️ ${fmt(car.km)} km`,
      car.color ? `🎨 ${car.color}` : '',
      `⚙️ ${car.transmission || 'N/A'}`, `⛽ ${car.fuel || 'Gasolina'}`
    ].filter(Boolean).map(s => `<span class="spec-tag">${s}</span>`).join('');
    $('modal-description').textContent = car.description || '';
    $('modal-contact').textContent = car.contact ? '📞 ' + car.contact : '';
    $('car-detail-modal').classList.remove('hidden');
  }
  $('btn-close-modal').addEventListener('click', () => $('car-detail-modal').classList.add('hidden'));
  document.querySelector('.modal-overlay').addEventListener('click', () => $('car-detail-modal').classList.add('hidden'));

  /* ---------- PUBLISH VIEW ---------- */
  const uploadArea = $('upload-area');
  const fileInput = $('car-image-input');
  const preview = $('upload-preview');
  const placeholder = $('upload-placeholder');
  let uploadedImage = '';
  const brandSelect = $('pub-brand');
  const otherBrandWrapper = $('pub-other-brand-wrapper');
  const customBrandInput = $('pub-custom-brand');

  if (brandSelect && otherBrandWrapper) {
    brandSelect.addEventListener('change', () => {
      if (brandSelect.value === 'other') {
        otherBrandWrapper.classList.remove('hidden');
        customBrandInput.required = true;
      } else {
        otherBrandWrapper.classList.add('hidden');
        customBrandInput.required = false;
        customBrandInput.value = '';
      }
    });
  }

  uploadArea.addEventListener('click', () => fileInput.click());
  fileInput.addEventListener('change', () => {
    const file = fileInput.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = e => {
      uploadedImage = e.target.result;
      preview.src = uploadedImage;
      preview.classList.remove('hidden');
      placeholder.classList.add('hidden');
    };
    reader.readAsDataURL(file);
  });

  // NUEVO: Función modular y reutilizable para validar datos (Criterio 1 y 4)
  function validarNuevoAuto(data) {
    const errores = [];

    // Regex 1: Valida que el contacto sea un email o un teléfono internacional/local válido
    const regexContacto = /^([a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}|[\+\d\s-]{8,15})$/;
    // Regex 2: Valida que el modelo solo contenga letras, números, espacios o guiones (sanitización básica)
    const regexModelo = /^[a-zA-Z0-9\s\-_]+$/;

    if (!data.brand || data.brand === 'other') errores.push("Debes ingresar una marca válida.");
    if (data.model.length < 2 || !regexModelo.test(data.model)) {
      errores.push("El modelo es inválido (usa solo letras y números, min 2 caracteres).");
    }

    const currentYear = new Date().getFullYear();
    if (isNaN(data.year) || data.year < 1990 || data.year > currentYear + 1) {
      errores.push(`El año debe ser entre 1990 y ${currentYear + 1}.`);
    }

    if (isNaN(data.km) || data.km < 0) errores.push("El kilometraje no puede ser negativo.");
    if (isNaN(data.price) || data.price <= 0) errores.push("El precio debe ser mayor a 0.");

    if (!regexContacto.test(data.contact)) {
      errores.push("El contacto debe ser un email o teléfono válido.");
    }

    return errores;
  }

  // Función básica para sanitizar textos largos (elimina < y > para evitar inyección HTML)
  function sanitizarTexto(texto) {
    return texto.replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  // Reemplazado: Lógica de validación simple por una validación modular y segura.
  // Motivo: Cumplir con el Criterio 1 usando Expresiones Regulares (Regex), 
  // sanitización de entradas y una función validable externa para buenas prácticas.
  $('publish-form').addEventListener('submit', e => {
    e.preventDefault();

    // 1. Determinar la marca real (si es de la lista o si es la manual del campo de texto)
    let marcaFinal = $('pub-brand').value;
    if (marcaFinal === 'other') {
      marcaFinal = $('pub-custom-brand').value.trim();
    }

    // Recopilar datos para la validación modular
    const datosFormulario = {
      brand: marcaFinal, // Pasamos la marca final calculada
      model: $('pub-model').value.trim(),
      year: parseInt($('pub-year').value),
      km: parseInt($('pub-km').value),
      price: parseInt($('pub-price').value),
      contact: $('pub-contact').value.trim()
    };

    // Validar usando la función modular (Regex y campos obligatorios)
    const errores = validarNuevoAuto(datosFormulario);

    if (errores.length > 0) {
      showToast('⚠️ ' + errores[0]);
      return;
    }

    // Sanitizar textos libres antes de guardarlos para evitar XSS
    const descripcionSegura = sanitizarTexto($('pub-description').value.trim());
    const colorSeguro = sanitizarTexto($('pub-color').value.trim());

    const newCar = {
      id: 'u' + Date.now(),
      brand: datosFormulario.brand, // Aquí se guarda el texto real (ej: "Porsche")
      model: datosFormulario.model,
      year: datosFormulario.year,
      km: datosFormulario.km,
      price: datosFormulario.price,
      color: colorSeguro,
      transmission: $('pub-transmission').value,
      fuel: $('pub-fuel').value,
      description: descripcionSegura,
      contact: datosFormulario.contact,
      image: uploadedImage || ''
    };

    catalogue.push(newCar);
    myCars.push(newCar);
    save();

    e.target.reset();
    uploadedImage = '';
    preview.classList.add('hidden');
    placeholder.classList.remove('hidden');

    showToast('¡Auto publicado exitosamente y de forma segura! 🚗');
    navigate('profile');
  });

  /* ---------- MESSAGES VIEW ---------- */
  /* ---------- MESSAGES VIEW ---------- */
  // Reemplazado: innerHTML por manipulación de nodos limpia y libre de XSS
  function renderMessages() {
    const list = $('messages-list');
    const empty = $('messages-empty');
    list.innerHTML = '';
    if (matches.length === 0) { empty.classList.remove('hidden'); return; }
    empty.classList.add('hidden');

    matches.forEach(car => {
      const item = document.createElement('div');
      item.className = 'message-item';
      item.addEventListener('click', () => showDetail(car));

      const img = document.createElement('img');
      img.src = car.image || fallbackImg();
      img.alt = `${car.brand} ${car.model}`;
      img.onerror = () => { img.src = fallbackImg(); };

      const msgInfo = document.createElement('div');
      msgInfo.className = 'msg-info';

      const h4 = document.createElement('h4');
      h4.textContent = `${car.brand} ${car.model} ${car.year}`;

      const p = document.createElement('p');
      p.textContent = car.contact || 'Sin contacto';

      const spanTime = document.createElement('span');
      spanTime.className = 'msg-time';
      spanTime.textContent = fmtPrice(car.price);

      msgInfo.appendChild(h4);
      msgInfo.appendChild(p);

      item.appendChild(img);
      item.appendChild(msgInfo);
      item.appendChild(spanTime);

      list.appendChild(item);
    });
  }

  /* ---------- PROFILE VIEW ---------- */
  function renderProfile() {
    $('stat-published').textContent = myCars.length;
    $('stat-matches').textContent = matches.length;
    renderMyCars();
    renderMyMatches();
    updateBadge();
  }
  //reemplazado
  function renderMyCars() {
    const grid = $('my-cars-grid');
    const empty = $('my-cars-empty');

    grid.innerHTML = '';

    if (myCars.length === 0) { empty.classList.remove('hidden'); return; }
    empty.classList.add('hidden');

    myCars.forEach(car => {
      const card = document.createElement('div');
      card.className = 'profile-card';
      card.addEventListener('click', () => showDetail(car));

      const img = document.createElement('img');
      img.src = car.image || fallbackImg();
      img.alt = `${car.brand} ${car.model}`;
      img.onerror = () => { img.src = fallbackImg(); };

      const deleteBtn = document.createElement('button');
      deleteBtn.className = 'delete-btn';
      deleteBtn.setAttribute('data-id', car.id);
      deleteBtn.setAttribute('aria-label', 'Eliminar');
      // Es seguro usar innerHTML aquí porque es solo un SVG estático, sin variables.
      deleteBtn.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`;

      deleteBtn.addEventListener('click', ev => {
        ev.stopPropagation();
        catalogue = catalogue.filter(c => c.id !== car.id);
        myCars = myCars.filter(c => c.id !== car.id);
        save(); renderProfile(); renderCards();
        showToast('Auto eliminado');
      });

      const pcBody = document.createElement('div');
      pcBody.className = 'pc-body';

      const h4 = document.createElement('h4');
      h4.textContent = `${car.brand} ${car.model}`;

      const pcPrice = document.createElement('div');
      pcPrice.className = 'pc-price';
      pcPrice.textContent = fmtPrice(car.price);

      pcBody.appendChild(h4);
      pcBody.appendChild(pcPrice);

      card.appendChild(img);
      card.appendChild(deleteBtn);
      card.appendChild(pcBody);

      grid.appendChild(card);
    });
  }
  //reemplazado
  function renderMyMatches() {
    const grid = $('my-matches-grid');
    const empty = $('my-matches-empty');
    const resetBtn = $('btn-reset-matches');

    grid.innerHTML = '';

    if (matches.length === 0) {
      empty.classList.remove('hidden');
      resetBtn.classList.add('hidden');
      return;
    }
    empty.classList.add('hidden');
    resetBtn.classList.remove('hidden');

    matches.forEach(car => {
      const card = document.createElement('div');
      card.className = 'profile-card';
      card.addEventListener('click', () => showDetail(car));

      const img = document.createElement('img');
      img.src = car.image || fallbackImg();
      img.alt = `${car.brand} ${car.model}`;
      img.onerror = () => { img.src = fallbackImg(); };

      const pcBody = document.createElement('div');
      pcBody.className = 'pc-body';

      const h4 = document.createElement('h4');
      h4.textContent = `${car.brand} ${car.model}`;

      const pcPrice = document.createElement('div');
      pcPrice.className = 'pc-price';
      pcPrice.textContent = fmtPrice(car.price);

      pcBody.appendChild(h4);
      pcBody.appendChild(pcPrice);

      card.appendChild(img);
      card.appendChild(pcBody);

      grid.appendChild(card);
    });
  }
  //reemplazado
  /* Profile tabs */
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
      btn.classList.add('active');
      $('tab-' + btn.dataset.tab).classList.add('active');
    });
  });

  /* Reset matches */
  $('btn-reset-matches').addEventListener('click', () => {
    if (!confirm('¿Estás seguro de resetear todos tus matches?')) return;
    matches = [];
    discarded = [];
    undoStack = [];
    save();
    renderProfile();
    renderCards();
    showToast('Matches reseteados ✓');
  });

  /* ---------- TOAST ---------- */
  let toastTimer;
  function showToast(msg) {
    const t = $('toast');
    t.textContent = msg;
    t.classList.remove('hidden');
    t.style.animation = 'none';
    void t.offsetWidth;
    t.style.animation = '';
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.add('hidden'), 2600);
  }

  /* ---------- UTILS ---------- */
  function debounce(fn, ms) { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; }

  /* ---------- INIT ---------- */
  renderCards();
  updateBadge();

})();

