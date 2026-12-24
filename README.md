# Radiadores Marín — versión 3

Sitio comercial estático construido con HTML, CSS y JavaScript vanilla.

## Cambios de esta versión

- Se aplicó una identidad visual amarillo patito, combinada con grafito, negro y fondos crema. Los botones amarillos utilizan texto oscuro para mantener el contraste.
- Se conservaron el logotipo del taller, las secciones comerciales y la estructura ligera sin frameworks.
- En la portada aparecen tres acciones principales: cotizar, llamar al 782 243 5973 y abrir la ubicación exacta compartida por el negocio en Google Maps.
- El enlace de ubicación está centralizado en `config.js` y se reutiliza en portada, contacto, ubicación y barra móvil.

## Cotizador guiado

El primer menú contiene estas opciones y en este orden:

1. **No estoy seguro, necesito orientación**: abre WhatsApp directamente con un mensaje para pedir orientación.
2. **Mantenimiento o limpieza**: marca → modelo → año → resumen → WhatsApp.
3. **Reparación o revisión**: el mismo recorrido, con un cuadro opcional para describir la falla.
4. **Soy negocio o empresa**: ofrece primero el botón para contactar directamente por WhatsApp; debajo permite elegir maquinaria, camiones y tractocamiones, motores o máquinas estacionarias, u otro equipo. Al seleccionar un tipo, permite añadir marca, modelo, año, empresa y descripción, todos opcionales.

En los selectores de marca, modelo y año, la primera opción es respectivamente **No sé la marca**, **No sé el modelo** y **No sé el año**. Cuando el cliente conoce marca o modelo, también puede elegir otra opción y escribir el dato. El catálogo de marcas y modelos está en `script.js` y se puede ampliar fácilmente. La lista de años es un selector de identificación del vehículo; no es un verificador de compatibilidad de refacciones.

El cotizador construye un mensaje de WhatsApp. No envía datos a un servidor y el cliente debe revisar y pulsar **Enviar** en WhatsApp.

## Ejecutar localmente

Desde esta carpeta, ejecute un servidor estático. Por ejemplo, con Python:

```bash
python -m http.server 8000
```

Abra `http://localhost:8000` en el navegador.

## Sitio publicado

https://cochesan12.github.io/radiadores_marin/

GitHub Pages sirve la rama `main` desde la raíz del repositorio y publica automáticamente los cambios enviados a `main`. `robots.txt` y `sitemap.xml` apuntan al dominio del sitio. El archivo `_headers` se conserva para Cloudflare Pages; GitHub Pages no lo aplica.

La dirección y los horarios aparecen como pendientes de confirmación. Las ilustraciones SVG son provisionales; sustituirlas por fotos autorizadas cuando estén disponibles. Revise llamada, WhatsApp y Maps desde un celular real.

## Datos confirmados

- Nombre: Radiadores Marín.
- Teléfono y WhatsApp: 782 243 5973.
- Ubicación de Google Maps: `https://maps.app.goo.gl/VjhC9Xs4UgX9dpdTA`.
- Especialidad: radiadores y sistemas de enfriamiento.
- Vehículos/equipos: autos, camionetas, camiones y tractocamiones, maquinaria y motores estacionarios.

Los datos principales están en `config.js`. La dirección y los horarios escritos en la página siguen marcados como pendientes de confirmación.
