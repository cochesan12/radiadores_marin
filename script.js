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

// Datos y accesos directos del negocio.
$$('a[href^="tel:"]').forEach(link => { link.href = `tel:${C.telefono}`; });
$$('[data-wa]').forEach(link => {
  link.href = `https://wa.me/${C.whatsapp}?text=${encodeURIComponent('Hola, quiero información sobre un radiador.')}`;
});
$$('[data-map]').forEach(link => {
  link.href = C.mapsUrl;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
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

// Catálogo inicial de marcas y modelos. Se puede ampliar desde este objeto.
// El año se pregunta después de seleccionar un modelo; no se usa para validar compatibilidad de piezas.
const vehicleCatalog = {
  'Chevrolet': ['Aveo', 'Cheyenne', 'Colorado', 'Corsa', 'Cruze', 'Equinox', 'S10', 'Silverado', 'Spark', 'Suburban', 'Tracker'],
  'Chrysler': ['300', 'Cirrus', 'Pacifica', 'Town & Country'],
  'Dodge': ['Attitude', 'Avenger', 'Durango', 'Journey', 'Ram 1500', 'Ram 2500'],
  'Cummins': ['B Series', 'C Series', 'ISB', 'ISC', 'ISL', 'QSB', 'QSL'],
  'Caterpillar': ['416', '420', '426', '950', 'D6', 'D8'],
  'Case': ['580N', '621G', '721G', '821G'],
  'Ford': ['EcoSport', 'Escape', 'F-150', 'Fiesta', 'Focus', 'Lobo', 'Ranger', 'Transit'],
  'Freightliner': ['Cascadia', 'Columbia', 'M2', 'Century'],
  'Hino': ['300', '500', '700'],
  'Honda': ['Accord', 'City', 'Civic', 'CR-V', 'Fit', 'HR-V'],
  'Hyundai': ['Accent', 'Creta', 'Elantra', 'Grand i10', 'Santa Fe', 'Tucson'],
  'International': ['4300', '4700', 'DuraStar', 'LT', 'MV'],
  'Isuzu': ['ELF', 'NPR', 'NQR', 'NRR'],
  'JCB': ['3CX', '4CX', 'JS130', 'JS220'],
  'John Deere': ['310', '410', '510', '700', '850'],
  'Jeep': ['Cherokee', 'Compass', 'Grand Cherokee', 'Wrangler'],
  'Kia': ['Forte', 'Rio', 'Seltos', 'Sorento', 'Sportage'],
  'Kenworth': ['T300', 'T370', 'T600', 'T680', 'T800', 'W900'],
  'Komatsu': ['PC200', 'PC300', 'WA200', 'WA320'],
  'Kubota': ['L3400', 'L3901', 'M7060', 'M9540'],
  'Mack': ['Anthem', 'Granite', 'Pinnacle'],
  'Massey Ferguson': ['265', '285', '4707', '6713'],
  'Mazda': ['Mazda 2', 'Mazda 3', 'CX-3', 'CX-5', 'CX-9', 'BT-50'],
  'Mercedes-Benz': ['Atego', 'Actros', 'Clase C', 'Clase E', 'Sprinter', 'Vito'],
  'Mitsubishi': ['L200', 'Lancer', 'Montero', 'Outlander'],
  'Perkins': ['1104', '1106', '1204', '1206'],
  'Nissan': ['Altima', 'Frontier', 'Kicks', 'March', 'NP300', 'Pathfinder', 'Sentra', 'Tsuru', 'Versa', 'X-Trail'],
  'New Holland': ['B95', 'B110', 'T4', 'T5', 'T7'],
  'Renault': ['Duster', 'Kangoo', 'Kwid', 'Logan', 'Stepway'],
  'Scania': ['G-Series', 'P-Series', 'R-Series'],
  'Suzuki': ['Ciaz', 'Swift', 'Vitara', 'Jimny'],
  'Toyota': ['Avanza', 'Camry', 'Corolla', 'Hilux', 'RAV4', 'Tacoma', 'Yaris'],
  'Volvo': ['FH', 'FM', 'VNL'],
  'Volkswagen': ['Amarok', 'Gol', 'Jetta', 'Passat', 'Polo', 'Saveiro', 'Taos', 'Tiguan', 'Vento', 'Virtus']
};

const quoteDialog = $('#quoteDialog');
const wizardContent = $('#wizardContent');
const stepText = $('#stepText');
const stepHint = $('#stepHint');
const progressBar = $('#progressBar');
let step = 'start';
let quote = {};
const defaults = () => ({
  need: '', branch: '', brand: '', model: '', year: '', details: '',
  businessType: '', company: '', contactName: '', alternatePhone: ''
});

function escapeHTML(value) {
  return String(value ?? '').replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character]);
}

