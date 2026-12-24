const $ = s => document.querySelector(s), $$ = s => document.querySelectorAll(s);
const C = NEGOCIO, q = encodeURIComponent(C.direccion);

const nav = $('#nav'), menu = $('#menu');
const setMenu = open => { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); };
menu.onclick = () => setMenu(!nav.classList.contains('open'));
nav.onclick = e => { if (e.target.closest('a')) setMenu(false); };
addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

let timer;
function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.hidden = false;
  clearTimeout(timer); timer = setTimeout(() => t.hidden = true, 6000);
}
const waUrl = msg => `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(msg)}`;
$$('[data-wa]').forEach(el => el.href = waUrl('Hola, quiero cotizar un servicio de radiador.'));
$('#quote').onsubmit = e => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(e.target));
  const msg = ['*Solicitud de cotización*', `Nombre: ${d.nombre}`, `Teléfono: ${d.telefono}`,
    `Tipo de vehículo: ${d.tipo}`, `Marca: ${d.marca}`, `Modelo: ${d.modelo}`, `Año: ${d.anio}`,
    `Problema del radiador: ${d.problema}`].join('\n');
  open(waUrl(msg), '_blank', 'noopener');
  toast('Abriendo WhatsApp. Revise el mensaje y envíelo.');
};

$$('.ftel').forEach(el => { el.textContent = C.telefonoVisible; el.href = `tel:${C.telefono}`; });
$$('a[href^="tel:"]').forEach(el => el.href = `tel:${C.telefono}`);
$$('[data-cfg]').forEach(el => el.textContent = C[el.dataset.cfg]);
$$('address, .dir').forEach(el => el.textContent = C.direccion);
$$('[data-pend]').forEach(el => el.hidden = C[el.dataset.pend]);
$('#maps').href = C.mapsUrl || `https://www.google.com/maps/search/?api=1&query=${q}`;
$('#map').src = C.mapsEmbed || `https://www.google.com/maps?q=${q}&output=embed`;
$('#year').textContent = new Date().getFullYear();

// El texto se conserva si el archivo del logotipo no carga
if (C.logo) $$('.logo').forEach(a => {
  const i = new Image(); i.alt = C.nombre;
  i.onload = () => a.replaceChildren(i); i.src = C.logo;
});
if (C.favicon) $('link[rel="icon"]').href = C.favicon;

if (C.resenas.length) $('#reviews').replaceChildren(...C.resenas.map(r => {
  const f = document.createElement('figure'), b = document.createElement('blockquote'), c = document.createElement('figcaption');
  b.textContent = r.texto; c.textContent = r.nombre; f.append(b, c); return f;
}));

const box = $('#box');
$$('[data-full]').forEach(b => b.onclick = () => {
  const i = box.querySelector('img'); i.src = b.dataset.full; i.alt = b.dataset.t;
  box.querySelector('p').textContent = b.dataset.t; box.showModal();
});
box.onclick = e => { if (e.target === box || e.target.closest('button')) box.close(); };

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.remove('wait'); io.unobserve(x.target); } }));
  $$('main h2, .cards article, .gallery button, .steps li, .veh li').forEach(el => { el.classList.add('reveal', 'wait'); io.observe(el); });
}
