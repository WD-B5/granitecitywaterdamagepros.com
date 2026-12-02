(function () {
  var BP = 900;
  var btn = document.querySelector('.navtoggle');
  var menu = document.getElementById('navlinks');
  if (!btn || !menu) return;
  function setOpen(open) {
    menu.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    btn.innerHTML = open ? '&times;' : '&#9776;';
  }
  btn.addEventListener('click', function () { setOpen(!menu.classList.contains('open')); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
  menu.addEventListener('click', function (e) {
    if (e.target.tagName === 'A' && window.innerWidth <= BP) setOpen(false);
  });
  var drops = menu.querySelectorAll('.hasdrop > .navbtn');
  Array.prototype.forEach.call(drops, function (b) {
    b.addEventListener('click', function () {
      if (window.innerWidth > BP) { b.parentNode.classList.toggle('open'); }
    });
  });
  window.addEventListener('resize', function () { if (window.innerWidth > BP) setOpen(false); });
})();
