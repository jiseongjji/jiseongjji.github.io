(function () {
  var q = document.getElementById('q');
  if (!q) return;
  var empty = document.getElementById('qEmpty');
  var lists = Array.prototype.slice.call(document.querySelectorAll('.tool-list'));
  var items = [];
  lists.forEach(function (ul) {
    Array.prototype.forEach.call(ul.children, function (li) {
      var hay = (li.textContent + ' ' + (li.getAttribute('data-k') || '')).toLowerCase().replace(/\s+/g, '');
      items.push({ li: li, ul: ul, hay: hay });
    });
  });

  function run() {
    var terms = q.value.toLowerCase().split(/\s+/).filter(Boolean);
    var shownPerList = new Map();
    var total = 0;
    items.forEach(function (it) {
      var ok = terms.every(function (t) { return it.hay.indexOf(t) !== -1; });
      it.li.hidden = !ok;
      if (ok) { total++; shownPerList.set(it.ul, (shownPerList.get(it.ul) || 0) + 1); }
    });
    lists.forEach(function (ul) {
      var has = shownPerList.get(ul) > 0;
      ul.hidden = !has;
      var h = ul.previousElementSibling;
      if (h && h.tagName === 'H2') h.hidden = !has;
    });
    empty.hidden = total > 0;
  }

  var m = /[?&]q=([^&]*)/.exec(location.search);
  if (m) { try { q.value = decodeURIComponent(m[1].replace(/\+/g, ' ')); } catch (e) {} }
  q.addEventListener('input', run);
  q.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') {
      var first = items.filter(function (it) { return !it.li.hidden; })[0];
      if (first && q.value.trim()) location.href = first.li.querySelector('a').href;
    }
  });
  run();
})();
