(function () {
  // mobile menu
  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');
  burger.addEventListener('click', function () {
    var open = nav.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  // back to top
  var totop = document.getElementById('totop');
  var onScroll = function () { totop.classList.toggle('is-on', window.scrollY > 400); };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // callback modal
  var modal = document.getElementById('callback');
  document.querySelectorAll('[data-callback]').forEach(function (b) {
    b.addEventListener('click', function () {
      nav.classList.remove('is-open');
      burger.setAttribute('aria-expanded', 'false');
      modal.showModal();
    });
  });
  modal.querySelector('[data-close]').addEventListener('click', function () { modal.close(); });
  modal.addEventListener('click', function (e) { if (e.target === modal) { modal.close(); } });

  // demo form: checks required fields, sends nothing
  var form = document.getElementById('callback-form');
  var msg = document.getElementById('form-msg');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var ok = true;
    ['name', 'phone'].forEach(function (n) {
      var f = form.elements[n];
      var bad = !f.value.trim();
      f.classList.toggle('is-error', bad);
      if (bad) { ok = false; }
    });
    var agree = form.querySelector('input[type=checkbox][name=agree]');
    if (!agree.checked) { ok = false; }
    msg.textContent = ok
      ? 'Демо-версия: заявка не отправляется.'
      : 'Заполните имя и телефон и отметьте согласие на обработку персональных данных.';
  });

  // cookie notice
  var key = 'okc_demo_cookie_ok';
  var box = document.getElementById('cookie');
  var seen = false;
  try { seen = !!localStorage.getItem(key); } catch (e) { }
  if (!seen) { box.hidden = false; }
  document.getElementById('cookie-ok').addEventListener('click', function () {
    try { localStorage.setItem(key, '1'); } catch (e) { }
    box.hidden = true;
  });
})();
