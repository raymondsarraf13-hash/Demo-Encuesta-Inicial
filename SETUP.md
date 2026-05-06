# Setup — Encuesta Inicial interactiva

Este folder contiene 3 archivos:

- `index.html` — el archivo que vas a compartir con clientes potenciales (autocontenido).
- `apps_script.gs` — el código que conecta el HTML con tu Google Sheet.
- `SETUP.md` — esta guía.

Tienes que hacer un setup único de **~10 minutos** la primera vez. Después, solo compartes el `index.html`.

---

## Paso 1 — Crear el Google Sheet

1. Ve a [https://sheets.new](https://sheets.new) y crea una hoja nueva.
2. Renómbrala a algo como **"Encuesta Inicial — Respuestas"**.
3. Déjala vacía (el script creará la pestaña y los encabezados solo).

## Paso 2 — Pegar el script de Apps Script

1. Dentro del Google Sheet abre **Extensiones → Apps Script**.
2. Borra el código de ejemplo (`function myFunction() {}`).
3. Abre `apps_script.gs` (en este folder) y copia todo su contenido.
4. Pégalo en el editor de Apps Script.
5. Haz click en **Guardar** (ícono del disquete) y nómbralo "Encuesta Backend".

## Paso 3 — Desplegar como Web App

1. En la esquina superior derecha del editor, click en **Implementar → Nueva implementación**.
2. En el ícono de engrane elige **Tipo: Aplicación web**.
3. Configura:
   - **Descripción**: Encuesta Inicial v1
   - **Ejecutar como**: Yo (raymondsarraf13@gmail.com)
   - **Quién tiene acceso**: **Cualquier usuario** ← importante, si no, los clientes no podrán enviar.
4. Click en **Implementar**.
5. Google te pedirá autorización: aprueba los permisos (te pedirá acceso a Sheets y a enviar correos en tu nombre).
   - Si aparece un aviso "Google no ha verificado esta aplicación" → click en **Configuración avanzada → Ir a Encuesta Backend (no seguro)**. Es seguro porque es tu propio código.
6. Te dará una URL parecida a:
   ```
   https://script.google.com/macros/s/AKfycbxxxxxxxxxxxxxxxxxx/exec
   ```
   **Cópiala.**

## Paso 4 — Pegar la URL en `index.html`

1. Abre `index.html` con cualquier editor de texto (Notepad, VS Code…).
2. Busca esta línea (cerca del final, dentro de `<script>`):
   ```js
   const APPS_SCRIPT_URL = "REEMPLAZA_ESTA_URL_DEL_APPS_SCRIPT";
   ```
3. Reemplaza `REEMPLAZA_ESTA_URL_DEL_APPS_SCRIPT` por la URL que copiaste.
   El resultado debe verse así:
   ```js
   const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycb…/exec";
   ```
4. Guarda el archivo.

## Paso 5 — Probar end-to-end

1. Abre `index.html` con doble click en tu navegador.
2. Llena la encuesta como si fueras un cliente y envía.
3. Deberías ver la pantalla de "¡Gracias!".
4. Vuelve al Google Sheet → verás una nueva pestaña **Respuestas** con tu fila.
5. Revisa tu correo (`raymondsarraf13@gmail.com`) — deberías tener una notificación con el resumen.

> Si llega como spam la primera vez, márcalo como "no es spam" para que las próximas lleguen al inbox.

---

## Cómo compartir con un cliente

- **Opción A (más simple)**: envíale el archivo `index.html` por correo / WhatsApp. Lo abre con doble click.
- **Opción B (link)**: súbelo a Google Drive → click derecho → Compartir → cualquier persona con el link → "Visor". Comparte el link de descarga.
- **Opción C (web)**: súbelo a un hosting estático gratuito (Netlify Drop, GitHub Pages, Vercel) y comparte la URL pública.

> Como el HTML hace `fetch()` al Apps Script, el cliente necesita conexión a internet al momento de enviar. Si la red falla, el HTML le ofrece descargar un JSON de respaldo para enviarte manualmente.

## Cómo descargar las respuestas como xlsx

En el Google Sheet:

`Archivo → Descargar → Microsoft Excel (.xlsx)`

Cada fila es una respuesta. El orden de columnas coincide con el orden de preguntas de la encuesta.

---

## Cómo modificar la encuesta más adelante

- **Cambiar texto, opciones o estilos**: edita el HTML directamente.
- **Agregar/quitar campos**: hay que actualizar 3 lugares para que todo cuadre:
  1. El HTML (input nuevo/eliminado).
  2. El array `singles` o `multi-value` en `collectAnswers()` dentro del HTML.
  3. El array `HEADERS` en `apps_script.gs` (y volver a desplegar como **Administrar implementaciones → editar → Nueva versión**).
- **Cambiar correo de notificación**: edita `NOTIFY_EMAIL` en `apps_script.gs` y vuelve a desplegar.

## Troubleshooting

| Síntoma | Causa probable | Solución |
|---|---|---|
| El cliente envía y nunca llega nada | URL del script mal pegada o despliegue privado | Revisa Paso 3 punto 3 (acceso = "Cualquier usuario") y Paso 4 |
| Error CORS en consola | (Esto es esperado, está silenciado con `mode:'no-cors'`) | Ignorar; los datos sí llegan |
| Google Sheet no crea la pestaña "Respuestas" | El script no se autorizó | Ejecuta `doPost` manualmente una vez en el editor para forzar la autorización |
| No llega correo de notificación | Cuota diaria de MailApp alcanzada (100/día en cuentas gratis) | Revisa carpeta de spam; si no, espera al día siguiente o usa GmailApp |
