/* Medición: Google Analytics, Google Ads y Meta. Solo se activa en el dominio oficial,
 * para que las pruebas no ensucien los datos. */
(function () {
  "use strict";
  window.JGT_MEDIR = function () {};
  try { // primer origen de la visita (anuncio, red social, otra web)
    var p = new URLSearchParams(location.search), h = document.referrer ? new URL(document.referrer).hostname : "";
    if (/josegarciatransfers\.com$|jose-garcia-reservas/.test(h)) h = "";
    var src = p.get("utm_source") || (p.get("gclid") ? "google_ads" : p.get("fbclid") ? "facebook_instagram" : h);
    if (src && !sessionStorage.getItem("jgt_origen")) sessionStorage.setItem("jgt_origen", src);
  } catch (e) {}
  if (!/^(www\.)?josegarciatransfers\.com$/.test(location.hostname) && !window.JGT_MEDIR_PRUEBA) return;
  function add(u) { var s = document.createElement("script"); s.async = true; s.src = u; document.head.appendChild(s); }
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  gtag("js", new Date()); gtag("config", "G-DXVY0VFY9Q"); gtag("config", "AW-18397905943");
  add("https://www.googletagmanager.com/gtag/js?id=G-DXVY0VFY9Q");
  var f = window.fbq = window._fbq = function () { f.callMethod ? f.callMethod.apply(f, arguments) : f.queue.push(arguments); };
  f.push = f; f.loaded = true; f.version = "2.0"; f.queue = [];
  add("https://connect.facebook.net/en_US/fbevents.js");
  fbq("init", "3258013914351831"); fbq("track", "PageView");
  /* Una solicitud es un prospecto, no una compra. */
  window.JGT_MEDIR = function (precio) {
    var id = "SW-" + Date.now() + "-" + Math.floor(Math.random() * 1e6), v = precio > 0 ? { value: precio, currency: "USD" } : {};
    fbq("track", "Lead", Object.assign({ content_name: "Solicitud de servicio" }, v), { eventID: id });
    gtag("event", "generate_lead", Object.assign({ send_to: "G-DXVY0VFY9Q" }, v));
    gtag("event", "conversion", Object.assign({ send_to: "AW-18397905943/hnFuCJ69hOQcEJeI58RE", transaction_id: id }, v));
  };
})();
