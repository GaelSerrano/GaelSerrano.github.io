(function () {
  var btn = document.querySelector('.menu-btn');
  var sidebar = document.getElementById('nav');
  if (!btn || !sidebar) return;

  btn.addEventListener('click', function () {
    var open = sidebar.classList.toggle('open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  sidebar.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      sidebar.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
    });
  });
})();
