(function () {
  'use strict';

  // 로블록스 한국어 공식 구매 페이지(2026-12-15 확인)
  // price: 원, web: 웹 결제 시(보너스 포함), app: 기본 수량
  var PACKAGES = [
    { price: 4400,   app: 240,   web: 270 },
    { price: 7500,   app: 400,   web: 500 },
    { price: 10500,  app: 560,   web: 700 },
    { price: 15000,  app: 800,   web: 1000 },
    { price: 18000,  app: 960,   web: 1200 },
    { price: 22000,  app: 1200,  web: 1500 },
    { price: 30000,  app: 1700,  web: 2000 },
    { price: 37000,  app: 2200,  web: 2550 },
    { price: 49000,  app: 3150,  web: 3625 },
    { price: 79000,  app: 4500,  web: 5250 },
    { price: 149000, app: 10000, web: 11000 },
    { price: 299000, app: 22500, web: 24000 }
  ];
  var RATE_OLD = 0.0035, RATE_STD = 0.0038, RATE_18 = 0.0054;
  var CREATOR_SHARE = 0.7;
  var DEVEX_MIN = 30000;

  var MAX_BUDGET = 10000000;   // 1,000만 원
  var MAX_TARGET = 1000000;    // 100만 R$

  function $(id) { return document.getElementById(id); }
  function num(v) {
    var n = parseFloat(String(v).replace(/[^0-9.]/g, ''));
    return isFinite(n) ? n : 0;
  }
  function fmt(n, d) {
    return n.toLocaleString('ko-KR', { maximumFractionDigits: d || 0, minimumFractionDigits: 0 });
  }
  function won(n) { return fmt(Math.round(n)) + '원'; }
  function usd(n) { return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
  function radio(name) { return document.querySelector('input[name="' + name + '"]:checked').value; }

  // ---------- 탭 ----------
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

  // ---------- 입력 포맷 ----------
  document.querySelectorAll('input[type="text"]').forEach(function (el) {
    el.addEventListener('blur', function () {
      if (el.value.trim() === '') return;
      var d = el.inputMode === 'decimal' ? 2 : 0;
      el.value = fmt(num(el.value), d);
    });
    el.addEventListener('focus', function () { el.select(); });
  });
  // 환율 입력 동기화
  var fxInputs = document.querySelectorAll('[data-fx]');
  fxInputs.forEach(function (el) {
    el.addEventListener('input', function () {
      fxInputs.forEach(function (o) { if (o !== el) o.value = el.value; });
      calcDevex(); calcPass();
    });
  });

  // ---------- 1. 로벅스 ↔ 원화 ----------
  function pkgList() {
    var where = radio('buyWhere');
    return PACKAGES.map(function (p) { return { price: p.price, robux: p[where] }; });
  }

  function renderTable() {
    var list = pkgList();
    var best = list.reduce(function (a, b) { return a.price / a.robux <= b.price / b.robux ? a : b; });
    var rows = list.map(function (p) {
      var unit = p.price / p.robux;
      return '<tr' + (p === best ? ' class="best"' : '') + '><td>' + won(p.price) + '</td><td>' + fmt(p.robux) +
        ' R$</td><td>' + fmt(unit, 2) + '원</td><td>' + won(unit * 1000) + '</td></tr>';
    });
    $('pkgTable').querySelector('tbody').innerHTML = rows.join('');
  }

  function comboText(counts, list) {
    var items = [];
    for (var i = list.length - 1; i >= 0; i--) {
      if (counts[i]) items.push('<li>' + won(list[i].price) + ' 패키지 (' + fmt(list[i].robux) + ' R$) × ' + counts[i] + '</li>');
    }
    return '<ul>' + items.join('') + '</ul>';
  }

  // 예산 안에서 로벅스 최대화 (100원 단위 무한 배낭)
  function bestForBudget(budget, list) {
    var B = Math.floor(budget / 100);
    var robux = new Int32Array(B + 1).fill(-1);
    var pick = new Int8Array(B + 1).fill(-1);
    robux[0] = 0;
    var cost = list.map(function (p) { return p.price / 100; });
    for (var c = 1; c <= B; c++) {
      for (var i = 0; i < list.length; i++) {
        var prev = c - cost[i];
        if (prev >= 0 && robux[prev] >= 0 && robux[prev] + list[i].robux > robux[c]) {
          robux[c] = robux[prev] + list[i].robux; pick[c] = i;
        }
      }
    }
    var bestC = 0;
    for (var k = 1; k <= B; k++) if (robux[k] > robux[bestC]) bestC = k;
    var counts = list.map(function () { return 0; });
    for (var x = bestC; x > 0; x -= cost[pick[x]]) counts[pick[x]]++;
    return { robux: robux[bestC], spent: bestC * 100, counts: counts };
  }

  // 목표 로벅스 이상을 최소 비용으로 (5R$ 단위)
  function cheapestForTarget(target, list) {
    var T = Math.ceil(target / 5);
    var cost = new Float64Array(T + 1).fill(Infinity);
    var pick = new Int8Array(T + 1).fill(-1);
    cost[0] = 0;
    var units = list.map(function (p) { return p.robux / 5; });
    for (var r = 1; r <= T; r++) {
      for (var i = 0; i < list.length; i++) {
        var c = list[i].price + cost[Math.max(0, r - units[i])];
        if (c < cost[r]) { cost[r] = c; pick[r] = i; }
      }
    }
    var counts = list.map(function () { return 0; });
    var total = 0;
    for (var x = T; x > 0; x = Math.max(0, x - units[pick[x]])) { counts[pick[x]]++; total += list[pick[x]].robux; }
    return { price: cost[T], robux: total, counts: counts };
  }

  function calcBuy() {
    renderTable();
    var mode = radio('buyMode');
    $('buyAmountLabel').textContent = mode === 'budget' ? '예산 (원)' : '필요한 로벅스 (R$)';
    var v = num($('buyAmount').value);
    var list = pkgList();
    var out = $('buyResult');

    if (mode === 'budget') {
      if (v > MAX_BUDGET) { out.innerHTML = '<span class="err">예산은 1,000만 원까지 계산할 수 있어요.</span>'; return; }
      if (v < list[0].price) { out.innerHTML = '<span class="err">가장 작은 패키지가 ' + won(list[0].price) + '이에요. 그 이상을 입력해 주세요.</span>'; return; }
      var r = bestForBudget(v, list);
      out.innerHTML = '<div class="sub">' + won(v) + '으로 살 수 있는 최대</div>' +
        '<div class="big">' + fmt(r.robux) + ' R$</div>' +
        '<div class="sub">실제 결제 ' + won(r.spent) + ' · 남는 돈 ' + won(v - r.spent) +
        ' · 1R$당 ' + fmt(r.spent / r.robux, 2) + '원</div>' + comboText(r.counts, list);
    } else {
      if (v > MAX_TARGET) { out.innerHTML = '<span class="err">100만 R$까지 계산할 수 있어요.</span>'; return; }
      if (v <= 0) { out.innerHTML = '<span class="err">필요한 로벅스를 입력해 주세요.</span>'; return; }
      var t = cheapestForTarget(v, list);
      out.innerHTML = '<div class="sub">' + fmt(v) + ' R$ 이상을 가장 싸게 사면</div>' +
        '<div class="big">' + won(t.price) + '</div>' +
        '<div class="sub">받는 로벅스 ' + fmt(t.robux) + ' R$ (' + fmt(t.robux - v) + ' R$ 남음)</div>' + comboText(t.counts, list);
    }
  }
  document.querySelectorAll('input[name="buyMode"]').forEach(function (el) {
    el.addEventListener('change', function () {
      $('buyAmount').value = radio('buyMode') === 'budget' ? '50,000' : '1,200';
      calcBuy();
    });
  });
  document.querySelectorAll('input[name="buyWhere"]').forEach(function (el) { el.addEventListener('change', calcBuy); });
  $('buyAmount').addEventListener('input', calcBuy);

  // ---------- 2. DevEx ----------
  function fx() { return num($('fxDevex').value); }

  function calcDevex() {
    var std = num($('dxStd').value), old = num($('dxOld').value), r18 = num($('dx18').value);
    var total = std + old + r18;
    var dollars = std * RATE_STD + old * RATE_OLD + r18 * RATE_18;
    var out = $('devexResult');
    var html = '<div class="sub">총 ' + fmt(total) + ' R$ 환전 시</div>' +
      '<div class="big">' + won(dollars * fx()) + '</div>' +
      '<div class="sub">' + usd(dollars) + ' × 환율 ' + fmt(fx(), 2) + '원 · 세금·송금 수수료 제외</div>';
    var parts = [];
    if (old) parts.push('<li>이전 비율 ' + fmt(old) + ' R$ → ' + usd(old * RATE_OLD) + '</li>');
    if (std) parts.push('<li>표준 비율 ' + fmt(std) + ' R$ → ' + usd(std * RATE_STD) + '</li>');
    if (r18) parts.push('<li>미국 18+ 비율 ' + fmt(r18) + ' R$ → ' + usd(r18 * RATE_18) + '</li>');
    if (parts.length > 1) html += '<ul>' + parts.join('') + '</ul>';
    if (total < DEVEX_MIN) html += '<div class="sub" style="margin-top:8px"><span class="err">DevEx는 최소 30,000 R$부터 신청할 수 있어요. ' + fmt(DEVEX_MIN - total) + ' R$ 더 필요해요.</span></div>';
    out.innerHTML = html;

    var goal = num($('dxGoal').value);
    var need = fx() > 0 ? Math.ceil(goal / fx() / RATE_STD) : 0;
    $('devexGoalResult').innerHTML = '<div class="sub">표준 비율($0.0038) 기준</div>' +
      '<div class="big">' + fmt(Math.max(need, goal > 0 ? DEVEX_MIN : 0)) + ' R$</div>' +
      '<div class="sub">' + (need < DEVEX_MIN && goal > 0 ? '계산상 ' + fmt(need) + ' R$지만 최소 신청 기준이 30,000 R$예요.' :
        '99R$ 게임패스 기준 약 ' + fmt(Math.ceil(need / Math.floor(99 * CREATOR_SHARE))) + '개 판매') + '</div>';
  }
  ['dxStd', 'dxOld', 'dx18', 'dxGoal'].forEach(function (id) { $(id).addEventListener('input', calcDevex); });

  // ---------- 3. 게임패스 ----------
  // 정수 연산으로 70%를 계산해 부동소수점 오차(700 × 0.7 = 489.99…)를 피한다
  function passEarn(p) { return Math.floor(p * Math.round(CREATOR_SHARE * 100) / 100); }

  function calcPass() {
    var price = Math.floor(num($('passPrice').value));
    var count = Math.floor(num($('passCount').value));
    var rate = parseFloat(radio('passRate'));
    var each = passEarn(price);
    var fee = price - each;
    var total = each * count;
    var dollars = total * rate;
    var out = $('passResult');
    if (price <= 0) { out.innerHTML = '<span class="err">패스 가격을 입력해 주세요.</span>'; }
    else {
      out.innerHTML = '<div class="sub">' + fmt(count) + '개 판매 시 실수령</div>' +
        '<div class="big">' + fmt(total) + ' R$</div>' +
        '<div class="sub">현금 가치 ' + usd(dollars) + ' ≈ ' + won(dollars * fx()) + '</div>' +
        '<ul><li>한 개당: 판매가 ' + fmt(price) + ' R$ − 수수료 ' + fmt(fee) + ' R$ = <strong>' + fmt(each) + ' R$</strong></li>' +
        '<li>로블록스 수수료 합계: ' + fmt(fee * count) + ' R$</li>' +
        (each > 0 ? '<li>DevEx 최소 30,000 R$까지: 약 ' + fmt(Math.ceil(DEVEX_MIN / each)) + '개 판매</li>' : '') + '</ul>';
    }
    var want = num($('passWant').value);
    var needPrice = Math.max(1, Math.floor(want * 100 / Math.round(CREATOR_SHARE * 100)) - 1);
    while (passEarn(needPrice) < want) needPrice++;
    $('passWantResult').innerHTML = want > 0
      ? '<div class="sub">한 개당 ' + fmt(want) + ' R$를 받으려면</div><div class="big">' + fmt(needPrice) + ' R$ 이상</div>' +
        '<div class="sub">이 가격이면 실수령 ' + fmt(passEarn(needPrice)) + ' R$</div>'
      : '<span class="err">받고 싶은 로벅스를 입력해 주세요.</span>';
  }
  ['passPrice', 'passCount', 'passWant'].forEach(function (id) { $(id).addEventListener('input', calcPass); });
  document.querySelectorAll('input[name="passRate"]').forEach(function (el) { el.addEventListener('change', calcPass); });

  calcBuy(); calcDevex(); calcPass();
})();
