/* Guarda en la base central cada solicitud que el cliente envía por WhatsApp.
 * Si falla, WhatsApp se abre igual: nunca bloquea al cliente. */
(function () {
  "use strict";
  var URL_ = window.JGT_CAPTURA_URL || "https://hrztulckwanbyeruxqad.supabase.co/rest/v1/solicitudes_web";
  var KEY = "sb_publishable_hSds3MbmfQORsUoJHmjbAQ__pM1HRRN"; // clave pública: solo permite enviar, no leer
  var sent = {};
  function field(t, k) { var m = t.match(new RegExp("^" + k + ": *(.+)$", "m")); return m ? m[1].trim() : ""; }
  function parse(t) {
    var combo = /COMBO · (\d+)/.exec(t), tour = field(t, "Tour") || field(t, "Excursión");
    var price = /^(?:Total|Precio) estimado: US\$([\d.]+)/m.exec(t), d = /^Fecha: (\d{2})\/(\d{2})\/(\d{4})/m.exec(t);
    var from = "";
    try { from = sessionStorage.getItem("jgt_origen") || ""; } catch (e) {}
    return {
      nombre: field(t, "Nombre").slice(0, 120), whatsapp: field(t, "WhatsApp").replace(/[^0-9+() .-]/g, "").slice(0, 30),
      servicio: (combo ? "Combo de " + combo[1] + " servicios" : tour || field(t, "Origen") + " → " + field(t, "Destino")).slice(0, 300),
      detalle: t.slice(0, 6000), fecha_servicio: d ? d[3] + "-" + d[2] + "-" + d[1] : null,
      precio_usd: price ? Number(price[1]) : null, idioma: window.JGT_LANG === "en" ? "en" : "es", origen_visita: from.slice(0, 300) || null
    };
  }
  document.addEventListener("click", function (ev) {
    var a = ev.target.closest && ev.target.closest('a[href*="wa.me/"][href*="text="]');
    if (!a || (window.__JGT_CAPTURE__ && !window.JGT_CAPTURA_URL)) return; // las pruebas no guardan
    try {
      var t = new URL(a.href).searchParams.get("text") || "", r = parse(t);
      if (!r.nombre || r.whatsapp.length < 7 || sent[t]) return;
      sent[t] = 1;
      try { window.JGT_MEDIR && window.JGT_MEDIR(r.precio_usd); } catch (e) {}
      fetch(URL_, { method: "POST", keepalive: true, headers: { "Content-Type": "application/json", apikey: KEY, Prefer: "return=minimal" }, body: JSON.stringify(r) })
        .then(function (x) { if (!x.ok) delete sent[t]; }).catch(function () { delete sent[t]; });
    } catch (e) {}
  }, true);
})();
