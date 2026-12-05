(function () {
  'use strict';

  // 공식 문서(YouTube 고객센터 72902, 9314357)에 적힌 값
  var AD_SHARE = 0.55; // 보기 페이지 광고 순수익 중 크리에이터 몫
  var mode = 'calc';

  function $(id) { return document.getElementById(id); }
  function num(v) {
    var n = parseFloat(String(v).replace(/[^0-9.]/g, ''));
    return isFinite(n) ? n : 0;
  }
  function fmt(n, d) { return n.toLocaleString('ko-KR', { maximumFractionDigits: d || 0 }); }
  // 1,234,567원 → 123만 4,567원
  function wonFull(n) {
    n = Math.round(n);
    if (n < 10000) return fmt(n) + '원';
    var man = Math.floor(n / 10000), rest = n % 10000;
    return fmt(man) + '만' + (rest ? ' ' + fmt(rest) : '') + '원';
  }

  function calcMain() {
    var lv = num($('lViews').value), lr = num($('lRpm').value);
    var sv = num($('sViews').value), sr = num($('sRpm').value);
    var target = num($('goal').value);

    var l = lv / 1000 * lr, s = sv / 1000 * sr, m = l + s;
    var html = '<div class="big">월 약 ' + wonFull(m) + '</div>';
    html += '<div class="sub">1년으로 환산하면 약 ' + wonFull(m * 12) + ' (조회수와 RPM이 매달 같다고 가정한 세전 추정치)</div>';
    html += '<ul>';
    html += '<li>롱폼: ' + fmt(lv) + '회 × RPM ' + fmt(lr) + '원 ÷ 1,000 = <b>' + wonFull(l) + '</b></li>';
    html += '<li>쇼츠: ' + fmt(sv) + '회 × RPM ' + fmt(sr) + '원 ÷ 1,000 = <b>' + wonFull(s) + '</b></li>';
    html += '</ul>';

    if (m > 0) {
      html += '<div class="table-scroll"><table><thead><tr><th>RPM이 달라진다면</th><th>월 수익</th><th>연 환산</th></tr></thead><tbody>';
      [[0.5, '절반'], [1, '지금 입력값'], [1.5, '1.5배'], [2, '2배']].forEach(function (p) {
        var mm = m * p[0];
        html += '<tr><td>' + p[1] + '</td><td>' + wonFull(mm) + '</td><td>' + wonFull(mm * 12) + '</td></tr>';
      });
      html += '</tbody></table></div>';
    }

    if (target > 0) {
      html += '<div class="sub" style="margin-top:10px"><b>목표 월 ' + wonFull(target) + '</b>을 채우려면 (같은 비율로 조회수가 늘어난다고 가정): ';
      if (m > 0) {
        var k = target / m;
        html += '롱폼 약 ' + fmt(lv * k) + '회 + 쇼츠 약 ' + fmt(sv * k) + '회, 즉 지금의 약 ' + fmt(k, 2) + '배가 필요해요.';
      } else if (lr > 0) {
        html += '롱폼만으로는 월 ' + fmt(target / lr * 1000) + '회가 필요해요.';
      } else html += 'RPM을 입력하면 계산할 수 있어요.';
      html += '</div>';
    }
    $('rMain').innerHTML = html;
  }

  function calcCpm() {
    var cpm = num($('cCpm').value), imp = num($('cImp').value);
    var rpm = cpm * imp * AD_SHARE;
    var html = '<div class="big">RPM 약 ' + fmt(rpm) + '원</div>';
    html += '<div class="sub">CPM ' + fmt(cpm) + '원 × 조회 1회당 광고 노출 ' + fmt(imp, 2) + '회 × 크리에이터 몫 55% (광고 수익만 반영한 추정)</div>';
    html += '<ul><li>광고가 없는 조회까지 모두 세므로, 조회 1회당 광고 노출이 1보다 작으면 RPM은 CPM의 55%보다 더 낮아져요.</li>';
    html += '<li>멤버십·슈퍼챗·프리미엄 수익은 포함하지 않았어요. 이들은 실제 RPM을 이보다 높일 수 있습니다.</li></ul>';
    $('rCpm').innerHTML = html;
    window._yrRpm = Math.round(rpm);
    $('useRpm').hidden = !(rpm > 0);
  }

  function render() {
    if (mode === 'calc') calcMain(); else calcCpm();
  }

  document.querySelectorAll('.tabs button').forEach(function (b) {
    b.addEventListener('click', function () {
      mode = b.getAttribute('data-tab');
      document.querySelectorAll('.tabs button').forEach(function (x) {
        x.setAttribute('aria-selected', x === b ? 'true' : 'false');
      });
      document.querySelectorAll('.panel').forEach(function (p) {
        p.hidden = p.getAttribute('data-panel') !== mode;
      });
      render();
    });
  });
  ['lViews', 'lRpm', 'sViews', 'sRpm', 'goal'].forEach(function (id) { $(id).addEventListener('input', calcMain); });
  ['cCpm', 'cImp'].forEach(function (id) { $(id).addEventListener('input', calcCpm); });
  $('useRpm').addEventListener('click', function () {
    $('lRpm').value = fmt(window._yrRpm || 0);
    document.querySelector('.tabs button[data-tab="calc"]').click();
  });
  calcMain();
  calcCpm();
  render();
})();
