(function () {
  'use strict';
  function $(id) { return document.getElementById(id); }
  function num(v) {
    var n = parseFloat(String(v).replace(/[^0-9.]/g, ''));
    return isFinite(n) ? n : 0;
  }
  function fmt(n, d) {
    return n.toLocaleString('ko-KR', { maximumFractionDigits: d === undefined ? 1 : d });
  }
  function dur(sec) {
    sec = Math.round(sec);
    if (sec < 60) return sec + '초';
    var d = Math.floor(sec / 86400), h = Math.floor(sec % 86400 / 3600),
        m = Math.floor(sec % 3600 / 60), s = sec % 60, p = [];
    if (d) p.push(d + '일');
    if (h) p.push(h + '시간');
    if (m) p.push(m + '분');
    if (s && !d && !h) p.push(s + '초');
    return p.join(' ');
  }

  function calc() {
    var size = num($('size').value), su = parseFloat($('sizeUnit').value);
    var speed = num($('speed').value), spu = parseFloat($('speedUnit').value);
    var eff = num($('eff').value);
    var out = $('result');
    if (size <= 0 || speed <= 0) {
      out.innerHTML = '<p class="err">용량과 속도를 0보다 크게 입력해 주세요.</p>';
      $('speedTable').innerHTML = '';
      return;
    }
    if (eff <= 0 || eff > 100) {
      out.innerHTML = '<p class="err">실제 속도 비율은 1~100% 사이로 입력해 주세요.</p>';
      $('speedTable').innerHTML = '';
      return;
    }
    var bits = size * su * 8;
    var bps = speed * spu;               // 계약 속도 (비트/초)
    var eBps = bps * eff / 100;
    var sec = bits / eBps;
    var best = bits / bps;
    var mbs = eBps / 8e6;

    out.innerHTML = '<div class="big">약 ' + dur(sec) + '</div>' +
      '<div class="sub">실제 속도 ' + fmt(eBps / 1e6) + ' Mbps = 초당 ' + fmt(mbs, 2) + ' MB 기준</div><ul>' +
      '<li>이론상 최단(100%): <b>' + dur(best) + '</b></li>' +
      '<li>받을 비트 수: ' + fmt(bits / 1e9, 1) + ' 기가비트 (바이트 × 8)</li>' +
      '<li>계약 속도 ' + fmt(bps / 1e6) + ' Mbps는 최대 초당 ' + fmt(bps / 8e6, 2) + ' MB</li></ul>';

    var list = [100, 300, 500, 1000, 2500];
    var cur = bps / 1e6;
    if (list.indexOf(cur) < 0) { list.push(cur); list.sort(function (a, b) { return a - b; }); }
    var t = '<thead><tr><th>인터넷 속도</th><th>최대 MB/s</th><th>걸리는 시간 (' + fmt(eff, 0) + '%)</th></tr></thead><tbody>';
    list.forEach(function (m) {
      var st = (m === cur) ? ' style="font-weight:700"' : '';
      t += '<tr' + st + '><td>' + fmt(m) + ' Mbps</td><td>' + fmt(m / 8, 1) + '</td><td>' +
        dur(bits / (m * 1e6 * eff / 100)) + '</td></tr>';
    });
    $('speedTable').innerHTML = t + '</tbody>';
  }

  ['size', 'sizeUnit', 'speed', 'speedUnit', 'eff'].forEach(function (id) {
    $(id).addEventListener('input', calc);
    $(id).addEventListener('change', calc);
  });
  calc();
})();
