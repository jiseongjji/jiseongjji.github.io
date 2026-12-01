(function () {
  'use strict';

  var MAX_K = 10, MAX_PITY = 1000, MAX_N = 100000000;

  function $(id) { return document.getElementById(id); }
  function num(v) {
    var n = parseFloat(String(v).replace(/[^0-9.]/g, ''));
    return isFinite(n) ? n : 0;
  }
  function fmt(n, d) { return n.toLocaleString('ko-KR', { maximumFractionDigits: d || 0 }); }
  function pct(x) {
    if (x >= 0.99995 && x < 1) return '99.99% 이상';
    if (x > 0 && x < 0.0001) return '0.01% 미만';
    return fmt(x * 100, x * 100 < 10 ? 2 : 1) + '%';
  }

  // 천장 없음: n번 중 k개 이상 나올 확률 (이항분포 꼬리)
  function binomAtLeast(n, k, p) {
    if (k <= 0) return 1;
    if (n < k) return 0;
    var q = 1 - p;
    if (k === 1) return 1 - Math.pow(q, n);
    var logTerm = n * Math.log(q), below = 0;
    for (var i = 0; i < k; i++) {
      below += Math.exp(logTerm);
      logTerm += Math.log((n - i) / (i + 1)) + Math.log(p / q);
    }
    return Math.max(0, Math.min(1, 1 - below));
  }

  function pullsForNoPity(q, k, p) {
    if (k === 1) return Math.ceil(Math.log(1 - q) / Math.log(1 - p));
    var lo = k, hi = k;
    while (binomAtLeast(hi, k, p) < q) { hi *= 2; if (hi > MAX_N) return Infinity; }
    while (lo < hi) {
      var mid = Math.floor((lo + hi) / 2);
      if (binomAtLeast(mid, k, p) >= q) hi = mid; else lo = mid + 1;
    }
    return lo;
  }

  // 천장 있음: k개 얻는 데 걸리는 횟수의 누적분포 (정확 계산)
  function pityCdf(p, pity, k) {
    var f = new Float64Array(pity + 1);
    var miss = 1;
    for (var i = 1; i < pity; i++) { f[i] = miss * p; miss *= (1 - p); }
    f[pity] = miss;
    var g = f;
    for (var c = 2; c <= k; c++) {
      var len = c * pity, h = new Float64Array(len + 1);
      for (var a = c - 1; a < g.length; a++) {
        var ga = g[a];
        if (ga < 1e-300) continue;
        for (var b = 1; b <= pity; b++) h[a + b] += ga * f[b];
      }
      g = h;
    }
    var cdf = new Float64Array(g.length), s = 0;
    for (var j = 0; j < g.length; j++) { s += g[j]; cdf[j] = Math.min(1, s); }
    return cdf;
  }

  function calc() {
    var pPct = num($('gP').value);
    var p = pPct / 100;
    var pity = Math.floor(num($('gPity').value));
    var n = Math.floor(num($('gN').value));
    var k = Math.max(1, Math.floor(num($('gK').value)));
    var cost = num($('gCost').value);
    var out = $('gResult');
    var tbody = $('gTable').querySelector('tbody');

    if (!(p > 0 && p <= 1)) { out.innerHTML = '<span class="err">확률은 0보다 크고 100 이하로 넣어 주세요.</span>'; tbody.innerHTML = ''; return; }
    if (k > MAX_K) { out.innerHTML = '<span class="err">모을 개수는 ' + MAX_K + '개까지 계산할 수 있어요.</span>'; tbody.innerHTML = ''; return; }
    if (pity > MAX_PITY) { out.innerHTML = '<span class="err">천장은 ' + fmt(MAX_PITY) + '회까지 계산할 수 있어요.</span>'; tbody.innerHTML = ''; return; }
    if (n > MAX_N) { out.innerHTML = '<span class="err">뽑을 횟수가 너무 커요.</span>'; tbody.innerHTML = ''; return; }

    var chance, expected, pullsFor;
    if (pity > 0) {
      var cdf = pityCdf(p, pity, k);
      chance = n >= cdf.length - 1 ? 1 : (n > 0 ? cdf[n] : 0);
      var e1 = 0, m = 1;
      for (var i = 0; i < pity; i++) { e1 += m; m *= (1 - p); }
      expected = e1 * k;
      pullsFor = function (q) {
        for (var j = 0; j < cdf.length; j++) if (cdf[j] >= q - 1e-12) return j;
        return cdf.length - 1;
      };
    } else {
      chance = n > 0 ? binomAtLeast(n, k, p) : 0;
      expected = k / p;
      pullsFor = function (q) { return pullsForNoPity(q, k, p); };
    }

    var what = k === 1 ? '한 개 이상' : k + '개 이상';
    var costText = function (pulls) {
      return cost > 0 && isFinite(pulls) ? fmt(pulls * cost) : '–';
    };
    var html = '<div class="sub">' + fmt(n) + '번 뽑아서 ' + what + ' 얻을 확률</div>' +
      '<div class="big">' + pct(chance) + '</div>' +
      '<div class="sub">못 얻을 확률 ' + pct(1 - chance) + ' · 평균 ' + fmt(expected, 1) + '번 필요' +
      (cost > 0 ? ' (약 ' + costText(Math.round(expected)) + ')' : '') + '</div>';
    if (pity > 0) {
      html += '<ul><li>천장 ' + fmt(pity) + '회 기준 최악의 경우 ' + fmt(pity * k) + '번' +
        (cost > 0 ? ' · ' + costText(pity * k) : '') + '</li>' +
        '<li>천장까지 가기 전에 나올 확률(1개 기준): ' + pct(1 - Math.pow(1 - p, pity - 1)) + '</li></ul>';
    }
    if (cost > 0 && n > 0) html += '<div class="sub" style="margin-top:6px">이번 계획 비용: ' + costText(n) + '</div>';
    out.innerHTML = html;

    var rows = [0.5, 0.75, 0.9, 0.95, 0.99].map(function (q) {
      var pulls = pullsFor(q);
      return '<tr><td>' + Math.round(q * 100) + '%</td><td>' + (isFinite(pulls) ? fmt(pulls) + '번' : '너무 많음') + '</td><td>' + costText(pulls) + '</td></tr>';
    });
    tbody.innerHTML = rows.join('');
  }

  var timer;
  ['gP', 'gPity', 'gN', 'gK', 'gCost'].forEach(function (id) {
    var el = $(id);
    el.addEventListener('input', function () { clearTimeout(timer); timer = setTimeout(calc, 120); });
    el.addEventListener('focus', function () { el.select(); });
    el.addEventListener('blur', function () {
      if (el.value.trim() === '') return;
      el.value = fmt(num(el.value), el.inputMode === 'decimal' ? 4 : 0);
    });
  });
  calc();
})();
