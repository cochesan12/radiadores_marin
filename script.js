const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const C = NEGOCIO;

// Navegación adaptable.
const nav = $('#nav');
const menu = $('#menu');
function setMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', event => {
  if (event.target.closest('a, button')) setMenu(false);
});
window.addEventListener('keydown', event => {
  if (event.key === 'Escape') setMenu(false);
});

// Enlaces y datos de contacto.
$$('a[href^="tel:"]').forEach(link => { link.href = `tel:${C.telefono}`; });
$$('[data-wa]').forEach(link => {
  link.href = `https://wa.me/${C.whatsapp}?text=${encodeURIComponent('Hola, quiero información sobre un radiador.')}`;
});
$$('.footer-contact a[href^="tel:"]').forEach(link => { link.textContent = C.telefonoVisible; });
$('#year').textContent = new Date().getFullYear();
if (C.favicon) $('link[rel="icon"]').href = C.favicon;

// Mensaje accesible de estado.
let toastTimer;
function toast(message) {
  const element = $('#toast');
  element.textContent = message;
  element.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { element.hidden = true; }, 5500);
}

// Cotizador guiado: se evita pedir datos que el cliente quizá no conozca.
const quoteDialog = $('#quoteDialog');
const wizardContent = $('#wizardContent');
const stepText = $('#stepText');
const stepHint = $('#stepHint');
const progressBar = $('#progressBar');
let step = 1;
let quote = {};
const defaults = () => ({
  need: '', vehicle: '', brand: '', model: '', year: '', details: '', name: '', alternatePhone: ''
});

const needs = [
  ['Reparación o revisión', '🛠️'],
  ['Comprar un radiador', '🌡️'],
  ['Mantenimiento o limpieza', '💧'],
  ['Refacción o componente', '🔩'],
  ['Pedido para taller o negocio', '🏢'],
  ['No estoy seguro; necesito orientación', '❔']
];
const vehicles = [
  ['Automóvil', '🚗'],
  ['Camioneta', '🚙'],
  ['Camión o tractocamión', '🚚'],
  ['Maquinaria', '🚜'],
  ['Motor estacionario', '⚙️'],
  ['Refacciones generales / no aplica', '🔧'],
  ['Otro / no estoy seguro', '❔']
];

function escapeHTML(value) {
  return String(value ?? '').replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character]);
}

function openQuote() {
  quote = defaults();
  step = 1;
  renderWizard();
  if (!quoteDialog.open) quoteDialog.showModal();
}
$$('[data-open-quote]').forEach(button => button.addEventListener('click', openQuote));
$('#closeQuote').addEventListener('click', () => quoteDialog.close());
quoteDialog.addEventListener('click', event => {
  if (event.target === quoteDialog) quoteDialog.close();
});

function updateProgress() {
  stepText.textContent = `Paso ${step} de 4`;
  progressBar.style.width = `${step * 25}%`;
  const hints = [
    'Qué necesita cotizar',
    'Qué vehículo o equipo es',
    'Datos para identificarlo',
    'Revise y envíe su solicitud'
  ];
  stepHint.textContent = hints[step - 1];
}

function choiceMarkup(items, key, selected) {
  return `<div class="choice-grid">${items.map(([label, icon]) => `
    <button type="button" class="choice-card" data-choice="${key}" data-value="${escapeHTML(label)}" aria-pressed="${selected === label}">
      <span class="choice-icon" aria-hidden="true">${icon}</span><span>${escapeHTML(label)}</span>
    </button>`).join('')}</div>`;
}

