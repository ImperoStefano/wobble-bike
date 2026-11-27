/* WobbleBike V37: never leave a silent blank page after a failed startup. */
/* WobbleBike (ex Doodle Wheels): copia una sola volta le vecchie chiavi dw_/dw- nelle nuove wb_/wb-,
   così lingua, audio, record personali e fantasmi non si perdono col cambio nome. */
(() => {
  try {
    if (localStorage.getItem('wb_migrated_v1')) return;
    const old = [];
    for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (/^dw[_-]/.test(k)) old.push(k); }
    old.forEach(k => {
      const nk = 'wb' + k.slice(2).replace(/dw_best/g, 'wb_best');
      if (localStorage.getItem(nk) === null) localStorage.setItem(nk, String(localStorage.getItem(k)).replace(/dw_best/g, 'wb_best'));
    });
    localStorage.setItem('wb_migrated_v1', '1');
  } catch (_) {}
})();
(() => {
  'use strict';
  let initialError = '';
  window.addEventListener('error', e => {
    if (e && e.message && !initialError) initialError = String(e.message);
  });
  window.addEventListener('DOMContentLoaded', () => {
    window.setTimeout(() => {
      const problems = [];
      if (typeof Peer === 'undefined') problems.push('PeerJS');
      if (typeof Matter === 'undefined') problems.push('Matter.js');
      if (window.__wbBootReady !== true) problems.push('inizializzazione');
      if (!problems.length) return;
      const cover = document.getElementById('boot-failure');
      if (!cover) return;
      const txt = document.getElementById('boot-failure-message');
      if (txt) {
        txt.textContent = problems.includes('inizializzazione') && !problems.includes('PeerJS') && !problems.includes('Matter.js')
          ? 'Si è verificato un errore durante l’avvio. Ricarica la pagina. Se persiste, segnala il problema.'
          : 'Non è stato possibile caricare alcuni componenti del gioco (' + problems.join(', ') + '). Controlla la connessione e ricarica la pagina.';
      }
      window.__wbBootError = initialError || problems.join(', ');
      cover.hidden = false;
    }, 1100);
  }, { once:true });
})();
