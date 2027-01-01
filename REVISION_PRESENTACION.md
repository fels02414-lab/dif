# Actualización para exposición — DIF Cuautitlán

## Cambios aplicados
1. Se retiró de `direccion-general/organigrama.html` únicamente el botón «Imprimir organigrama». Se conservó el botón «Abrir versión PDF» y el archivo PDF dentro de `documentos/`.
2. Se reconstruyó el gráfico del organigrama a partir de la información legible del PDF original para eliminar rótulos repetidos. Se conservaron nombres, cargos, unidades y las leyendas «Responsable por confirmar» y «Nombre no indicado».
3. Se añadió un modo de presentación global desde `assets/js/site-enhancements.js` y reglas nuevas al final de `styles.css`.
4. El modo se activa con el botón flotante o `Ctrl + Shift + P`; intenta entrar a pantalla completa cuando el navegador lo permite. Se desactiva desde el mismo botón.
5. Durante el modo presentación, la barra lateral se compacta, se mejora la escala de encabezados y se conserva el acceso a Chat Vox.
6. Se actualizó el texto de ayuda del chat para que no prometa un botón PDF que ya no aparece en el organigrama.

## Pruebas
- Se verificará la sintaxis JavaScript con `node --check`.
- Se comprobará la integridad del ZIP y la presencia del script global en las páginas.
- El modo de pantalla completa depende del soporte y permiso del navegador; si no se concede, el modo visual permanece activo.


## Ajuste posterior
- Se eliminó el botón flotante «Modo presentación» de la interfaz.
- El modo presentación se mantiene disponible mediante el atajo `Ctrl + Shift + P` y conserva sus estilos y comportamiento global.
- Se mantuvo el botón «Abrir versión PDF» del organigrama y sigue eliminado el botón de impresión.
