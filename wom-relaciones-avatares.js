/* Relaciones: pone en cada ficha el avatar actual del perfil enlazado en el nombre.
   Si el perfil no carga o no tiene avatar, se queda la imagen que ya tenga la ficha. */
(function () {
  var cache = {};
  function avatarDe(url) {
    if (!cache[url]) {
      cache[url] = fetch(url, { credentials: 'same-origin' })
        .then(function (r) { return r.ok ? r.text() : ''; })
        .then(function (t) {
          var d = new DOMParser().parseFromString(t, 'text/html');
          var i = d.querySelector('#profile-advanced-right .module .inner img');
          var s = i && i.getAttribute('src');
          return s && /^https?:\/\//.test(s) ? s : '';
        })
        .catch(function () { return ''; });
    }
    return cache[url];
  }
  function poner() {
    document.querySelectorAll('.wom-rl__ficha').forEach(function (f) {
      var a = f.querySelector('a.wom-rl__nombre');
      var img = f.querySelector('.wom-rl__camafeo img');
      if (!a || !img || f.getAttribute('data-av')) return;
      var h = a.getAttribute('href') || '';
      if (!/^(https?:\/\/[^\/]*wom-rpg\.foroactivo\.com)?\/u\d+/.test(h)) return;
      f.setAttribute('data-av', '1');
      avatarDe(h).then(function (s) { if (s) img.src = s; });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', poner); else poner();
})();
