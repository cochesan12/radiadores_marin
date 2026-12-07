(function () {
  const WA_SVG = `<svg class="wa-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.82 14.01c-.24.68-1.41 1.3-1.95 1.38-.5.07-1.13.1-1.82-.12-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.17-4.94-4.36-.14-.19-1.18-1.57-1.18-3 0-1.43.75-2.13 1.02-2.42.27-.29.59-.36.79-.36.2 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2 .89 2.14.07.14.12.31.02.5-.1.19-.14.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.13.58.17.29.74 1.22 1.59 1.98 1.09.97 2.01 1.27 2.3 1.41.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.38-.24.64-.14.26.1 1.66.78 1.95.92.29.14.48.22.55.34.07.12.07.69-.17 1.37z"/></svg>`;

  function buildWaUrl(message, phoneIndex = 0) {
    const numObj = TALLER_DATA.whatsappNumbers[phoneIndex] || TALLER_DATA.whatsappNumbers[0];
    return `https://wa.me/${numObj.phone}?text=${encodeURIComponent(message)}`;
  }

  function renderWhatsappButtons(containerId, customMessage) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = TALLER_DATA.whatsappNumbers
      .map(
        (item, idx) => `
        <a href="${buildWaUrl(customMessage, idx)}" target="_blank" rel="noopener noreferrer" class="wa-pill-btn">
          ${WA_SVG}
          <span>${item.display}</span>
        </a>`
      )
      .join("");
  }

  // Inicializar contactos en Hero, Sidebar y Modal
  renderWhatsappButtons("heroWhatsappList", "Hola Radiadores Marín, me gustaría información o cotizar.");
  renderWhatsappButtons("sidebarWhatsappList", "Hola Radiadores Marín, no encontré lo que buscaba / quiero cotizar un servicio.");
  renderWhatsappButtons("modalWhatsappList", "Hola Radiadores Marín, quiero cotizar un servicio.");

  // Parallax ligero y Sticky Header
  const stickyHeader = document.getElementById("stickyHeader");
  const parallaxBg = document.getElementById("parallaxBg");
  const heroSection = document.getElementById("inicio");

  window.addEventListener(
    "scroll",
    () => {
      const scrollY = window.scrollY;
      const triggerHeight = heroSection ? heroSection.offsetHeight - 80 : 220;

      if (scrollY > triggerHeight) {
        stickyHeader.classList.add("visible");
      } else {
        stickyHeader.classList.remove("visible");
      }

      if (parallaxBg) {
        parallaxBg.style.transform = `translate3d(0, ${scrollY * 0.14}px, 0)`;
      }
    },
    { passive: true }
  );

  // Navegación desde Bento Grid
  const bentoSection = document.getElementById("bentoPrincipal");
  const catalogSections = document.querySelectorAll(".catalog-section");

  function showSection(targetId) {
    bentoSection.classList.add("hidden-section");
    catalogSections.forEach((sec) => sec.classList.add("hidden-section"));
    const target = document.getElementById(targetId);
    if (target) {
      target.classList.remove("hidden-section");
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function backToBento() {
    catalogSections.forEach((sec) => sec.classList.add("hidden-section"));
    bentoSection.classList.remove("hidden-section");
    bentoSection.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  document.addEventListener("click", (e) => {
    const actionBtn = e.target.closest("[data-action]");
    if (!actionBtn) return;

    const action = actionBtn.dataset.action;
    if (action === "open-service-modal") {
      openNeuModal("servicios");
    } else if (action === "navigate") {
      showSection(actionBtn.dataset.target);
    } else if (action === "back-bento") {
      backToBento();
    }
  });

  // MODAL NEUMÓRFICO (Servicios o Anticongelante Mayoreo)
  const modalBackdrop = document.getElementById("neuModalBackdrop");
  const modalLeft = document.getElementById("neuModalLeft");
  const closeModalBtn = document.getElementById("closeNeuModal");

  function openNeuModal(mode) {
    if (mode === "servicios") {
      modalLeft.innerHTML = `
        <h3>Servicios de Taller</h3>
        ${TALLER_DATA.serviciosTaller
          .map(
            (srv) => `
          <a href="${buildWaUrl(`Hola Radiadores Marín, quiero cotizar el servicio: ${srv.nombre}.`)}"
             target="_blank" rel="noopener noreferrer" class="neu-service-btn">
            <span>${srv.nombre}</span>
            <span>Cotizar →</span>
          </a>`
          )
          .join("")}
        <div class="neu-bottom-banner neu-domicilio">🚐 Se hacen servicios a domicilio</div>
        <a href="${buildWaUrl("Hola Radiadores Marín, necesito otro servicio para mi radiador.")}"
           target="_blank" rel="noopener noreferrer" class="neu-bottom-banner neu-otro-srv">
          ¿Necesitas otro servicio? Contáctanos
        </a>
      `;
    } else if (mode === "anticongelante-b2b") {
      const colores = [
        { color: "Anticongelante Rojo (Mayoreo)", detalle: "Garrafas / Cajas por cantidad" },
        { color: "Anticongelante Verde (Mayoreo)", detalle: "Garrafas / Cajas por cantidad" },
        { color: "Anticongelante Azul (Mayoreo)", detalle: "Garrafas / Cajas por cantidad" }
      ];
      modalLeft.innerHTML = `
        <h3>Anticongelante para Negocio</h3>
        ${colores
          .map(
            (c) => `
          <a href="${buildWaUrl(`Hola Radiadores Marín, soy negocio y quiero cotizar por cantidad: ${c.color}.`)}"
             target="_blank" rel="noopener noreferrer" class="neu-service-btn">
            <span>${c.color}</span>
            <span>Pedir →</span>
          </a>`
          )
          .join("")}
        <div class="neu-bottom-banner neu-domicilio">📦 Precios especiales por caja o volumen</div>
        <a href="${buildWaUrl("Hola Radiadores Marín, busco otra presentación o concentración de anticongelante para negocio.")}"
           target="_blank" rel="noopener noreferrer" class="neu-bottom-banner neu-otro-srv">
          ¿Buscas otra presentación? Contáctanos
        </a>
      `;
    }

    modalBackdrop.classList.add("open");
    modalBackdrop.setAttribute("aria-hidden", "false");
  }

  function closeNeuModal() {
    modalBackdrop.classList.remove("open");
    modalBackdrop.setAttribute("aria-hidden", "true");
  }

  closeModalBtn.addEventListener("click", closeNeuModal);
  modalBackdrop.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) closeNeuModal();
  });

  // FLUJO DE BÚSQUEDA POR VEHÍCULO (Radiadores y Tapas)
  function initVehicleSelector(prefix, tipoPieza) {
    const brandGrid = document.getElementById(`${prefix}BrandGrid`);
    const yearsPanel = document.getElementById(`${prefix}YearsPanel`);
    const servicePanel = document.getElementById(`${prefix}ServicePanel`);
    const marcas = Object.keys(TALLER_DATA.vehiculos);

    brandGrid.innerHTML = marcas
      .map((marca) => `<button type="button" class="brand-chip" data-marca="${marca}">${marca}</button>`)
      .join("");

    brandGrid.addEventListener("click", (e) => {
      const btn = e.target.closest(".brand-chip");
      if (!btn) return;

      brandGrid.querySelectorAll(".brand-chip").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      servicePanel.innerHTML = "";

      const marca = btn.dataset.marca;
      const gruposAnio = TALLER_DATA.vehiculos[marca];

      yearsPanel.innerHTML = Object.entries(gruposAnio)
        .map(
          ([rango, modelos]) => `
          <div class="year-group-card">
            <h4>Años ${rango}</h4>
            <div class="model-buttons">
              ${modelos
                .map(
                  (mod) =>
                    `<button type="button" class="model-btn" data-marca="${marca}" data-anio="${rango}" data-modelo="${mod}">${mod}</button>`
                )
                .join("")}
            </div>
          </div>`
        )
        .join("");
    });

    yearsPanel.addEventListener("click", (e) => {
      const mBtn = e.target.closest(".model-btn");
      if (!mBtn) return;

      yearsPanel.querySelectorAll(".model-btn").forEach((b) => b.classList.remove("active"));
      mBtn.classList.add("active");

      const { marca, anio, modelo } = mBtn.dataset;
      const opciones =
        tipoPieza === "Radiador"
          ? [
              { titulo: `Radiador Nuevo ${marca} ${modelo}`, precio: "$1,650 (Ejemplo)" },
              { titulo: "Sondeo de radiador", precio: "$450 (Ejemplo)" },
              { titulo: "Cambio de radiador (Mano de obra)", precio: "$500 (Ejemplo)" },
              { titulo: "Reparación de radiador", precio: "$380 (Ejemplo)" },
              { titulo: "Mantenimiento + Anticongelante", precio: "$620 (Ejemplo)" }
            ]
          : [
              { titulo: `Tapa Plástica Radiador ${marca} ${modelo}`, precio: "$320 (Ejemplo)" },
              { titulo: "Cambio de tapa + engargolado", precio: "$550 (Ejemplo)" },
              { titulo: "Sondeo + cambio de tapa", precio: "$780 (Ejemplo)" }
            ];

      servicePanel.innerHTML = `
        <h3 style="margin-bottom:0.65rem;">Opciones para ${marca} ${modelo} (${anio})</h3>
        <div class="ml-products-grid">
          ${opciones
            .map(
              (op) => `
            <article class="ml-card">
              <div class="img-placeholder">Aquí va la imagen</div>
              <div class="ml-body">
                <span class="ml-code">${marca.toUpperCase()}-${modelo.toUpperCase()}</span>
                <h4 class="ml-title">${op.titulo}</h4>
                <div class="ml-price">${op.precio}</div>
                <a href="${buildWaUrl(`Hola Radiadores Marín, me interesa "${op.titulo}" para mi ${marca} ${modelo} (${anio}).`)}"
                   target="_blank" rel="noopener noreferrer" class="btn-wa-buy">
                  ${WA_SVG} Cotizar por WhatsApp
                </a>
              </div>
            </article>`
            )
            .join("")}
        </div>
      `;
    });
  }

  initVehicleSelector("rad", "Radiador");
  initVehicleSelector("tapas", "Tapa");

  // RENDER DE COSMÉTICOS Y OTRO (ESTILO MERCADO LIBRE)
  function renderSimpleCatalog(containerId, items) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = items
      .map(
        (item) => `
        <article class="ml-card">
          <div class="img-placeholder">Aquí va la imagen</div>
          <div class="ml-body">
            <span class="ml-code">Código: ${item.codigo}</span>
            <h4 class="ml-title">${item.nombre}</h4>
            <div class="ml-price">${item.precio}</div>
            <span class="ml-badge-stock">Disponible en taller</span>
            <a href="${buildWaUrl(`Hola Radiadores Marín, quiero pedir: ${item.nombre} (${item.codigo}) - ${item.precio}.`)}"
               target="_blank" rel="noopener noreferrer" class="btn-wa-buy">
              ${WA_SVG} Pedir por WhatsApp
            </a>
          </div>
        </article>`
      )
      .join("");
  }

  renderSimpleCatalog("cosmeticosGrid", TALLER_DATA.cosmeticos);
  renderSimpleCatalog("otroGrid", TALLER_DATA.otrosClientes);

  // PORTAL SOY UN NEGOCIO (B2B)
  const b2bTabs = document.querySelectorAll(".b2b-tab-btn");
  const b2bBrandBento = document.getElementById("b2bBrandBento");
  const b2bProductsGrid = document.getElementById("b2bProductsGrid");
  const focusBackdrop = document.getElementById("focusBackdrop");
  let currentB2BCategory = "tapas";
  let selectedB2BBrand = "Todas";

  function clearB2BFocus() {
    b2bProductsGrid.classList.remove("has-focus");
    b2bProductsGrid.querySelectorAll(".b2b-item-card").forEach((c) => c.classList.remove("focused"));
    focusBackdrop.classList.remove("active");
  }

  focusBackdrop.addEventListener("click", clearB2BFocus);

  function renderB2BSection(category) {
    currentB2BCategory = category;
    clearB2BFocus();

    if (category === "anticongelante") {
      b2bBrandBento.style.display = "none";
      b2bProductsGrid.innerHTML = "";
      openNeuModal("anticongelante-b2b");
      return;
    }

    const items = TALLER_DATA.mayoreo[category] || [];
    const marcasUnicas = ["Todas", ...new Set(items.map((i) => i.marca))];

    b2bBrandBento.style.display = "flex";
    b2bBrandBento.innerHTML = marcasUnicas
      .map(
        (m) => `
        <button type="button" class="brand-chip ${selectedB2BBrand === m ? "active" : ""}" data-b2b-brand="${m}">
          ${m}
        </button>`
      )
      .join("");

    const filtrados = selectedB2BBrand === "Todas" ? items : items.filter((i) => i.marca === selectedB2BBrand);

    b2bProductsGrid.innerHTML = filtrados
      .map(
        (prod) => `
        <div class="b2b-item-card" data-code="${prod.codigo}">
          <div class="img-placeholder">Aquí va la imagen</div>
          <span class="b2b-code">${prod.codigo}</span>
          <span class="b2b-name">${prod.nombre}</span>

          <div class="b2b-prices-box">
            <div class="price-tier"><span>1x pieza:</span><span>${prod.p1}</span></div>
            <div class="price-tier"><span>10x piezas:</span><span>${prod.p10}</span></div>
            <div class="price-tier"><span>20x piezas:</span><span>${prod.p20}</span></div>
            <a href="${buildWaUrl(`Hola Radiadores Marín, soy negocio y quiero cotizar mayoreo del código ${prod.codigo} (${prod.nombre}).`)}"
               target="_blank" rel="noopener noreferrer" class="b2b-custom-qty">
              ¿Buscas otra cantidad o precio? Contáctanos
            </a>
          </div>
        </div>`
      )
      .join("");
  }

  b2bTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      b2bTabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      selectedB2BBrand = "Todas";
      renderB2BSection(tab.dataset.b2b);
    });
  });

  b2bBrandBento.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-b2b-brand]");
    if (!btn) return;
    selectedB2BBrand = btn.dataset.b2bBrand;
    renderB2BSection(currentB2BCategory);
  });

  b2bProductsGrid.addEventListener("click", (e) => {
    if (e.target.closest(".b2b-custom-qty")) return;
    const card = e.target.closest(".b2b-item-card");
    if (!card) return;

    const alreadyFocused = card.classList.contains("focused");
    clearB2BFocus();
    if (!alreadyFocused) {
      b2bProductsGrid.classList.add("has-focus");
      card.classList.add("focused");
      focusBackdrop.classList.add("active");
    }
  });

  // Inicializar por defecto el catálogo de Tapas en Mayoreo
  renderB2BSection("tapas");
})();