function openWhatsApp(message) {
  const url = `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(message)}`;
  // Se navega directamente desde la acción del visitante para que el navegador no bloquee WhatsApp.
  window.location.assign(url);
}

function openQuote() {
  quote = defaults();
  step = 'start';
  renderWizard();
  if (!quoteDialog.open) quoteDialog.showModal();
}
$$('[data-open-quote]').forEach(button => button.addEventListener('click', openQuote));
$('#closeQuote').addEventListener('click', () => quoteDialog.close());
quoteDialog.addEventListener('click', event => {
  if (event.target === quoteDialog) quoteDialog.close();
});

function setProgress(current, total, hint) {
  stepText.textContent = `Paso ${current} de ${total}`;
  stepHint.textContent = hint;
  progressBar.style.width = `${(current / total) * 100}%`;
}

function choiceMarkup(items, key, selected = '') {
  return `<div class="choice-grid">${items.map(([label, icon, value = label]) => `
    <button type="button" class="choice-card" data-choice="${key}" data-value="${escapeHTML(value)}" aria-pressed="${selected === value}">
      <span class="choice-icon" aria-hidden="true">${icon}</span><span>${escapeHTML(label)}</span>
    </button>`).join('')}</div>`;
}

function selectMarkup(id, label, firstOption, options, selected = '', includeOther = true) {
  return `<label class="select-label" for="${id}">${label}
    <select id="${id}" class="wizard-select">
      <option value="__unknown__">${firstOption}</option>
      ${options.map(option => `<option value="${escapeHTML(option)}" ${selected === option ? 'selected' : ''}>${escapeHTML(option)}</option>`).join('')}
      ${includeOther ? '<option value="__other__">Otra opción / escribir</option>' : ''}
    </select>
  </label>`;
}

