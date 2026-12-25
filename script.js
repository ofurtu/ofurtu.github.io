/* Olesea's Corner: puțin JavaScript. Fără el, blogul se citește la fel de bine. */

/* Pornește cât mai devreme, ca pagina să nu clipească: citește lumina aleasă data trecută. */
document.documentElement.classList.add('js');
function citesteLumina() {
  try {
    var m = localStorage.getItem('olesea-lumina');
    if (m === 'zi' || m === 'seara') document.documentElement.setAttribute('data-lumina', m);
  } catch (e) { /* browserul nu lasă pagina să țină minte: urmează calculatorul */ }
}
citesteLumina();

document.addEventListener('DOMContentLoaded', function () {
  var radacina = document.documentElement;

  /* ---------- Lampa: apăsată = seară, neapăsată = zi ---------- */
  var lampa = document.querySelector('.lampa');
  var intunecat = matchMedia('(prefers-color-scheme: dark)');
  function eSeara() {
    var m = radacina.getAttribute('data-lumina');
    return m ? m === 'seara' : intunecat.matches;
  }
  function arataLampa() {
    if (lampa) lampa.setAttribute('aria-pressed', eSeara() ? 'true' : 'false');
  }
  if (lampa) lampa.addEventListener('click', function () {
    var m = eSeara() ? 'zi' : 'seara';
    radacina.setAttribute('data-lumina', m);
    try { localStorage.setItem('olesea-lumina', m); } catch (e) {}
    arataLampa();
  });
  if (intunecat.addEventListener) intunecat.addEventListener('change', arataLampa);
  arataLampa();

  /* ---------- Obiectele din cameră: mergi la prima carte a temei ---------- */
  var raft = document.querySelector('.raft');
  var mesaj = document.querySelector('.gol');
  function mergiLaTema() {
    if (!raft) return;
    if (mesaj) mesaj.textContent = '';
    if (!/^#tema-[a-z]+$/.test(location.hash)) return;
    var carte = raft.querySelector('.teanc .' + location.hash.slice(1) + ' .carte');
    if (carte) {
      carte.focus({ preventScroll: true });
      carte.scrollIntoView({ block: 'center' });
    } else {
      if (mesaj) mesaj.textContent = 'Încă nu e niciun articol pe tema asta.';
      raft.scrollIntoView();
    }
  }
  if (raft) {
    addEventListener('hashchange', mergiLaTema);
    /* a doua apăsare pe același obiect nu schimbă adresa, deci o prindem aici */
    raft.ownerDocument.querySelectorAll('.teme a').forEach(function (a) {
      a.addEventListener('click', function () { if (a.hash === location.hash) mergiLaTema(); });
    });
    addEventListener('load', function () {
      var n = performance.getEntriesByType('navigation')[0];
      /* la „Înapoi” browserul te lasă singur unde erai */
      if (!n || n.type === 'navigate') mergiLaTema();
    });
  }

  /* ---------- Între pagini: cartea apăsată devine coperta articolului ---------- */
  var coperta = document.querySelector('.coperta');
  document.querySelectorAll('a.carte').forEach(function (carte) {
    carte.addEventListener('click', function () {
      curataNume();
      if (coperta) coperta.style.viewTransitionName = 'none';
      carte.style.viewTransitionName = 'carte';
    });
  });
  function curataNume() {
    document.querySelectorAll('a.carte').forEach(function (c) { c.style.viewTransitionName = ''; });
    if (coperta) coperta.style.viewTransitionName = '';
  }
  addEventListener('pageshow', function () {
    curataNume();
    citesteLumina(); /* poate ai umblat la lampă pe altă pagină */
    arataLampa();
  });
});
