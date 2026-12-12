/* Contagem regressiva das encomendas de Natal da Zadoni.
   Prazo real informado pelo dono: encomendas até 23/12/2026 (fechamento da loja, 23h30).
   Sem JavaScript, fica o texto fixo do HTML ("Encomendas de Natal até 23/12").
   Depois do prazo, o aviso some sozinho. Remover os elementos [data-natal-countdown] em 26/12. */
(function () {
  var fim = new Date('2026-12-23T23:30:00-03:00').getTime();
  var avisos = document.querySelectorAll('[data-natal-countdown]');
  if (!avisos.length) return;

  if (!document.getElementById('natal-contagem-css')) {
    var css = document.createElement('style');
    css.id = 'natal-contagem-css';
    css.textContent =
      '.natal-contagem{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:.25rem .5rem;' +
      'padding:.55rem .9rem;border-radius:999px;background:#7a1f2b;color:#fff;font-weight:700;font-size:.92rem;' +
      'line-height:1.3;text-align:center;text-decoration:none;margin:.75rem auto;max-width:640px}' +
      '.natal-contagem:hover,.natal-contagem:focus-visible{background:#5e1520;color:#fff}' +
      '.natal-contagem [data-natal-countdown-tempo]{background:rgba(255,255,255,.16);border-radius:999px;padding:.1rem .55rem}' +
      '.natal-contagem [data-natal-countdown-tempo]:empty{display:none}' +
      '.natal-contagem--faixa{border-radius:0;max-width:none;margin:0;font-size:.88rem}';
    document.head.appendChild(css);
  }

  function texto(ms) {
    var min = Math.floor(ms / 60000);
    var d = Math.floor(min / 1440);
    var h = Math.floor((min % 1440) / 60);
    var m = min % 60;
    if (d > 0) return 'faltam ' + d + (d > 1 ? ' dias' : ' dia') + (h > 0 ? ' e ' + h + 'h' : '');
    if (h > 0) return 'faltam ' + h + 'h e ' + m + 'min';
    return 'faltam ' + Math.max(m, 1) + ' min';
  }

  function atualizar() {
    var resta = fim - Date.now();
    for (var i = 0; i < avisos.length; i++) {
      if (resta <= 0) { avisos[i].hidden = true; continue; }
      var alvo = avisos[i].querySelector('[data-natal-countdown-tempo]');
      if (alvo) alvo.textContent = texto(resta);
    }
    if (resta > 0) setTimeout(atualizar, 30000);
  }

  atualizar();
})();
