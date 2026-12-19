(function () {
  'use strict';
  function $(id) { return document.getElementById(id); }
  function num(v) {
    var n = parseFloat(String(v).replace(/[^0-9.]/g, ''));
    return isFinite(n) ? n : 0;
  }
  function fmt(n, d) {
    return n.toLocaleString('ko-KR', { maximumFractionDigits: d === undefined ? 2 : d });
  }
  var GIB = 1073741824;

  function calc() {
    var cap = num($('cap').value), cu = parseFloat($('capUnit').value);
    var rsv = num($('rsv').value);
    var game = num($('game').value), gu = parseFloat($('gameUnit').value);
    var out = $('result');
    if (cap <= 0) {
      out.innerHTML = '<p class="err">제품에 적힌 용량을 0보다 크게 입력해 주세요.</p>';
      $('capTable').innerHTML = '';
      return;
    }
    var bytes = cap * cu;
    var gib = bytes / GIB;
    var tib = gib / 1024;
    var pct = (1 - gib / (bytes / 1e9)) * 100; // 표기 GB 숫자 대비 줄어든 비율
    var usable = Math.max(0, gib - rsv);

    var h = '<div class="big">약 ' + fmt(gib) + ' GiB</div>' +
      '<div class="sub">제품 표기 ' + fmt(cap, 0) + (cu === 1e12 ? 'TB' : 'GB') + ' = ' + fmt(bytes, 0) + ' 바이트</div><ul>' +
      (gib >= 1024 ? '<li>TiB로는 약 <b>' + fmt(tib, 3) + ' TiB</b></li>' : '') +
      '<li>GiB 단위로 읽는 프로그램에는 표기보다 <b>' + fmt(pct, 1) + '% 적은 숫자</b>로 보입니다</li>' +
      (rsv > 0 ? '<li>직접 넣은 시스템·예약 공간 ' + fmt(rsv) + ' GiB를 빼면 쓸 수 있는 공간은 약 <b>' + fmt(usable) + ' GiB</b></li>' : '') +
      '</ul>';
    if (game > 0) {
      var gGib = game * gu / GIB;
      var n = Math.floor(usable / gGib + 1e-9);
      h += '<p>게임 한 개가 ' + fmt(game, 1) + (gu === GIB ? 'GiB' : 'GB') + '(약 ' + fmt(gGib) + ' GiB)이면 쓸 수 있는 공간 ' + fmt(usable) + ' GiB에 <b>최대 ' + n + '개</b> 들어갑니다. 업데이트·임시 파일 여유는 포함하지 않았어요.</p>';
    }
    out.innerHTML = h;

    var list = [128, 256, 512, 1000, 2000, 4000];
    var t = '<thead><tr><th>제품 표기</th><th>실제 바이트 수</th><th>GiB로 읽으면</th></tr></thead><tbody>';
    list.forEach(function (g) {
      var b = g * 1e9;
      var cur = (cu === 1e9 && g === cap) || (cu === 1e12 && g === cap * 1000);
      t += '<tr' + (cur ? ' style="font-weight:700"' : '') + '><td>' + (g >= 1000 ? fmt(g / 1000, 0) + 'TB' : g + 'GB') +
        '</td><td>' + fmt(b, 0) + '</td><td>' + fmt(b / GIB) + ' GiB</td></tr>';
    });
    $('capTable').innerHTML = t + '</tbody>';
  }

  ['cap', 'capUnit', 'rsv', 'game', 'gameUnit'].forEach(function (id) {
    $(id).addEventListener('input', calc);
    $(id).addEventListener('change', calc);
  });
  calc();
})();
