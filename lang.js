/* Language menu. Everyone lands on the English site. "Türkçe" opens the current page
   machine-translated by Google Translate; "English" returns to the original page. */
(function () {
  var menu = document.querySelector('.lang-menu');
  if (!menu) return;
  var en = menu.querySelector('[data-lang="en"]');
  var tr = menu.querySelector('[data-lang="tr"]');
  var label = menu.querySelector('.lang-current');
  var summary = menu.querySelector('summary');
  var site = 'drhauwabashir.com';
  var proxy = 'drhauwabashir-com.translate.goog';
  if (location.hostname === proxy) {
    en.href = 'https://' + site + location.pathname + location.hash;
    en.removeAttribute('aria-current');
    tr.setAttribute('aria-current', 'true');
    label.textContent = 'TR';
    summary.setAttribute('aria-label', 'Dil: Türkçe');
  } else if (location.hostname === site || location.hostname === 'www.' + site) {
    en.href = location.pathname + location.hash;
    tr.href = 'https://' + proxy + location.pathname + '?_x_tr_sl=en&_x_tr_tl=tr&_x_tr_hl=tr' + location.hash;
  }
  // Close the menu when clicking elsewhere or pressing Escape.
  document.addEventListener('click', function (e) { if (menu.open && !menu.contains(e.target)) menu.open = false; });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && menu.open) { menu.open = false; summary.focus(); } });
})();
