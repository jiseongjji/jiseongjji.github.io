(function () {
  'use strict';

  function $(id) { return document.getElementById(id); }
  function int(v) { var n = parseInt(String(v).replace(/[^0-9]/g, ''), 10); return isFinite(n) ? n : NaN; }
  function fmt(n) { return Math.round(n).toLocaleString('ko-KR'); }
  function sec(s) {
    var m = Math.floor(s / 60), r = s % 60;
    if (m === 0) return r + '초';
    return m + '분' + (r ? ' ' + r + '초' : '');
  }
  var MAX = 100000000;

  // 저장 공간
  function storage() {
    var n = int($('sCount').value), size = int($('sSize').value);
    var out = $('sResult');
    if (isNaN(n) || n < 1 || n > MAX) { out.innerHTML = '<div class="err">개수에 1 ~ 100,000,000 사이 숫자를 넣어 주세요.</div>'; return; }
    var slots = Math.ceil(n / size);
    var full = Math.floor(n / size), rest = n % size;
    var html = '<div class="sub">' + fmt(n) + '개 (한 칸에 ' + size + '개)</div>' +
      '<div class="big">' + fmt(slots) + '칸 필요</div><ul>' +
      '<li>꽉 찬 스택 ' + fmt(full) + '칸' + (rest ? ' + 남은 ' + rest + '개 1칸' : '') + '</li>' +
      '<li>상자(27칸) <b>' + fmt(Math.ceil(slots / 27)) + '개</b> · 큰 상자(54칸) <b>' + fmt(Math.ceil(slots / 54)) + '개</b></li>' +
      '<li>셜커 상자(27칸) <b>' + fmt(Math.ceil(slots / 27)) + '개</b></li>' +
      '<li>내 인벤토리(보관 27칸 + 핫바 9칸 = 36칸)로는 ' + (slots <= 36 ? '한 번에 들어가요' : fmt(Math.ceil(slots / 36)) + '번에 나눠 옮겨야 해요') + '</li></ul>';
    out.innerHTML = html;
  }

  // 화로
  function smelt() {
    var n = int($('fCount').value), f = int($('fFurn').value), ops = parseFloat($('fFuel').value);
    var out = $('fResult');
    if (isNaN(n) || n < 1 || n > MAX || isNaN(f) || f < 1 || f > 1000) {
      out.innerHTML = '<div class="err">아이템은 1 ~ 100,000,000, 화로는 1 ~ 1,000 사이 숫자를 넣어 주세요.</div>'; return;
    }
    var rounds = Math.ceil(n / f);
    var time = rounds * 10;
    var fuel = Math.ceil(n / ops);
    var name = $('fFuel').options[$('fFuel').selectedIndex].text.split(' (')[0];
    var html = '<div class="sub">' + fmt(n) + '개 · 화로 ' + fmt(f) + '개</div>' +
      '<div class="big">' + sec(time) + ' 걸림</div><ul>' +
      '<li>한 개를 굽는 데 10초, 가장 오래 걸리는 화로는 ' + fmt(rounds) + '개를 굽습니다</li>' +
      '<li>연료: <b>' + name + ' ' + fmt(fuel) + '개</b> (1개로 ' + ops + '개 제련)</li>' +
      '<li>연료는 화로 수와 상관없이 총 ' + fmt(n) + '개분이 듭니다</li></ul>';
    if (f > 1 && n % f !== 0) out.innerHTML = html + '<div class="hint">화로마다 같은 양을 나누기 어렵다면, 마지막 몇 개 때문에 한 번 더 기다릴 수 있어요.</div>';
    else out.innerHTML = html;
  }

  document.querySelectorAll('.tabs button').forEach(function (b) {
    b.addEventListener('click', function () {
      var t = b.getAttribute('data-tab');
      document.querySelectorAll('.tabs button').forEach(function (x) { x.setAttribute('aria-selected', x === b ? 'true' : 'false'); });
      document.querySelectorAll('.panel').forEach(function (p) { p.hidden = p.getAttribute('data-panel') !== t; });
    });
  });
  ['sCount', 'sSize'].forEach(function (id) { $(id).addEventListener('input', storage); });
  ['fCount', 'fFurn', 'fFuel'].forEach(function (id) { $(id).addEventListener('input', smelt); });
  storage(); smelt();
})();