function renderWizard() {
  if (step === 'start') {
    stepText.textContent = 'Inicio';
    stepHint.textContent = 'Seleccione una opción';
    progressBar.style.width = '18%';
    const options = [
      ['No estoy seguro, necesito orientación', '❔', 'orientation'],
      ['Mantenimiento o limpieza', '💧', 'maintenance'],
      ['Reparación o revisión', '🛠️', 'repair'],
      ['Soy negocio o empresa', '🏢', 'business']
    ];
    wizardContent.innerHTML = `
      <h3 class="wizard-question">¿En qué podemos ayudarle?</h3>
      <p class="wizard-help">Elija la opción que mejor describa lo que necesita. Puede pedir orientación directamente.</p>
      ${choiceMarkup(options, 'route', '')}
      <p class="wizard-note">No es necesario conocer términos técnicos para solicitar ayuda.</p>`;
    wizardContent.querySelectorAll('[data-choice="route"]').forEach(button => {
      button.addEventListener('click', () => {
        const route = button.dataset.value;
        if (route === 'orientation') {
          quoteDialog.close();
          openWhatsApp('Hola, soy cliente de Radiadores Marín. No estoy seguro de qué servicio necesito y quisiera orientación.');
          return;
        }
        if (route === 'maintenance' || route === 'repair') {
          quote.need = route === 'maintenance' ? 'Mantenimiento o limpieza' : 'Reparación o revisión';
          quote.branch = 'vehicle';
          step = 'brand';
        } else {
          quote.need = 'Solicitud de negocio o empresa';
          quote.branch = 'business';
          step = 'businessType';
        }
        renderWizard();
      });
    });
    return;
  }

  if (step === 'brand') {
    setProgress(2, 5, 'Seleccione la marca');
    wizardContent.innerHTML = `
      <h3 class="wizard-question">¿Qué marca es su vehículo?</h3>
      <p class="wizard-help">La primera opción le permite continuar aunque no conozca la marca.</p>
      ${selectMarkup('brandSelect', 'Marca del vehículo', 'No sé la marca', Object.keys(vehicleCatalog).sort(), quote.brand)}
      <div id="brandOtherWrap" class="wizard-fields single-field" hidden>
        <label for="brandOther">Escriba la marca <span class="optional">(opcional)</span><input id="brandOther" maxlength="60" value="${escapeHTML(quote.brandOther || '')}" placeholder="Escriba la marca"></label>
      </div>
      <div class="wizard-actions"><button type="button" class="btn back-btn" data-back>Volver</button><button type="button" class="btn" id="brandContinue">Continuar</button></div>`;
    const brandSelect = $('#brandSelect');
    if (quote.brand && quote.brand !== 'No sé la marca' && !vehicleCatalog[quote.brand]) brandSelect.value = '__other__';
    $('#brandOtherWrap').hidden = brandSelect.value !== '__other__';
    brandSelect.addEventListener('change', () => { $('#brandOtherWrap').hidden = brandSelect.value !== '__other__'; });
    $('#brandContinue').addEventListener('click', () => {
      if (brandSelect.value === '__unknown__') {
        quote.brand = 'No sé la marca';
        quote.model = '';
        quote.year = '';
        step = 'model';
      } else if (brandSelect.value === '__other__') {
        const other = $('#brandOther').value.trim();
        quote.brandOther = other;
        quote.brand = other || 'Otra marca (sin especificar)';
        quote.model = '';
        quote.year = 'No sé el año';
        step = 'model';
      } else {
        quote.brand = brandSelect.value;
        quote.model = '';
        quote.year = '';
        step = 'model';
      }
      renderWizard();
    });
    wireBack();
    return;
  }

  if (step === 'model') {
    const models = vehicleCatalog[quote.brand] || [];
    setProgress(3, 5, 'Seleccione el modelo');
    const modelOptions = models.length ? models : [];
    wizardContent.innerHTML = `
      <h3 class="wizard-question">¿Qué modelo es?</h3>
      <p class="wizard-help">Si no aparece en la lista o no lo conoce, puede indicarlo.</p>
      ${selectMarkup('modelSelect', 'Modelo', 'No sé el modelo', modelOptions, quote.model)}
      <div id="modelOtherWrap" class="wizard-fields single-field" hidden>
        <label for="modelOther">Escriba el modelo o equipo <span class="optional">(opcional)</span><input id="modelOther" maxlength="80" value="${escapeHTML(quote.modelOther || '')}" placeholder="Escriba el modelo"></label>
      </div>
      <div class="wizard-actions"><button type="button" class="btn back-btn" data-back>Volver</button><button type="button" class="btn" id="modelContinue">Continuar</button></div>`;
    const modelSelect = $('#modelSelect');
    if (quote.model && quote.model !== 'No sé el modelo' && !modelOptions.includes(quote.model)) modelSelect.value = '__other__';
    $('#modelOtherWrap').hidden = modelSelect.value !== '__other__';
    modelSelect.addEventListener('change', () => { $('#modelOtherWrap').hidden = modelSelect.value !== '__other__'; });
    $('#modelContinue').addEventListener('click', () => {
      if (modelSelect.value === '__unknown__') {
        quote.model = 'No sé el modelo';
        quote.year = 'No sé el año';
        step = 'year';
      } else if (modelSelect.value === '__other__') {
        quote.modelOther = $('#modelOther').value.trim();
        quote.model = quote.modelOther || 'Otro modelo (sin especificar)';
        quote.year = '';
        step = 'year';
      } else {
        quote.model = modelSelect.value;
        quote.year = '';
        step = 'year';
      }
      renderWizard();
    });
    wireBack();
    return;
  }

  if (step === 'year') {
    setProgress(4, 5, 'Seleccione el año');
    const years = Array.from({ length: new Date().getFullYear() - 1979 }, (_, index) => String(new Date().getFullYear() - index));
    wizardContent.innerHTML = `
      <h3 class="wizard-question">¿De qué año es?</h3>
      <p class="wizard-help">Seleccione el año del vehículo. No se preocupe si no lo recuerda.</p>
      ${selectMarkup('yearSelect', 'Año del vehículo', 'No sé el año', years, quote.year, false)}
      ${quote.need === 'Reparación o revisión' ? `
        <label class="description-label" for="repairDetails">Quiero agregar una descripción <span class="optional">(opcional)</span>
          <textarea id="repairDetails" rows="4" placeholder="Ej. Se calienta, tira agua o presenta una fuga...">${escapeHTML(quote.details)}</textarea>
        </label>` : ''}
      <div class="wizard-actions"><button type="button" class="btn back-btn" data-back>Volver</button><button type="button" class="btn" id="yearContinue">Ver resumen</button></div>`;
    $('#yearSelect').value = quote.year || '__unknown__';
    $('#yearContinue').addEventListener('click', () => {
      quote.year = $('#yearSelect').value === '__unknown__' ? 'No sé el año' : $('#yearSelect').value;
      if (quote.need === 'Reparación o revisión') quote.details = $('#repairDetails').value.trim();
      step = 'summary';
      renderWizard();
    });
    wireBack();
    return;
  }

  if (step === 'businessType') {
    setProgress(2, 4, 'Tipo de equipo o unidad');
    const businessTypes = [
      ['Maquinaria', '🚜'],
      ['Camiones y tractocamiones', '🚚'],
      ['Motores o máquinas estacionarias', '⚙️'],
      ['Otro equipo o unidad', '🔧']
    ];
    wizardContent.innerHTML = `
      <h3 class="wizard-question">Atención a negocios y empresas</h3>
      <p class="wizard-help">Puede comunicarse directamente o seleccionar el tipo de equipo para organizar su solicitud.</p>
      <button type="button" class="btn business-direct" id="businessDirect">Contactar directamente por WhatsApp</button>
      <p class="wizard-note">O seleccione qué tipo de equipo necesita atender:</p>
      ${choiceMarkup(businessTypes, 'businessType', quote.businessType)}
      <div class="wizard-actions"><button type="button" class="btn back-btn" data-back>Volver</button></div>`;
    $('#businessDirect').addEventListener('click', () => {
      quoteDialog.close();
      openWhatsApp('Hola, soy representante de un negocio o empresa y quisiera información y cotización de Radiadores Marín.');
    });
    wizardContent.querySelectorAll('[data-choice="businessType"]').forEach(button => {
      button.addEventListener('click', () => {
        quote.businessType = button.dataset.value;
        step = 'businessDetails';
        renderWizard();
      });
    });
    wireBack();
    return;
  }

  if (step === 'businessDetails') {
    setProgress(3, 4, 'Datos del equipo');
    wizardContent.innerHTML = `
      <h3 class="wizard-question">Datos de su equipo o solicitud</h3>
      <p class="wizard-help">Los datos son opcionales. Puede continuar con la información que tenga disponible.</p>
      <form id="businessForm" class="wizard-fields">
        <label>Marca o fabricante <span class="optional">(opcional)</span><input name="brand" maxlength="60" value="${escapeHTML(quote.brand)}" placeholder="Ej. Caterpillar, Kenworth, John Deere"></label>
        <label>Modelo o identificación <span class="optional">(opcional)</span><input name="model" maxlength="80" value="${escapeHTML(quote.model)}" placeholder="Modelo o número de equipo"></label>
        <label>Año <span class="optional">(opcional)</span><input name="year" inputmode="numeric" maxlength="4" value="${escapeHTML(quote.year)}" placeholder="Año del equipo"></label>
        <label>Nombre de la empresa <span class="optional">(opcional)</span><input name="company" maxlength="90" value="${escapeHTML(quote.company)}" placeholder="Nombre de la empresa"></label>
        <label class="full">¿Qué necesita? <span class="optional">(opcional)</span><textarea name="details" rows="4" placeholder="Describa el radiador, equipo o servicio que busca">${escapeHTML(quote.details)}</textarea></label>
        <div class="wizard-actions full"><button type="button" class="btn back-btn" data-back>Volver</button><button type="submit" class="btn">Ver resumen</button></div>
      </form>`;
    $('#businessForm').addEventListener('submit', event => {
      event.preventDefault();
      const data = new FormData(event.currentTarget);
      quote.brand = String(data.get('brand') || '').trim();
      quote.model = String(data.get('model') || '').trim();
      quote.year = String(data.get('year') || '').trim();
      quote.company = String(data.get('company') || '').trim();
      quote.details = String(data.get('details') || '').trim();
      step = 'businessSummary';
      renderWizard();
    });
    wireBack();
    return;
  }

  if (step === 'summary' || step === 'businessSummary') {
    const isBusiness = step === 'businessSummary';
    setProgress(isBusiness ? 4 : 5, isBusiness ? 4 : 5, 'Revise y envíe su solicitud');
    const items = isBusiness ? [
      ['Tipo de solicitud', 'Negocio o empresa'],
      ['Tipo de equipo', quote.businessType],
      ['Marca o fabricante', quote.brand],
      ['Modelo o identificación', quote.model],
      ['Año', quote.year],
      ['Empresa', quote.company],
      ['Descripción', quote.details]
    ] : [
      ['Servicio', quote.need],
      ['Marca', quote.brand],
      ['Modelo', quote.model],
      ['Año', quote.year],
      ...(quote.need === 'Reparación o revisión' ? [['Descripción', quote.details]] : [])
    ];
    wizardContent.innerHTML = `
      <h3 class="wizard-question">Revise su solicitud</h3>
      <p class="wizard-help">Así recibirá Radiadores Marín la información que usted eligió.</p>
      <div class="summary"><dl>${items.map(([label, value]) => `<dt>${label}</dt><dd>${escapeHTML(value || 'No especificado')}</dd>`).join('')}</dl></div>
      <div class="final-fields">
        <label>Su nombre <span class="optional">(opcional)</span><input id="quoteName" autocomplete="name" value="${escapeHTML(quote.contactName)}" placeholder="Nombre"></label>
        <label>Teléfono alternativo <span class="optional">(opcional)</span><input id="quotePhone" type="tel" autocomplete="tel" value="${escapeHTML(quote.alternatePhone)}" placeholder="Otro número de contacto"></label>
      </div>
      <div class="wizard-actions"><button type="button" class="btn back-btn" data-back>Volver</button><button type="button" class="btn" data-edit>Editar datos</button></div>
      <button type="button" class="btn send-btn" id="sendQuote">Enviar todos los datos por WhatsApp</button>
      <p class="send-hint">WhatsApp abrirá el mensaje preparado. Revíselo y pulse <b>Enviar</b> para completar la solicitud.</p>`;
    $('#quoteName').addEventListener('input', event => { quote.contactName = event.target.value; });
    $('#quotePhone').addEventListener('input', event => { quote.alternatePhone = event.target.value; });
    $('#sendQuote').addEventListener('click', sendQuote);
    wireBack();
    return;
  }
}

