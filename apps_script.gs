// ============================================================
// Encuesta Inicial — Control de Flujos de Efectivo
// Backend: Google Apps Script desplegado como Web App
// Pega este código en el editor de Apps Script de tu Google Sheet
// (Extensiones → Apps Script) y despliégalo como Aplicación Web.
// ============================================================

const SHEET_NAME    = 'Respuestas';
const NOTIFY_EMAIL  = 'raymondsarraf13@gmail.com';

const HEADERS = [
  'timestamp',
  'nombre_comercial','razon_social','pagina_web','tu_nombre','puesto','correo',
  'industria','industria_detalle',
  'finanzas_internas','subareas','otra_subarea','apoyo_externo','apoyo_externo_detalle',
  'movimientos_mes',
  'herramientas','office_detalle','erp_detalle',
  'control_registros','empleados_detalle',
  'monedas','monedas_detalle',
  'cuentas_banco',
  'q8_ingresos','q9_egresos','q10_margen','q11_cxp','q12_cxc','q13_impuestos',
  'q14_programacion_pagos','q15_riesgo_liquidez','q16_presupuestos',
  'q17_gastos_no_autorizados','q18_confianza_info','q19_gobierno_corp',
  'q20_visibilidad','q21_calidad_dato','q22_trazabilidad','q23_planeacion',
  'q24_ranking',
  'q25_no_quieres'
];

const SLIDER_FIELDS = new Set([
  'q8_ingresos','q9_egresos','q10_margen','q11_cxp','q12_cxc','q13_impuestos',
  'q14_programacion_pagos','q15_riesgo_liquidez','q16_presupuestos',
  'q17_gastos_no_autorizados','q18_confianza_info','q19_gobierno_corp'
]);

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const sheet = ensureSheet_();

    const row = HEADERS.map(h => {
      const v = data[h];
      if (Array.isArray(v)) return v.join(' | ');
      if (SLIDER_FIELDS.has(h)) return (v === undefined || v === null || v === '') ? '' : Number(v);
      return v == null ? '' : v;
    });
    sheet.appendRow(row);

    sendNotification_(data);

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService.createTextOutput(
    'Encuesta Inicial backend activo. Usa POST para enviar respuestas.'
  );
}

function ensureSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow(HEADERS);
    const headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
    headerRange.setFontWeight('bold').setBackground('#526D7F').setFontColor('#FFFFFF');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function sendNotification_(data) {
  const empresa = data.nombre_comercial || data.razon_social || '(sin nombre)';
  const persona = data.tu_nombre ? `${data.tu_nombre}${data.puesto ? ' — ' + data.puesto : ''}` : '(sin nombre)';
  const subject = `Nueva respuesta — ${empresa}`;

  const lines = HEADERS.map(h => {
    const v = data[h];
    const display = Array.isArray(v) ? v.join(', ') : (v === '' || v == null ? '—' : v);
    return `${h}: ${display}`;
  }).join('\n');

  const body =
    `Llegó una nueva respuesta a la Encuesta Inicial.\n\n` +
    `Empresa: ${empresa}\n` +
    `Contacto: ${persona}\n` +
    `Correo: ${data.correo || '—'}\n\n` +
    `--- Respuestas completas ---\n${lines}\n`;

  MailApp.sendEmail({ to: NOTIFY_EMAIL, subject, body });
}
