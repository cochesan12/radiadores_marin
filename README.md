# Radiadores Marín — sitio web

Sitio comercial estático desarrollado con HTML, CSS y JavaScript vanilla.

## Sitio publicado

https://cochesan12.github.io/radiadores_marin/

GitHub Pages sirve la rama `main` desde la raíz del repositorio. Para publicar cambios, suba los archivos de esta carpeta a `main`; GitHub Pages actualizará el sitio automáticamente.

## Ejecutar localmente

Desde esta carpeta, ejecute:

```bash
python -m http.server 8000
```

Después abra <http://localhost:8000> en el navegador.

## Datos del negocio

Edite `config.js` para actualizar los datos centralizados.

- Teléfono confirmado: `782 243 5973`.
- WhatsApp confirmado: <https://wa.me/527822435973>.
- Especialidad: radiadores y sistemas de enfriamiento.
- Vehículos: autos, camionetas, camiones y tractocamiones, maquinaria y motores estacionarios.
- La dirección y los horarios aparecen en el sitio como pendientes de verificación.

El formulario no envía datos a un servidor: construye un mensaje y abre WhatsApp para que el cliente lo revise y lo envíe.

## Logotipo e imágenes

El negocio cuenta con logotipo, pero el archivo no venía incluido en el ZIP recibido. El encabezado conserva el nombre en texto mientras `logo` esté vacío. Las ilustraciones SVG de `assets/images/` son marcadores provisionales, no fotografías de trabajos reales ni del establecimiento. Sustitúyalas por imágenes autorizadas y actualice sus rutas y textos alternativos en `index.html`.

## Datos pendientes de confirmar

- Verificar la dirección exacta y el punto del mapa.
- Confirmar los horarios.
- Incorporar el logotipo y fotografías reales autorizadas.
- Añadir una imagen `og:image` de 1200 × 630 px para compartir el sitio en redes sociales.
- Confirmar cada servicio mostrado con el negocio.

`sitemap.xml` y `robots.txt` apuntan al dominio actual de GitHub Pages. GitHub Pages no admite el archivo `_headers` de Cloudflare Pages.
