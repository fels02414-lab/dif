# Portal informativo del DIF Cuautitlán

Sitio estático construido con HTML, CSS y JavaScript.

## Estructura

- `index.html`: página de inicio.
- `styles.css`: hoja de estilos local compartida por las páginas HTML.
- `assets/logos/`: logotipos existentes del proyecto.
- `assets/img/`: carpeta de imágenes del proyecto.
- `assets/js/`: scripts auxiliares de navegación y subsecciones.
- `direccion-general/`: páginas de la Dirección General.
- `secciones/`: áreas y unidades del portal.

## Publicar en GitHub Pages

1. Sube el contenido de esta carpeta al repositorio, conservando los nombres de carpetas y archivos.
2. En GitHub, abre **Settings → Pages**.
3. En **Build and deployment**, elige **Deploy from a branch**.
4. Selecciona la rama principal (`main`) y la carpeta `/ (root)`, y guarda.
5. Espera a que GitHub Pages publique el sitio.

## Revisión antes de publicar

- GitHub Pages distingue entre mayúsculas y minúsculas en las rutas. No renombres archivos sin actualizar sus enlaces.
- La información institucional y los datos de contacto deben verificarse con fuentes oficiales antes de usar el sitio como canal de atención.
- El portal es estático; no incluye base de datos ni procesa formularios en un servidor.


## Mejoras de navegación e interacción
- La navegación lateral compartida se implementa en `assets/js/site-enhancements.js` y se aplica a las páginas HTML del portal.
- Los estilos globales y responsive se encuentran en `styles.css`.
- El asistente de preguntas frecuentes funciona localmente y no usa una API externa.
- El formulario de Unidad de Informática prepara un correo `mailto:`; no guarda ni envía solicitudes por sí solo.
- El aviso de privacidad enlaza a la fuente oficial para evitar presentar una plantilla como documento legal aprobado.
- Los nombres y cargos de titulares deben verificarse antes de publicar.


## Correcciones visuales y de navegación (versión corregida)

- La navegación lateral ahora utiliza sectores desplegables y buscador, siguiendo el patrón de `DIF1-con-sidebar.zip`, adaptado a las rutas reales de este proyecto.
- Los nombres de unidades se muestran completos en varias líneas; no se truncan con puntos suspensivos.
- En escritorio, la barra lateral permanece expandida hasta que el usuario la contrae manualmente. En tabletas y móviles funciona como panel lateral con fondo de cierre.
- Se ajustó la jerarquía de títulos con tamaños fluidos (`clamp()`), espaciado y ajuste de texto.
- Las tarjetas flip tienen una altura mínima más generosa y calculan su altura en función del contenido de ambas caras; las caras permiten desplazamiento interno si un contenido excepcionalmente largo lo requiere.
- Se conserva el chat de preguntas frecuentes y los demás recursos existentes.

### Validación realizada

- Se comprobó la sintaxis de `assets/js/site-enhancements.js` con Node.js.
- Se verificó el balance de llaves de `styles.css`.
- Se revisaron las referencias locales `href` y `src` de las 49 páginas HTML: no se encontraron rutas locales inexistentes.
- No se realizó una prueba visual interactiva en todos los navegadores/resoluciones; conviene abrir el proyecto con Live Server y revisar especialmente los anchos de 375, 430, 768, 1024, 1366 y 1920 px.

## Informe de revisión técnica

Consulta `REVISION_TECNICA.md` para ver las comprobaciones de rutas locales, sintaxis JavaScript, IDs HTML y las limitaciones pendientes de validación visual.
