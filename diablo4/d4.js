(function () {
  'use strict';

  // Diablo IV 2.5.0 패치 노트: 품질 상승 2~5, 최대 25 (각 값 균등 확률은 가정)
  var STEP_MIN = 2, STEP_MAX = 5, CAP = 25;

  function $(id) { return document.getElementById(id); }
  function num(v) {
    var n = parseFloat(String(v).replace(/[^0-9.]/g, ''));
    return isFinite(n) ? n : 0;
  }
  function fmt(n, d) { return n.toLocaleString('ko-KR', { maximumFractionDigits: d || 0 }); }
  function pct(x) {
    if (x >= 0.99995 && x < 1) return '99.99% 이상';
    if (x > 0 && x < 0.0001) return '0.01% 미만';
    return fmt(x * 100, 1) + '%';
  }

  // 탭
  var tabs = document.querySelectorAll('[role="tab"]');
  function selectTab(tab) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      $(t.getAttribute('aria-controls')).hidden = !on;
    });
    try { history.replaceState(null, '', '#' + tab.id.replace('tab-', '')); } catch (e) {}
  }
  tabs.forEach(function (t) { t.addEventListener('click', function () { selectTab(t); }); });
  var hash = location.hash.replace('#', '');
  if (hash && $('tab-' + hash)) selectTab($('tab-' + hash));

  // finish[n] = 정확히 n번째 명품화에서 품질 25에 도달할 확률
  function finishDist(start) {
    var states = new Float64Array(CAP + 1);
    states[start] = 1;
    var finish = [0];
    var stepP = 1 / (STEP_MAX - STEP_MIN + 1);
    for (var n = 1; n <= 20; n++) {
      var next = new Float64Array(CAP + 1), done = 0;
      for (var q = 0; q < CAP; q++) {
        if (!states[q]) continue;
        for (var s = STEP_MIN; s <= STEP_MAX; s++) {
          var nq = q + s;
          if (nq >= CAP) done += states[q] * stepP; else next[nq] += states[q] * stepP;
        }
      }
      finish.push(done);
      states = next;
    }
    return finish;
  }

  function calcQuality() {
    var start = Math.floor(num($('qNow').value));
    var plan = Math.floor(num($('qPlan').value));
    var out = $('qResult'), tbody = $('qTable').querySelector('tbody');
    if (start >= CAP) { out.innerHTML = '<div class="big">이미 최대 품질이에요</div><div class="sub">캡스톤 보너스 탭에서 50% 강화 확률을 확인하세요.</div>'; tbody.innerHTML = ''; return; }
    if (start < 0) start = 0;

    var finish = finishDist(start);
    var mean = 0, cum = 0, rows = [], chance = 0, first = 0, last = 0;
    for (var n = 1; n < finish.length; n++) {
      if (finish[n] <= 1e-12) continue;
      if (!first) first = n;
      last = n;
      cum += finish[n];
      mean += n * finish[n];
      if (n <= plan) chance = cum;
      rows.push('<tr' + (n === plan ? ' class="best"' : '') + '><td>' + n + '번</td><td>' + pct(finish[n]) + '</td><td>' + pct(Math.min(1, cum)) + '</td></tr>');
    }
    if (plan >= last) chance = 1;

    out.innerHTML = '<div class="sub">품질 ' + start + '에서 ' + plan + '번 명품화해서 25를 채울 확률</div>' +
      '<div class="big">' + pct(chance) + '</div>' +
      '<div class="sub">평균 ' + fmt(mean, 1) + '번 · 최소 ' + first + '번 · 최대 ' + last + '번</div>';
    tbody.innerHTML = rows.join('');
  }

  function calcCapstone() {
    var m = Math.floor(num($('cAffix').value));
    var g = Math.floor(num($('cGood').value));
    var r = Math.floor(num($('cTries').value));
    var cost = num($('cCost').value);
    var out = $('cResult');
    if (m < 1 || g < 1) { out.innerHTML = '<span class="err">옵션 수와 만족하는 옵션 수를 1 이상으로 넣어 주세요.</span>'; return; }
    if (g > m) { out.innerHTML = '<span class="err">만족하는 옵션 수가 전체 옵션 수보다 많을 수 없어요.</span>'; return; }
    var p = g / m;
    var chance = 1 - Math.pow(1 - p, r + 1);
    var expectRerolls = 1 / p - 1;
    var need = function (q) { return p >= 1 ? 0 : Math.max(0, Math.ceil(Math.log(1 - q) / Math.log(1 - p)) - 1); };
    var costTxt = function (n) { return cost > 0 ? ' (재료 ' + fmt(n * cost) + ')' : ''; };
    out.innerHTML = '<div class="sub">첫 보너스 + 재굴림 ' + r + '번 안에 원하는 옵션에 붙을 확률</div>' +
      '<div class="big">' + pct(chance) + '</div>' +
      '<div class="sub">한 번에 붙을 확률 ' + pct(p) + ' · 평균 재굴림 ' + fmt(expectRerolls, 1) + '번' + costTxt(expectRerolls) + '</div>' +
      '<ul><li>50% 확률로 성공: 재굴림 ' + need(0.5) + '번까지' + costTxt(need(0.5)) + '</li>' +
      '<li>90% 확률로 성공: 재굴림 ' + need(0.9) + '번까지' + costTxt(need(0.9)) + '</li>' +
      '<li>99% 확률로 성공: 재굴림 ' + need(0.99) + '번까지' + costTxt(need(0.99)) + '</li></ul>';
  }

  ['qNow', 'qPlan'].forEach(function (id) { $(id).addEventListener('input', calcQuality); });
  ['cAffix', 'cGood', 'cTries', 'cCost'].forEach(function (id) { $(id).addEventListener('input', calcCapstone); });
  document.querySelectorAll('input[type="text"]').forEach(function (el) {
    el.addEventListener('focus', function () { el.select(); });
  });
  calcQuality(); calcCapstone();
})();
