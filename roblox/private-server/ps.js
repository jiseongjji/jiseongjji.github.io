(function () {
  'use strict';

  // Roblox Creator Hub – Roblox Plus (2026-12-15 확인)
  var PLUS_CAP = 100;        // Plus 구독자 1명당 월 최대 보상(로벅스)
  // Roblox Creator Hub – Developer Exchange (2026-12-07 확인)
  var DEVEX_RATE = 0.0038;   // Earned Robux 1개당 달러
  var DEVEX_MIN = 30000;     // 최소 환전 기준

  function $(id) { return document.getElementById(id); }
  function num(v) {
    var n = parseFloat(String(v).replace(/[^0-9.]/g, ''));
    return isFinite(n) ? n : 0;
  }
  function fmt(n, d) {
    return n.toLocaleString('ko-KR', { maximumFractionDigits: d === undefined ? 1 : d });
  }
  function plusEarn(price, rate) { return Math.min(price * rate, PLUS_CAP); }

  function calc() {
    var price = num($('price').value);
    var rate = num($('rate').value);
    var subs = Math.floor(num($('subs').value));
    var plus = Math.floor(num($('plus').value));
    var out = $('result');

    if (rate > 100) {
      out.innerHTML = '<p class="err">내 몫 비율은 100%를 넘을 수 없어요.</p>';
      return;
    }
    if (price <= 0) {
      out.innerHTML = '<p class="err">구독료를 1로벅스 이상으로 입력해 주세요.</p>';
      return;
    }
    var r = rate / 100;
    var per = price * r;
    var perPlus = plusEarn(price, r);
    var regTotal = per * subs;
    var plusTotal = perPlus * plus;
    var total = regTotal + plusTotal;
    var usd = total * DEVEX_RATE;

    var html = '<div class="big">월 ' + fmt(total) + ' 로벅스</div>' +
      '<div class="sub">1년이면 약 ' + fmt(total * 12, 0) + ' 로벅스</div><ul>' +
      '<li>일반 구독자 ' + fmt(subs, 0) + '명: ' + fmt(per) + ' × ' + fmt(subs, 0) + ' = <b>' + fmt(regTotal) + '</b> 로벅스</li>' +
      '<li>Plus 구독자 ' + fmt(plus, 0) + '명: ' + fmt(perPlus) + ' × ' + fmt(plus, 0) + ' = <b>' + fmt(plusTotal) + '</b> 로벅스' +
      (per > PLUS_CAP ? ' (1명당 상한 ' + PLUS_CAP + '에 걸림)' : '') + '</li>' +
      '<li>DevEx 표준 비율로 환산: 약 <b>' + fmt(usd, 2) + '달러</b> / 월</li>';
    if (total > 0) {
      var months = Math.ceil(DEVEX_MIN / total);
      html += '<li>이 수익만으로 ' + fmt(DEVEX_MIN, 0) + ' Earned Robux까지: 약 <b>' + fmt(months, 0) + '개월</b></li>';
    }
    html += '</ul>';
    if (per > PLUS_CAP && plus > 0) {
      html += '<p class="sub" style="margin-top:8px">구독료 × 내 몫(' + fmt(per) + ')이 100을 넘어서 Plus 구독자에게서는 더 받지 못합니다.</p>';
    }
    out.innerHTML = html;

    // 구독료별 표
    var prices = [50, 100, 150, 200, 500, 1000];
    if (prices.indexOf(price) < 0) { prices.push(price); prices.sort(function (a, b) { return a - b; }); }
    var t = '<thead><tr><th>구독료</th><th>일반 구독자 1명</th><th>Plus 구독자 1명</th></tr></thead><tbody>';
    prices.forEach(function (p) {
      var cur = p === price ? ' style="font-weight:700"' : '';
      t += '<tr' + cur + '><td>' + fmt(p, 0) + '</td><td>' + fmt(p * r) + '</td><td>' + fmt(plusEarn(p, r)) + '</td></tr>';
    });
    $('priceTable').innerHTML = t + '</tbody>';
  }

  ['price', 'rate', 'subs', 'plus'].forEach(function (id) {
    $(id).addEventListener('input', calc);
  });
  calc();
})();
