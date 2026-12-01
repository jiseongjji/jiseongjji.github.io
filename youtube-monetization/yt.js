(function () {
  'use strict';

  var SUBS = 1000, HOURS = 4000, HOURS_WIN = 365, VIEWS = 10000000, VIEWS_WIN = 90;
  var mode = 'long';

  function $(id) { return document.getElementById(id); }
  function num(v) {
    var n = parseFloat(String(v).replace(/[^0-9.]/g, ''));
    return isFinite(n) ? n : 0;
  }
  function fmt(n, d) { return n.toLocaleString('ko-KR', { maximumFractionDigits: d || 0 }); }
  function dateAfter(days) {
    var d = new Date();
    d.setDate(d.getDate() + Math.ceil(days));
    return d.getFullYear() + '년 ' + (d.getMonth() + 1) + '월 ' + d.getDate() + '일';
  }

  // 기간 창이 있는 지표: 지금 total, 하루 add, 목표 goal, 창 win일
  // 반환: 0이면 이미 달성, 양수면 걸리는 일수, Infinity면 지금 속도로는 불가
  function daysWindowed(total, add, goal, win) {
    if (total >= goal) return 0;
    var net = add - total / win;
    if (net <= 0) return Infinity;
    var t = (goal - total) / net;
    return t <= win ? t : Infinity; // 창이 다 바뀐 뒤에는 win × add에서 멈춘다
  }
  function daysPlain(total, add, goal) {
    if (total >= goal) return 0;
    if (add <= 0) return Infinity;
    return (goal - total) / add;
  }
  function bar(p) {
    var w = Math.max(0, Math.min(100, p * 100));
    return '<div class="quiz-progress" style="margin:6px 0 2px"><div style="width:' + w + '%"></div></div>';
  }

  function calc() {
    var subs = num($('ySubs').value), subsDay = num($('ySubsDay').value);
    var long = mode === 'long';
    var total = long ? num($('yHours').value) : num($('yViews').value);
    var add = long ? num($('yHoursDay').value) : num($('yViewsDay').value);
    var goal = long ? HOURS : VIEWS, win = long ? HOURS_WIN : VIEWS_WIN;
    var unit = long ? '시간' : '회';
    var label = long ? '12개월 시청 시간' : '90일 쇼츠 조회수';

    var dS = daysPlain(subs, subsDay, SUBS);
    var dM = daysWindowed(total, add, goal, win);
    var need = Math.ceil(goal / win * (long ? 100 : 1)) / (long ? 100 : 1);

    var html = '';
    var worst = Math.max(dS, dM);
    if (worst === 0) {
      html += '<div class="big">조건 달성! 🎉</div><div class="sub">YouTube 스튜디오 › 수익 창출에서 YPP를 신청할 수 있어요. 검토는 보통 약 1개월 걸립니다.</div>';
    } else if (worst === Infinity) {
      html += '<div class="big">지금 속도로는 달성이 어려워요</div>';
    } else {
      html += '<div class="big">약 ' + fmt(Math.ceil(worst)) + '일 뒤</div><div class="sub">예상 달성일: ' + dateAfter(worst) + '</div>';
    }

    html += '<ul>';
    html += '<li>구독자 ' + fmt(subs) + ' / 1,000명' + bar(subs / SUBS) +
      (dS === 0 ? '달성' : dS === Infinity ? '하루 증가가 0이라 달성일을 알 수 없어요' : '남은 ' + fmt(SUBS - subs) + '명 · 약 ' + fmt(Math.ceil(dS)) + '일') + '</li>';
    html += '<li>' + label + ' ' + fmt(total) + ' / ' + fmt(goal) + unit + bar(total / goal);
    if (dM === 0) html += '달성';
    else if (dM === Infinity) {
      html += '<span class="err">지금 하루 ' + fmt(add, 1) + unit + (long ? '으로는 ' : '로는 ') + (long ? '12개월' : '90일') + ' 합계가 최대 ' + fmt(add * win) + unit + '에서 멈춥니다.</span> 하루 평균 <b>' + fmt(need, 2) + unit + ' 이상</b>이 필요해요.';
    } else html += '남은 ' + fmt(goal - total) + unit + ' · 약 ' + fmt(Math.ceil(dM)) + '일 (빠져나가는 양 반영)';
    html += '</li></ul>';

    if (dM !== Infinity && dM > 0) {
      html += '<div class="sub" style="margin-top:8px">하루에 약 ' + fmt(total / win, long ? 1 : 0) + unit + (long ? '이' : '가') + ' 기간 밖으로 빠져나가고 ' + fmt(add, long ? 1 : 0) + unit + (long ? '이' : '가') + ' 새로 들어와요.</div>';
    }
    $('yResult').innerHTML = html;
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
      calc();
    });
  });
  ['ySubs', 'ySubsDay', 'yHours', 'yHoursDay', 'yViews', 'yViewsDay'].forEach(function (id) {
    $(id).addEventListener('input', calc);
  });
  calc();
})();
