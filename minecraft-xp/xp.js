(function () {
  'use strict';

  var MAX_LV = 10000;
  function $(id) { return document.getElementById(id); }
  function int(v) { var n = parseInt(String(v).replace(/[^0-9]/g, ''), 10); return isFinite(n) ? n : NaN; }
  function fmt(n) { return Math.round(n).toLocaleString('ko-KR'); }

  // 레벨 0에서 레벨 L까지 누적 경험치
  function total(L) {
    if (L <= 16) return L * L + 6 * L;
    if (L <= 31) return 2.5 * L * L - 40.5 * L + 360;
    return 4.5 * L * L - 162.5 * L + 2220;
  }
  // 레벨 L에서 L+1까지
  function step(L) {
    if (L <= 15) return 2 * L + 7;
    if (L <= 30) return 5 * L - 38;
    return 9 * L - 158;
  }
  // 누적 포인트로 레벨(소수) 구하기
  function levelOf(p) {
    var L = 0;
    while (L < MAX_LV && total(L + 1) <= p) L++;
    return L + (p - total(L)) / step(L);
  }

  function goal() {
    var now = int($('xNow').value), goalLv = int($('xGoal').value);
    var bar = Math.min(99.9, Math.max(0, parseFloat(String($('xBar').value).replace(/[^0-9.]/g, '')) || 0));
    if (isNaN(now) || isNaN(goalLv) || now > MAX_LV || goalLv > MAX_LV) {
      $('xResult').innerHTML = '<div class="err">레벨에 0 ~ 10,000 사이 숫자를 넣어 주세요.</div>'; return;
    }
    var have = total(now) + step(now) * bar / 100;
    var need = total(goalLv) - have;
    var html;
    if (need > 0) {
      html = '<div class="sub">레벨 ' + now + (bar ? ' (' + bar + '%)' : '') + ' → ' + goalLv + '</div>' +
        '<div class="big">경험치 ' + fmt(need) + ' 필요</div><ul>' +
        '<li>지금 누적: ' + fmt(have) + ' / 목표 누적: ' + fmt(total(goalLv)) + '</li>' +
        '<li>다음 레벨까지: ' + fmt(total(now + 1) - have) + ' (레벨 ' + now + '의 한 칸은 ' + step(now) + ')</li></ul>';
    } else {
      html = '<div class="sub">목표가 현재 이하예요</div>' +
        '<div class="big">' + fmt(-need) + ' 포인트 여유</div>' +
        '<div class="sub">레벨 ' + now + '에서 ' + goalLv + '까지 레벨을 쓰면 이만큼의 경험치가 사라집니다.</div>';
    }
    $('xResult').innerHTML = html;
  }

  function spend() {
    var now = int($('sNow').value), use = int($('sUse').value);
    if (isNaN(now) || isNaN(use) || now > MAX_LV) { $('sResult').innerHTML = '<div class="err">숫자를 넣어 주세요.</div>'; return; }
    var html = '';
    if (use > now) html += '<div class="err">레벨 ' + now + '에서는 ' + use + '레벨을 쓸 수 없어요.</div>';
    else {
      var lost = total(now) - total(now - use);
      html += '<div class="sub">레벨 ' + now + ' → ' + (now - use) + '</div><div class="big">' + fmt(lost) + ' 포인트 사라짐</div>';
      if (now > 30 && use <= 30) {
        var at30 = total(30) - total(30 - use);
        html += '<div class="sub">레벨 30에서 같은 ' + use + '레벨을 쓰면 ' + fmt(at30) + ' 포인트만 사라져요 (' + fmt(lost - at30) + ' 차이).</div>';
      }
    }
    var drop = Math.min(7 * now, 100);
    html += '<ul><li>지금 죽으면 떨어뜨리는 경험치: <b>' + fmt(drop) + '</b> (7 × 레벨, 최대 100)</li>' +
      '<li>그걸 다 주우면 레벨 0에서 레벨 ' + levelOf(drop).toFixed(1) + '까지 회복</li>' +
      '<li>사라지는 경험치: ' + fmt(Math.max(0, total(now) - drop)) + '</li></ul>';
    $('sResult').innerHTML = html;
  }

  function table() {
    var rows = '';
    for (var L = 0; L <= 50; L++) {
      var hl = (L === 15 || L === 30) ? ' style="font-weight:700"' : '';
      rows += '<tr' + hl + '><td>' + L + '</td><td>' + step(L) + '</td><td>' + fmt(total(L)) + '</td></tr>';
    }
    $('xTable').querySelector('tbody').innerHTML = rows;
  }

  document.querySelectorAll('.tabs button').forEach(function (b) {
    b.addEventListener('click', function () {
      var t = b.getAttribute('data-tab');
      document.querySelectorAll('.tabs button').forEach(function (x) { x.setAttribute('aria-selected', x === b ? 'true' : 'false'); });
      document.querySelectorAll('.panel').forEach(function (p) { p.hidden = p.getAttribute('data-panel') !== t; });
    });
  });
  ['xNow', 'xBar', 'xGoal'].forEach(function (id) { $(id).addEventListener('input', goal); });
  ['sNow', 'sUse'].forEach(function (id) { $(id).addEventListener('input', spend); });
  goal(); spend(); table();
})();
