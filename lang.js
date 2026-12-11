/* Language switch. "Türkçe" opens the current page machine-translated by Google Translate.
   On the translated page the same button reads "English" and returns to the original. */
(function () {
  var a = document.querySelector('.lang-switch');
  if (!a) return;
  var site = 'drhauwabashir.com';
  var proxy = 'drhauwabashir-com.translate.goog';
  if (location.hostname === proxy) {
    a.href = 'https://' + site + location.pathname + location.hash;
    a.textContent = 'English';
    a.lang = 'en';
    a.hreflang = 'en';
    a.title = 'Read this site in English';
  } else if (location.hostname === site || location.hostname === 'www.' + site) {
    a.href = 'https://' + proxy + location.pathname + '?_x_tr_sl=en&_x_tr_tl=tr&_x_tr_hl=tr' + location.hash;
  }
})();
