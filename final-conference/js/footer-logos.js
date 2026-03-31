/* Data-driven footer logos — root-absolute paths, same CSS effects */
(function () {
  function byOrder(a, b) {
    var A = (a && a.order != null) ? a.order : 999;
    var B = (b && b.order != null) ? b.order : 999;
    return A - B;
  }

  function render(container, items) {
    container.innerHTML = '';
    items.forEach(function (it) {
      var img = document.createElement('img');
      img.src = it.src;
      img.alt = it.alt || '';
      img.loading = 'lazy';
      if (it.href) {
        var a = document.createElement('a');
        a.href = it.href;
        a.target = '_blank';
        a.rel = 'noopener';
        a.style.lineHeight = 0;
        a.appendChild(img);
        container.appendChild(a);
      } else {
        container.appendChild(img);
      }
    });
  }

  fetch('/assets/data/logos.json', { cache: 'no-store' })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (json) {
      if (!json || !Array.isArray(json.items)) return;
      var items = json.items.slice().sort(byOrder);
      document.querySelectorAll('.institution-logos')
        .forEach(function (el) { render(el, items); });
    })
    .catch(function () { /* silent */ });
})();
