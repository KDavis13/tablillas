/* Tablillas · avatares de perfil
   Pone en una imagen el avatar actual (y, si se pide, el nombre) de un usuario del foro, a partir del enlace a su perfil.
   Si el perfil no carga o no tiene avatar, la imagen conserva lo que ya tenga.

   USO EN UN MENSAJE (vale para cualquier tablilla):
     <img data-perfil="/u57" alt="">                       la propia imagen
     <div data-perfil="/u57"><img alt=""></div>            la primera imagen de dentro
     <span data-nombre></span>   (dentro de esa caja) escribe el nombre de usuario del perfil
   En las tarjetas de Relaciones, si dejas vacío el texto del enlace del nombre, se rellena solo.

   CONFIGURACIÓN OPCIONAL (antes de cargar el script):
     window.TABLILLAS_AVATARES = {
       avatar:  ['selector del avatar en la página de perfil'],
       bloques: [{ caja:'.mi-ficha', enlace:'a.mi-nombre', imagen:'.mi-foto img' }]
     };
   Por defecto entienden las tarjetas de Relaciones (wom-rl), la del staff y la de fichas. */
(function () {
  var cfg = window.TABLILLAS_AVATARES || {};
  var avatares = [].concat(cfg.avatar || [], [
    '#profile-advanced-right .module .inner img',
    '.profile-avatar img', '#profile-advanced-right img', 'dl.avatar img'
  ]);
  var bloques = [{ caja: '.wom-rl__tarjeta', enlace: 'a.wom-rl__nombre', imagen: '.wom-rl__camafeo img' }]
    .concat(cfg.bloques || []);
  var cache = {};

  function perfil(h) {
    try {
      var u = new URL(h, location.href);
      return u.origin === location.origin && /^\/u\d+/.test(u.pathname) ? u : null;
    } catch (e) { return null; }
  }
  function datosDe(u) {
    var k = u.pathname;
    if (!cache[k]) {
      cache[k] = fetch(u.href, { credentials: 'same-origin' })
        .then(function (r) { return r.ok ? r.text() : ''; })
        .then(function (t) {
          var d = new DOMParser().parseFromString(t, 'text/html');
          var av = '';
          for (var n = 0; n < avatares.length && !av; n++) {
            var i = d.querySelector(avatares[n]);
            var s = i && i.getAttribute('src');
            if (s) { s = new URL(s, u).href; if (/^https?:/.test(s)) av = s; }
          }
          var h = d.querySelector('h1.page-title');
          var nom = ((h ? h.textContent.split('::').pop() : d.title.replace(/^Perfil\s*-\s*/, '')) || '').trim();
          return { avatar: av, nombre: nom };
        })
        .catch(function () { return { avatar: '', nombre: '' }; });
    }
    return cache[k];
  }
  function aplicar(el, h, img, nom) {
    var u = perfil(h);
    if (!u || el.getAttribute('data-av')) return;
    if (!img && !nom) return;
    el.setAttribute('data-av', '1');
    datosDe(u).then(function (d) {
      if (img && d.avatar) img.src = d.avatar;
      if (nom && d.nombre) nom.textContent = d.nombre;
    });
  }
  function poner() {
    document.querySelectorAll('[data-perfil]').forEach(function (el) {
      aplicar(el, el.getAttribute('data-perfil'), el.tagName === 'IMG' ? el : el.querySelector('img'), el.querySelector('[data-nombre]'));
    });
    bloques.forEach(function (b) {
      document.querySelectorAll(b.caja).forEach(function (c) {
        var a = c.querySelector(b.enlace);
        aplicar(c, a && a.getAttribute('href'), c.querySelector(b.imagen), a && !a.textContent.trim() ? a : null);
      });
    });
  }
  var t;
  function pronto() { clearTimeout(t); t = setTimeout(poner, 150); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', poner); else poner();
  if (window.MutationObserver) new MutationObserver(pronto).observe(document.documentElement, { childList: true, subtree: true });
})();
