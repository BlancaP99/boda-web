/** @OnlyCurrentDoc */
// Recibe las confirmaciones de la web y añade una fila en la hoja.
// Vive en la hoja de Google: Extensiones > Apps Script. Esta copia es de referencia.
function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    const p = (e && e.parameter) || {};
    const all = (e && e.parameters) || {};
    // Texto plano y limitado: nada de lo que se escriba se ejecuta como fórmula
    const t = v => {
      const s = String(v || "").trim().slice(0, 1000);
      return /^[=+\-@]/.test(s) ? "'" + s : s;
    };
    if (p.web) return reply(true); // campo trampa para robots
    if (!t(p.nombre) || !t(p.email) || !["Sí", "No"].includes(p.asistencia)) return reply(false);
    const dias = all.dias || [];
    const d = n => (dias.includes(n) ? "Sí" : "");
    SpreadsheetApp.getActiveSpreadsheet().getSheets()[0].appendRow([
      new Date(), t(p.nombre), t(p.email), p.asistencia,
      d("Jueves"), d("Viernes"), d("Sábado"), d("Domingo"),
      t(p.acompanantes), t(p.autobus), t(p.alergias), t(p.cancion), t(p.mensaje)
    ]);
    return reply(true);
  } catch (err) {
    console.error(err);
    return reply(false);
  } finally {
    lock.releaseLock();
  }
}

function reply(ok) {
  return ContentService.createTextOutput(JSON.stringify({ ok: ok })).setMimeType(ContentService.MimeType.JSON);
}
