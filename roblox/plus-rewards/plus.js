(function () {
  'use strict';

  // Roblox Creator Hub – Roblox Plus, Robux transfers (2026-12-25 확인)
  var SUB_MONTHLY = 250;   // 유치한 구독자 1명당 월 보상 (처음 3개월)
  var PS_SHARE = 0.7;      // 비공개 서버 몫 (공식 예시)
  var PS_CAP = 100;        // Plus 구독자 1명당 비공개 서버 보상 상한
  var T_SHARE = 0.1;       // 송금 몫
  var T_MIN = 10;
  var T_MAX = 500;

  function $(id) { return document.getElementById(id); }
  function num(id) {
    var n = parseFloat(String($(id).value).replace(/[^0-9.]/g, ''));
    return isFinite(n) ? n : 0;
  }
  function fmt(n) {
    return n.toLocaleString('ko-KR', { maximumFractionDigits: 1 });
  }

  function calc() {
    var n = Math.floor(num('newsubs'));
    var k2 = num('keep2');
    var k3 = num('keep3');
    var price = num('price');
    var players = Math.floor(num('players'));
    var tc = Math.floor(num('tcount'));
    var ta = num('tamount');
    var out = $('result');

    var err = '';
    if (k2 > 100 || k3 > 100) err = '남는 비율은 100%를 넘을 수 없어요.';
    else if (k3 > k2) err = '3개월째 비율은 2개월째 비율보다 클 수 없어요.';
    else if (tc > 0 && (ta < T_MIN || ta > T_MAX)) err = '1회 송금액은 ' + T_MIN + '~' + T_MAX + '로벅스로 입력해 주세요.';
    else if (players > 0 && price <= 0) err = '비공개 서버 가격을 넣거나 인원을 0으로 해 주세요.';
    if (err) {
      out.innerHTML = '<p class="err">' + err + '</p>';
      $('monthTable').innerHTML = '';
      return;
    }

    var a = k2 / 100;
    var b = k3 / 100;
    var subSteady = SUB_MONTHLY * n * (1 + a + b);
    var perPlayer = players > 0 ? Math.min(price * PS_SHARE, PS_CAP) : 0;
    var server = perPlayer * players;
    var transfer = tc * ta * T_SHARE;
    var total = subSteady + server + transfer;

    var html = '<div class="big">월 ' + fmt(total) + ' 로벅스</div>' +
      '<div class="sub">가입 유치가 3개월 이상 이어졌을 때의 한 달 예상</div><ul>' +
      '<li>① 가입 유치: <b>' + fmt(subSteady) + '</b> 로벅스 (1명당 평균 ' + fmt(SUB_MONTHLY * (1 + a + b)) + ')</li>' +
      '<li>② 비공개 서버: ' + fmt(perPlayer) + ' × ' + fmt(players) + '명 = <b>' + fmt(server) + '</b> 로벅스</li>' +
      '<li>③ 송금 10%: <b>' + fmt(transfer) + '</b> 로벅스 (DevEx 대상이라고 명시된 몫)</li>' +
      '</ul>';
    out.innerHTML = html;

    // 첫 6개월 (매달 같은 수의 새 가입이 들어온다고 가정)
    var factor = [1, 1 + a, 1 + a + b];
    var t = '<thead><tr><th>달</th><th>가입 유치</th><th>서버+송금</th><th>합계</th></tr></thead><tbody>';
    for (var m = 1; m <= 6; m++) {
      var s = SUB_MONTHLY * n * factor[Math.min(m, 3) - 1];
      t += '<tr><td>' + m + '개월</td><td>' + fmt(s) + '</td><td>' + fmt(server + transfer) +
        '</td><td>' + fmt(s + server + transfer) + '</td></tr>';
    }
    $('monthTable').innerHTML = t + '</tbody>';
  }

  ['newsubs', 'keep2', 'keep3', 'price', 'players', 'tcount', 'tamount'].forEach(function (id) {
    $(id).addEventListener('input', calc);
  });
  calc();
})();
