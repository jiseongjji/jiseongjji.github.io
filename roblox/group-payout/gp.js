(function () {
  'use strict';

  // Roblox Creator Hub – Developer Exchange (2026-12-07 확인)
  var DEVEX_RATE = 0.0038;   // 표준 비율, Earned Robux 1개당 달러
  var DEVEX_MIN = 30000;     // 최소 환전 기준
  var MAX_ROWS = 20;

  // 공식 문서 Laser Maze 예시
  var DEFAULTS = [
    ['팀원 A', '40', '20'],
    ['팀원 B', '30', '20'],
    ['팀원 C', '10', '10']
  ];

  function $(id) { return document.getElementById(id); }
  function num(v) {
    var n = parseFloat(String(v).replace(/[^0-9.]/g, ''));
    return isFinite(n) ? n : 0;
  }
  function fmt(n, d) {
    return n.toLocaleString('ko-KR', { maximumFractionDigits: d === undefined ? 1 : d });
  }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  var rowsEl = $('rows');

  function addRow(name, g, p) {
    if (rowsEl.children.length >= MAX_ROWS) return;
    var i = rowsEl.children.length + 1;
    var div = document.createElement('div');
    div.className = 'split-row';
    div.innerHTML =
      '<input type="text" class="nm" aria-label="팀원 이름" autocomplete="off" value="' + esc(name || ('팀원 ' + i)) + '">' +
      '<input type="text" class="g" inputmode="decimal" aria-label="게임별 비율(%)" autocomplete="off" value="' + esc(g || '0') + '">' +
      '<input type="text" class="p" inputmode="decimal" aria-label="그룹 비율(%)" autocomplete="off" value="' + esc(p || '0') + '">' +
      '<button type="button" class="del" aria-label="이 팀원 지우기">×</button>';
    rowsEl.appendChild(div);
  }

  function readRows() {
    return Array.prototype.map.call(rowsEl.children, function (r) {
      return {
        name: r.querySelector('.nm').value.trim() || '이름 없음',
        g: num(r.querySelector('.g').value),
        p: num(r.querySelector('.p').value)
      };
    });
  }

  function calc() {
    var earn = num($('gameEarn').value);
    var other = num($('otherEarn').value);
    var rows = readRows();
    var sg = 0, sp = 0;
    rows.forEach(function (r) { sg += r.g; sp += r.p; });
    sg = Math.round(sg * 1000) / 1000;
    sp = Math.round(sp * 1000) / 1000;

    $('sums').innerHTML = '<span>합계</span>' +
      '<b' + (sg > 100 ? ' class="over"' : '') + '>' + fmt(sg, 2) + '%</b>' +
      '<b' + (sp > 100 ? ' class="over"' : '') + '>' + fmt(sp, 2) + '%</b><span></span>';

    var out = $('result');
    if (sg > 100 || sp > 100) {
      out.innerHTML = '<p class="err">' + (sg > 100 ? '게임별' : '그룹') +
        ' 비율 합계가 100%를 넘었어요. 나눠 줄 수 있는 건 100%까지라서, 합계를 100% 이하로 맞춰 주세요.</p>';
      return;
    }
    if (!rows.length) {
      out.innerHTML = '<p class="err">팀원을 한 명 이상 추가해 주세요.</p>';
      return;
    }

    var rest1 = earn * (1 - sg / 100);         // 게임별 분할 뒤 남은 몫
    var pool = rest1 + other;                  // 그룹 분할 대상
    var rest2 = pool * (1 - sp / 100);         // 그룹 잔액
    var total = earn + other;
    var paidSum = 0;

    var trs = rows.map(function (r) {
      var a = earn * r.g / 100, b = pool * r.p / 100, t = a + b;
      paidSum += t;
      var share = earn > 0 ? (t - other * r.p / 100) / earn * 100 : 0;
      return '<tr><td>' + esc(r.name) + '</td><td>' + fmt(a) + '</td><td>' + fmt(b) + '</td><td><b>' + fmt(t) + '</b></td>' +
        '<td>' + (earn > 0 ? fmt(share, 2) + '%' : '-') + '</td><td>$' + fmt(t * DEVEX_RATE, 2) + '</td></tr>';
    }).join('');

    var top = rows.reduce(function (m, r) {
      var t = earn * r.g / 100 + pool * r.p / 100;
      return t > m.t ? { n: r.name, t: t } : m;
    }, { n: '', t: -1 });

    var html = '<div class="big">그룹에 남는 로벅스 ' + fmt(rest2) + 'R$</div>';
    html += '<div class="sub">전체 수익 ' + fmt(total) + 'R$ 중 팀원에게 ' + fmt(paidSum) + 'R$' +
      (total > 0 ? ' (' + fmt(paidSum / total * 100, 1) + '%)' : '') + '가 나가고, 나머지가 그룹 잔액으로 들어가요.</div>';
    html += '<ul>';
    html += '<li>1단계 게임별 분할: ' + fmt(earn) + 'R$ × ' + fmt(sg, 2) + '% = ' + fmt(earn - rest1) + 'R$ 지급, <b>' + fmt(rest1) + 'R$</b> 남음</li>';
    html += '<li>2단계 그룹 분할: ' + (other ? '(' + fmt(rest1) + ' + 그 밖의 수익 ' + fmt(other) + ') = ' : '') + fmt(pool) + 'R$ × ' + fmt(sp, 2) + '% = ' + fmt(pool - rest2) + 'R$ 지급</li>';
    html += '<li>그룹 잔액: ' + fmt(pool) + 'R$ × ' + fmt(100 - sp, 2) + '% = <b>' + fmt(rest2) + 'R$</b></li>';
    html += '</ul>';
    html += '<div class="table-scroll" style="margin-top:12px"><table><thead><tr><th>팀원</th><th>게임별</th><th>그룹</th><th>합계 R$</th><th>게임 수익 대비</th><th>DevEx</th></tr></thead><tbody>' + trs + '</tbody></table></div>';

    if (top.t > 0) {
      var times = Math.ceil(DEVEX_MIN / top.t);
      html += '<p class="sub" style="margin-top:10px">가장 많이 받는 ' + esc(top.n) + ' 기준, 이 금액이 매번 같다면 DevEx 최소 ' + fmt(DEVEX_MIN, 0) + 'R$까지 <b>' + fmt(times, 0) + '번</b>의 정산 기간이 필요해요 (다른 Earned Robux가 없을 때).</p>';
    }
    html += '<p class="sub">‘게임 수익 대비’는 그 밖의 그룹 수익을 뺀, 게임 수익에서 실제로 받는 비율입니다. DevEx는 표준 비율 $0.0038로 단순 환산한 값이에요.</p>';
    out.innerHTML = html;
  }

  function equalSplit() {
    var n = rowsEl.children.length;
    if (!n) return;
    var keep = Math.min(100, Math.max(0, num($('keep').value)));
    var each = Math.floor((100 - keep) / n * 10) / 10;
    Array.prototype.forEach.call(rowsEl.children, function (r) {
      r.querySelector('.g').value = String(each);
    });
    calc();
  }

  rowsEl.addEventListener('click', function (e) {
    if (e.target.classList.contains('del')) {
      e.target.parentNode.remove();
      calc();
    }
  });
  rowsEl.addEventListener('input', calc);
  ['gameEarn', 'otherEarn'].forEach(function (id) {
    var el = $(id);
    el.addEventListener('input', calc);
    el.addEventListener('blur', function () {
      var v = num(el.value);
      el.value = v ? v.toLocaleString('ko-KR', { maximumFractionDigits: 0 }) : '0';
    });
  });
  $('addRow').addEventListener('click', function () { addRow(); calc(); });
  $('equal').addEventListener('click', equalSplit);

  DEFAULTS.forEach(function (d) { addRow(d[0], d[1], d[2]); });
  calc();
})();