function renderWizard() {
  updateProgress();
  if (step === 1) {
    wizardContent.innerHTML = `
      <h3 class="wizard-question">¿Qué necesita cotizar?</h3>
      <p class="wizard-help">Elija la opción que más se acerque. Si no está seguro, también puede indicarlo.</p>
      ${choiceMarkup(needs, 'need', quote.need)}
      <div class="wizard-actions"><span></span><button type="button" class="btn" data-next>Continuar</button></div>`;
  } else if (step === 2) {
    wizardContent.innerHTML = `
      <h3 class="wizard-question">¿Para qué vehículo o equipo?</h3>
      <p class="wizard-help">Seleccione una opción. También atendemos solicitudes de refacciones generales.</p>
      ${choiceMarkup(vehicles, 'vehicle', quote.vehicle)}
      <div class="wizard-actions"><button type="button" class="btn back-btn" data-back>Volver</button><button type="button" class="btn" data-next>Continuar</button></div>`;
  } else if (step === 3) {
    const isBusiness = quote.need === 'Pedido para taller o negocio';
    wizardContent.innerHTML = `
      <h3 class="wizard-question">Unos datos más</h3>
      <p class="wizard-help">Los campos son opcionales. Si no conoce algún dato, déjelo en blanco y continúe.</p>
      <form id="detailsForm" class="wizard-fields">
        <label>Marca <span class="optional">(opcional)</span><input name="brand" autocomplete="off" value="${escapeHTML(quote.brand)}" placeholder="Ej. Nissan, Kenworth, John Deere"></label>
        <label>${isBusiness ? 'Pieza o producto' : 'Modelo o equipo'} <span class="optional">(opcional)</span><input name="model" autocomplete="off" value="${escapeHTML(quote.model)}" placeholder="Ej. Versa, T680, excavadora"></label>
        <label>Año <span class="optional">(opcional)</span><input name="year" inputmode="numeric" maxlength="4" value="${escapeHTML(quote.year)}" placeholder="Ej. 2018"></label>
        <label class="full">${isBusiness ? '¿Qué piezas necesita y en qué cantidad?' : 'Cuéntenos qué necesita o qué problema presenta'} <span class="optional">(opcional)</span><textarea name="details" rows="4" placeholder="Ej. Se calienta, tira anticongelante, necesito un radiador nuevo...">${escapeHTML(quote.details)}</textarea></label>
        <div class="wizard-actions full"><button type="button" class="btn back-btn" data-back>Volver</button><button type="submit" class="btn">Ver resumen</button></div>
      </form>`;
    $('#detailsForm').addEventListener('submit', event => {
      event.preventDefault();
      const data = new FormData(event.currentTarget);
      quote.brand = String(data.get('brand') || '').trim();
      quote.model = String(data.get('model') || '').trim();
      quote.year = String(data.get('year') || '').trim();
      quote.details = String(data.get('details') || '').trim();
      step = 4;
      renderWizard();
    });
  } else {
    const items = [
      ['Qué necesita', quote.need],
      ['Vehículo o equipo', quote.vehicle],
      ['Marca', quote.brand],
      [quote.need === 'Pedido para taller o negocio' ? 'Pieza o producto' : 'Modelo o equipo', quote.model],
      ['Año', quote.year],
      ['Descripción', quote.details]
    ];
    wizardContent.innerHTML = `
      <h3 class="wizard-question">Revise su solicitud</h3>
      <p class="wizard-help">Así se organizará la información que recibirá Radiadores Marín por WhatsApp.</p>
      <div class="summary"><dl>${items.map(([label, value]) => `<dt>${label}</dt><dd>${escapeHTML(value || 'No especificado')}</dd>`).join('')}</dl></div>
      <div class="final-fields">
        <label>Su nombre <span class="optional">(opcional)</span><input id="quoteName" autocomplete="name" value="${escapeHTML(quote.name)}" placeholder="Nombre"></label>
        <label>Teléfono alternativo <span class="optional">(opcional)</span><input id="quotePhone" type="tel" autocomplete="tel" value="${escapeHTML(quote.alternatePhone)}" placeholder="Si desea que le contacten a otro número"></label>
      </div>
      <div class="wizard-actions"><button type="button" class="btn back-btn" data-back>Volver</button><button type="button" class="btn" data-edit>Editar datos</button></div>
      <button type="button" class="btn send-btn" id="sendQuote">Enviar todos los datos por WhatsApp</button>
      <p class="send-hint">WhatsApp se abrirá con el mensaje preparado. Revíselo y pulse <b>Enviar</b> para completar la solicitud.</p>`;
    $('#quoteName').addEventListener('input', event => { quote.name = event.target.value; });
    $('#quotePhone').addEventListener('input', event => { quote.alternatePhone = event.target.value; });
    $('#sendQuote').addEventListener('click', sendQuote);
  }
  wizardContent.querySelectorAll('[data-choice]').forEach(button => {
    button.addEventListener('click', () => {
      const key = button.dataset.choice;
      quote[key] = button.dataset.value;
      wizardContent.querySelectorAll(`[data-choice="${key}"]`).forEach(choice => {
        choice.setAttribute('aria-pressed', String(choice === button));
      });
    });
  });
  wizardContent.querySelectorAll('[data-next]').forEach(button => button.addEventListener('click', () => {
    const key = step === 1 ? 'need' : 'vehicle';
    if (!quote[key]) {
      toast(step === 1 ? 'Seleccione qué necesita cotizar.' : 'Seleccione el tipo de vehículo o equipo.');
      return;
    }
    step += 1;
    renderWizard();
  }));
  wizardContent.querySelectorAll('[data-back], [data-edit]').forEach(button => button.addEventListener('click', () => {
    step = Math.max(1, step - 1);
    renderWizard();
  }));
}

function sendQuote() {
  quote.name = $('#quoteName').value.trim();
  quote.alternatePhone = $('#quotePhone').value.trim();
  const lines = [
    '*SOLICITUD DE COTIZACIÓN - RADIADORES MARÍN*',
    '',
    `*Qué necesita:* ${quote.need}`,
    `*Vehículo o equipo:* ${quote.vehicle}`,
    `*Marca:* ${quote.brand || 'No especificada'}`,
    `*Modelo o equipo:* ${quote.model || 'No especificado'}`,
    `*Año:* ${quote.year || 'No especificado'}`,
    `*Descripción:* ${quote.details || 'Sin descripción adicional'}`,
    `*Nombre:* ${quote.name || 'No proporcionado'}`,
    `*Teléfono alternativo:* ${quote.alternatePhone || 'No proporcionado'}`
  ];
  const url = `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`;
  const opened = window.open(url, '_blank');
  if (opened) opened.opener = null;
  else window.location.href = url;
}

// Ampliación de imágenes de la galería.
const imageDialog = $('#imageDialog');
$$('.gallery [data-full]').forEach(button => button.addEventListener('click', () => {
  imageDialog.querySelector('img').src = button.dataset.full;
  imageDialog.querySelector('img').alt = button.dataset.t;
  imageDialog.querySelector('p').textContent = button.dataset.t;
  imageDialog.showModal();
}));
imageDialog.querySelector('.close-dialog').addEventListener('click', () => imageDialog.close());
imageDialog.addEventListener('click', event => { if (event.target === imageDialog) imageDialog.close(); });

// Animación de entrada, desactivada si el usuario prefiere reducir movimiento.
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.remove('wait');
      observer.unobserve(entry.target);
    }
  }));
  $$('#main h2, .cards article, .gallery button, .veh li, .how-steps li').forEach(element => {
    element.classList.add('reveal', 'wait');
    observer.observe(element);
  });
}
