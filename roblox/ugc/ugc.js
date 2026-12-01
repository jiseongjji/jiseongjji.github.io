(function () {
  'use strict';

  // Roblox Creator Hub – Marketplace fees and commissions (2026-12-01 확인)
  var TIERS = [[1, 30], [1.3, 37], [1.5, 41], [2, 50], [2.5, 57], [3, 62], [3.5, 65], [4, 67], [5, 69], [6, 70]];
  var INGAME_CREATOR = 0.30, INGAME_OWNER = 0.40;
  var DEVEX_RATE = 0.0038;

  function $(id) { return document.getElementById(id); }
  function num(v) {
    var n = parseFloat(String(v).replace(/[^0-9.]/g, ''));
    return isFinite(n) ? n : 0;
  }
  function fmt(n, d) { return n.toLocaleString('ko-KR', { maximumFractionDigits: d || 0 }); }

  // 가격 × 비율을 정수 로벅스로. 공식 예시(150→62, 250→142, 350→228)와 맞도록 0.5는 짝수 쪽으로 반올림
  function earn(price, sharePct) {
    var x = Math.round(price * sharePct * 1e6) / 1e8;
    var f = Math.floor(x), diff = x - f;
    if (Math.abs(diff - 0.5) < 1e-9) return f % 2 === 0 ? f : f + 1;
    return Math.round(x);
  }

  // 하한 대비 배수 → 크리에이터 몫(%), 표 사이는 선형 보간
  function shareFor(multiple) {
    if (multiple <= TIERS[0][0]) return TIERS[0][1];
    for (var i = 1; i < TIERS.length; i++) {
      if (multiple <= TIERS[i][0]) {
        var a = TIERS[i - 1], b = TIERS[i];
        return a[1] + (b[1] - a[1]) * (multiple - a[0]) / (b[0] - a[0]);
      }
    }
    return TIERS[TIERS.length - 1][1];
  }

  function calc() {
    var floor = num($('uFloor').value);
    var price = Math.floor(num($('uPrice').value));
    var sales = Math.floor(num($('uSales').value));
    var ingamePct = Math.min(100, num($('uIngame').value));
    var own = $('uOwnGame').checked;
    var upload = num($('uUpload').value);
    var fx = num($('uFx').value);
    var out = $('uResult');

    if (!(floor > 0)) { out.innerHTML = '<span class="err">가격 하한을 넣어 주세요.</span>'; $('uTable').querySelector('tbody').innerHTML = ''; return; }
    renderTable(floor, price);
    if (price < floor) { out.innerHTML = '<span class="err">판매 가격은 가격 하한(' + fmt(floor) + ' R$)보다 낮게 정할 수 없어요.</span>'; return; }

    var multiple = price / floor;
    var mShare = shareFor(multiple);
    var perMarket = earn(price, mShare);
    var igShare = INGAME_CREATOR + (own ? INGAME_OWNER : 0);
    var perIngame = earn(price, igShare * 100);

    var ingameSales = Math.round(sales * ingamePct / 100);
    var marketSales = sales - ingameSales;
    var gross = perMarket * marketSales + perIngame * ingameSales;
    var net = gross - upload;
    var avgPer = sales > 0 ? gross / sales : perMarket;
    var breakeven = avgPer > 0 ? Math.ceil(upload / avgPer) : Infinity;
    var dollars = Math.max(0, net) * DEVEX_RATE;

    var html = '<div class="sub">' + fmt(sales) + '개 판매 시 업로드비를 빼고 남는 로벅스</div>' +
      '<div class="big">' + fmt(net) + ' R$</div>' +
      '<div class="sub">DevEx 표준 비율로 약 $' + dollars.toFixed(2) + ' ≈ ' + fmt(Math.round(dollars * fx)) + '원</div><ul>' +
      '<li>마켓 판매 1개당 <strong>' + fmt(perMarket) + ' R$</strong> (하한의 ' + fmt(multiple, 2) + '배 → ' + fmt(mShare, 1) + '%)</li>';
    if (ingameSales > 0) {
      html += '<li>게임 안 판매 1개당 <strong>' + fmt(perIngame) + ' R$</strong> (' + Math.round(igShare * 100) + '%' + (own ? ', 내 게임 몫 포함' : '') + ')</li>';
    }
    html += '<li>업로드비 ' + fmt(upload) + ' R$ 회수까지 ' + (isFinite(breakeven) ? fmt(breakeven) + '개' : '–') + '</li>';
    if (multiple < 6) {
      var next = TIERS.filter(function (t) { return t[0] > multiple; })[0];
      var nextPrice = Math.ceil(floor * next[0]);
      html += '<li>가격을 ' + fmt(nextPrice) + ' R$(' + next[0] + '배)로 올리면 1개당 ' + fmt(earn(nextPrice, shareFor(nextPrice / floor))) + ' R$</li>';
    }
    out.innerHTML = html + '</ul>';
  }

  function renderTable(floor, price) {
    var rows = TIERS.map(function (t) {
      var p = Math.ceil(floor * t[0]);
      var mine = price > 0 && Math.abs(price / floor - t[0]) < 0.005;
      return '<tr' + (mine ? ' class="best"' : '') + '><td>' + t[0] + '배' + (t[0] === 6 ? ' 이상' : '') + '</td><td>' + fmt(p) + ' R$</td><td>' + t[1] + '%</td><td>' + fmt(earn(p, t[1])) + ' R$</td></tr>';
    });
    $('uTable').querySelector('tbody').innerHTML = rows.join('');
  }

  ['uFloor', 'uPrice', 'uSales', 'uIngame', 'uFx'].forEach(function (id) {
    var el = $(id);
    el.addEventListener('input', calc);
    el.addEventListener('focus', function () { el.select(); });
    el.addEventListener('blur', function () {
      if (el.value.trim() === '') return;
      el.value = fmt(num(el.value), el.inputMode === 'decimal' ? 2 : 0);
    });
  });
  $('uOwnGame').addEventListener('change', calc);
  $('uUpload').addEventListener('change', calc);
  calc();
})();
