(function () {
  'use strict';

  function $(id) { return document.getElementById(id); }
  function int(v) {
    var s = String(v).replace(/[^0-9.\-]/g, '');
    var n = parseFloat(s);
    return isFinite(n) ? n : NaN;
  }
  function fmt(n) { return n.toLocaleString('ko-KR', { maximumFractionDigits: 0 }); }

  function conv() {
    var dir = document.querySelector('input[name="dir"]:checked').value;
    var x = int($('mX').value), y = int($('mY').value), z = int($('mZ').value);
    if (isNaN(x) || isNaN(z)) { $('mResult').innerHTML = '<div class="err">X와 Z에 숫자를 넣어 주세요.</div>'; return; }
    var yTxt = isNaN(y) ? '' : ', Y ' + fmt(Math.floor(y));
    var html;
    if (dir === 'o2n') {
      var nx = Math.floor(x / 8), nz = Math.floor(z / 8);
      html = '<div class="sub">네더에 포털을 지을 좌표</div>' +
        '<div class="big">X ' + fmt(nx) + yTxt + ', Z ' + fmt(nz) + '</div><ul>' +
        '<li>계산: ' + fmt(x) + ' ÷ 8 = ' + (x / 8).toLocaleString('ko-KR', { maximumFractionDigits: 3 }) + ' → 내림 ' + fmt(nx) +
          ' / ' + fmt(z) + ' ÷ 8 = ' + (z / 8).toLocaleString('ko-KR', { maximumFractionDigits: 3 }) + ' → 내림 ' + fmt(nz) + '</li>';
      if (!isNaN(y) && y >= 128) html += '<li>네더는 Y 128부터 기반암 천장이에요. 네더 포털은 그보다 낮게 지으세요.</li>';
      html += '<li>자바 기준, 이 좌표에서 반경 16블록 안에 다른 네더 포털이 있으면 그쪽으로 연결될 수 있어요.</li></ul>';
    } else {
      var ox = x * 8, oz = z * 8;
      html = '<div class="sub">오버월드로 나오는 좌표</div>' +
        '<div class="big">X ' + fmt(ox) + yTxt + ', Z ' + fmt(oz) + '</div><ul>' +
        '<li>네더 한 칸은 오버월드 X ' + fmt(ox) + ' ~ ' + fmt(ox + 7) + ', Z ' + fmt(oz) + ' ~ ' + fmt(oz + 7) + ' 범위와 같아요.</li>' +
        '<li>이 좌표에서 반경 128블록 안에 이미 포털이 있으면 그중 가장 가까운 포털로 나옵니다.</li></ul>';
    }
    $('mResult').innerHTML = html;
  }

  function dist() {
    var ax = int($('dAx').value), az = int($('dAz').value), bx = int($('dBx').value), bz = int($('dBz').value);
    if ([ax, az, bx, bz].some(isNaN)) { $('dResult').innerHTML = '<div class="err">좌표 네 칸에 모두 숫자를 넣어 주세요.</div>'; return; }
    var d = Math.sqrt((bx - ax) * (bx - ax) + (bz - az) * (bz - az));
    var nd = Math.sqrt(Math.pow(Math.floor(bx / 8) - Math.floor(ax / 8), 2) + Math.pow(Math.floor(bz / 8) - Math.floor(az / 8), 2));
    // 달리기 약 5.6블록/초 (참고용)
    var sec = function (b) { var s = Math.round(b / 5.6); return s >= 60 ? Math.floor(s / 60) + '분 ' + (s % 60) + '초' : s + '초'; };
    $('dResult').innerHTML =
      '<div class="sub">네더 통로로 가면</div><div class="big">' + fmt(nd) + '블록</div>' +
      '<ul><li>오버월드 직선거리: ' + fmt(d) + '블록 (달리기로 약 ' + sec(d) + ')</li>' +
      '<li>네더 직선거리: ' + fmt(nd) + '블록 (달리기로 약 ' + sec(nd) + ')</li>' +
      '<li>네더 포털 위치: 출발 X ' + fmt(Math.floor(ax / 8)) + ', Z ' + fmt(Math.floor(az / 8)) + ' → 도착 X ' + fmt(Math.floor(bx / 8)) + ', Z ' + fmt(Math.floor(bz / 8)) + '</li></ul>' +
      '<div class="sub" style="margin-top:6px">달리기 시간은 평지에서 초당 약 5.6블록으로 잡은 대략값입니다.</div>';
  }

  document.querySelectorAll('.tabs button').forEach(function (b) {
    b.addEventListener('click', function () {
      var t = b.getAttribute('data-tab');
      document.querySelectorAll('.tabs button').forEach(function (x) { x.setAttribute('aria-selected', x === b ? 'true' : 'false'); });
      document.querySelectorAll('.panel').forEach(function (p) { p.hidden = p.getAttribute('data-panel') !== t; });
    });
  });
  ['mX', 'mY', 'mZ'].forEach(function (id) { $(id).addEventListener('input', conv); });
  // 방향을 바꾸면 방금 계산한 좌표를 입력칸으로 옮겨 이어서 볼 수 있게 한다
  document.querySelectorAll('input[name="dir"]').forEach(function (r) {
    r.addEventListener('change', function () {
      var x = int($('mX').value), z = int($('mZ').value);
      if (!isNaN(x) && !isNaN(z)) {
        if (r.value === 'n2o') { $('mX').value = Math.floor(x / 8); $('mZ').value = Math.floor(z / 8); }
        else { $('mX').value = x * 8; $('mZ').value = z * 8; }
      }
      conv();
    });
  });
  ['dAx', 'dAz', 'dBx', 'dBz'].forEach(function (id) { $(id).addEventListener('input', dist); });
  conv(); dist();
})();
