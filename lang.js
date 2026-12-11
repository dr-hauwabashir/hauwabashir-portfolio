/* Language switch. Everyone lands on the English site. The Turkish flag opens the current page
   machine-translated by Google Translate; the British flag returns to the original English page. */
(function () {
  var en = document.querySelector('.lang-switch [data-lang="en"]');
  var tr = document.querySelector('.lang-switch [data-lang="tr"]');
  if (!en || !tr) return;
  var site = 'drhauwabashir.com';
  var proxy = 'drhauwabashir-com.translate.goog';
  var path = location.pathname + location.hash;
  if (location.hostname === proxy) {
    en.href = 'https://' + site + path;
    en.removeAttribute('aria-current');
    tr.setAttribute('aria-current', 'true');
  } else if (location.hostname === site || location.hostname === 'www.' + site) {
    en.href = location.pathname + location.hash;
    tr.href = 'https://' + proxy + location.pathname + '?_x_tr_sl=en&_x_tr_tl=tr&_x_tr_hl=tr' + location.hash;
  }
})();