function wireBack() {
  wizardContent.querySelectorAll('[data-back]').forEach(button => button.addEventListener('click', () => {
    if (step === 'brand' || step === 'businessType') step = 'start';
    else if (step === 'model') step = 'brand';
    else if (step === 'year') step = 'model';
    else if (step === 'businessDetails') step = 'businessType';
    else if (step === 'summary') {
      if (quote.model && quote.model !== 'No sé el modelo') step = 'year';
      else if (quote.brand && quote.brand !== 'No sé la marca') step = 'model';
      else step = 'brand';
    } else if (step === 'businessSummary') step = 'businessDetails';
    renderWizard();
  }));
  wizardContent.querySelectorAll('[data-edit]').forEach(button => button.addEventListener('click', () => {
    step = quote.branch === 'business' ? 'businessDetails' : (quote.model && quote.model !== 'No sé el modelo' ? 'year' : quote.brand && quote.brand !== 'No sé la marca' ? 'model' : 'brand');
    renderWizard();
  }));
}

function sendQuote() {
  quote.contactName = $('#quoteName').value.trim();
  quote.alternatePhone = $('#quotePhone').value.trim();
  let lines;
  if (quote.branch === 'business') {
    lines = [
      '*SOLICITUD PARA NEGOCIO O EMPRESA - RADIADORES MARÍN*',
      '',
      `*Tipo de equipo:* ${quote.businessType || 'No especificado'}`,
      `*Marca o fabricante:* ${quote.brand || 'No especificado'}`,
      `*Modelo o identificación:* ${quote.model || 'No especificado'}`,
      `*Año:* ${quote.year || 'No especificado'}`,
      `*Empresa:* ${quote.company || 'No proporcionada'}`,
      `*Qué necesita:* ${quote.details || 'Sin descripción adicional'}`,
      `*Nombre de contacto:* ${quote.contactName || 'No proporcionado'}`,
      `*Teléfono alternativo:* ${quote.alternatePhone || 'No proporcionado'}`
    ];
  } else {
    lines = [
      '*SOLICITUD DE COTIZACIÓN - RADIADORES MARÍN*',
      '',
      `*Servicio:* ${quote.need}`,
      `*Marca:* ${quote.brand || 'No especificada'}`,
      `*Modelo:* ${quote.model || 'No especificado'}`,
      `*Año:* ${quote.year || 'No especificado'}`,
      ...(quote.need === 'Reparación o revisión' ? [`*Descripción:* ${quote.details || 'Sin descripción adicional'}`] : []),
      `*Nombre:* ${quote.contactName || 'No proporcionado'}`,
      `*Teléfono alternativo:* ${quote.alternatePhone || 'No proporcionado'}`
    ];
  }
  const url = `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`;
  window.open(url, '_blank', 'noopener,noreferrer');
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
