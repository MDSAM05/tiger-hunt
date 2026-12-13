/*
 * Google Analytics 4
 * ------------------
 * Paste your Measurement ID below to switch analytics on.
 * Create one at https://analytics.google.com → Admin → Data streams → Web.
 * Until a valid ID is set, this file does nothing (no requests, no errors).
 *
 *   var GA_ID = 'G-XXXXXXXXXX';
 */
(function () {
  var GA_ID = ''; // <-- paste your G-XXXXXXXXXX here

  window.track = function () {};

  if (!/^G-[A-Z0-9]{6,}$/.test(GA_ID) || GA_ID.indexOf('XXXX') !== -1) return;

  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA_ID);
  document.head.appendChild(s);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', GA_ID, { anonymize_ip: true, send_page_view: true });

  window.track = function (name, params) {
    try { window.gtag('event', name, params || {}); } catch (e) {}
  };
})();
