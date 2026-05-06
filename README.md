# Encuesta Inicial — Control de Flujos de Efectivo

Encuesta web autocontenida para clientes potenciales del producto **Control de Flujos de Efectivo** (RAI).

El cliente la abre en su navegador, llena 25 preguntas en 4 secciones y al enviar las respuestas aterrizan automáticamente en un Google Sheet (descargable como `.xlsx`) y llega una notificación al correo de Ray.

## Archivos

| Archivo | Descripción |
|---|---|
| `index.html` | Formulario autocontenido (HTML + CSS + JS inline). Es el archivo que se comparte con el cliente o se publica vía GitHub Pages. |
| `apps_script.gs` | Backend de Google Apps Script que recibe el POST y escribe la respuesta como una fila en el Google Sheet. |
| `SETUP.md` | Instrucciones paso a paso para configurar el Google Sheet, desplegar el Apps Script y pegar la URL en el HTML. |

## Stack

- HTML/CSS/JS vanilla — sin dependencias ni build step.
- Google Apps Script + Google Sheets como backend (gratis, sin servidor propio).
- Opcionalmente: GitHub Pages para hostear el `index.html` en una URL pública.

## Cómo desplegar

Sigue las instrucciones en [`SETUP.md`](./SETUP.md). Setup único de ~10 min.

## Cómo actualizar

Edita los archivos, luego:

```bash
git add .
git commit -m "Descripción del cambio"
git push
```

Si está activado GitHub Pages, los cambios se publican solos en ~1 min.
