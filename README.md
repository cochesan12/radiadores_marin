# Radiadores Marín — versión 2

Sitio comercial estático construido con HTML, CSS y JavaScript vanilla.

## Qué cambió

- Se recuperó e integró el logotipo original que venía en el prototipo anterior (`assets/images/logo.png`).
- El cotizador guiado es ahora la acción principal: necesidad → tipo de vehículo/equipo → datos opcionales → resumen → WhatsApp.
- El mensaje de WhatsApp reúne la información elegida y escrita. El usuario todavía debe revisarlo y pulsar **Enviar** en WhatsApp.
- Los campos de marca, modelo/equipo, año, descripción, nombre y teléfono alternativo son opcionales. Esto permite cotizar maquinaria, tractocamiones y equipos con datos no estandarizados.
- Se eliminó la navegación duplicada de servicios/radiadores/tapas y los catálogos con precios de ejemplo.
- Se conservó una opción para solicitudes de talleres o negocios, sin publicar precios de mayoreo no confirmados.
- Se retiró la categoría “Cosméticos” y los productos ajenos al giro de radiadores.
- Se combinaron “Lavado” y “Mantenimiento” para evitar dos categorías casi iguales.
- Se eliminaron testimonios vacíos y afirmaciones de servicio a domicilio que no estaban confirmadas.
- Se añadieron botones destacados de cotización y llamada; en móviles permanecen visibles en una barra inferior.
- Se mantuvieron dirección y horarios como pendientes de confirmación. El botón de Maps busca el negocio por nombre, no afirma una dirección exacta.

## Ejecutar localmente

Desde esta carpeta, ejecute un servidor estático. Por ejemplo, con Python:

```bash
python -m http.server 8000
```

Abra `http://localhost:8000` en el navegador.

## Sitio publicado

https://cochesan12.github.io/radiadores_marin/

GitHub Pages sirve la rama `main` desde la raíz del repositorio. Al subir cambios a `main`, Pages actualiza el sitio automáticamente. `robots.txt` y `sitemap.xml` ya usan este dominio. El archivo `_headers` puede usarse en Cloudflare Pages; GitHub Pages no lo aplica.

Antes de confirmar información comercial, verifique la dirección y los horarios con el negocio. La página los presenta como pendientes. Las ilustraciones SVG de `assets/images/` son provisionales; conviene sustituirlas por fotos autorizadas cuando estén disponibles. Revise los botones de teléfono y WhatsApp en un celular real.

## Datos del negocio

Los datos principales están en `config.js`. El teléfono y WhatsApp confirmados son `782 243 5973`.

## Nota sobre el cotizador

El cotizador no envía datos a un servidor ni almacena información. Construye un mensaje de WhatsApp mediante `wa.me`; el visitante debe confirmar el envío dentro de WhatsApp.
