(function () {
  'use strict';

  var DAY = 86400000;
  function $(id) { return document.getElementById(id); }
  function num(v) { var n = parseFloat(String(v).replace(/[^0-9.]/g, '')); return isFinite(n) ? n : 0; }
  function parseDate(v) {
    if (!v) return null;
    var p = v.split('-');
    return new Date(+p[0], +p[1] - 1, +p[2]);
  }
  function today() { var d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
  function addDays(d, n) { var r = new Date(d); r.setDate(r.getDate() + n); return r; }
  function addMonths(d, n) {
    var r = new Date(d.getFullYear(), d.getMonth() + n, 1);
    var last = new Date(r.getFullYear(), r.getMonth() + 1, 0).getDate();
    r.setDate(Math.min(d.getDate(), last));
    return r;
  }
  function ymd(d) { return d.getFullYear() + '년 ' + (d.getMonth() + 1) + '월 ' + d.getDate() + '일'; }
  function iso(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function won(n) { return Math.round(n).toLocaleString('ko-KR') + '원'; }
  function days(a, b) { return Math.round((b - a) / DAY); }

  // used: 사용 체크 문구, from: 기준일 라벨
  var RULES = {
    game:   { period: true, from: '구매일', used: '게임을 실행(사용)했거나 스트리밍했다' },
    season: { period: true, from: '구매일', used: '시즌 패스에 든 콘텐츠를 하나라도 사용했다' },
    item:   { period: true, from: '구매일', used: '사용(가상 화폐)했거나 다운로드(부스트·스킨)했다', free: true },
    pre:    { period: true, from: '구매(예약)일', used: '본편을 다운로드했거나 실행·스트리밍했다', pre: true },
    bundle: { period: true, from: '구매일', used: '번들 안의 제품을 하나라도 사용·스트리밍했다' },
    sub:    { sub: true, from: '최초 구매일 또는 갱신일' },
    wallet: { wallet: true },
    outside:{ never: 'PS Plus 이용권 바우처 코드, 매장에서 산 디스크나 다운로드 코드처럼 PlayStation Store 밖에서 산 제품은 소니에서 환불하지 않습니다. 산 곳(온라인 쇼핑몰, 매장 등)에 문의하세요.' },
    onlineId: { never: '온라인 ID 변경 비용은 구매에 결함이 있는 경우가 아니면 환불되지 않습니다. 대신 이전 온라인 ID로는 무료로 되돌릴 수 있어요.' }
  };

  function setVis(id, on) { $(id).style.display = on ? '' : 'none'; }

  function layout() {
    var r = RULES[$('pType').value];
    setVis('fDate', !!(r.period || r.sub));
    setVis('fRel', !!r.pre);
    setVis('fSub', !!r.sub);
    setVis('fChecks', !!r.period);
    setVis('cFreeL', !!r.free);
    if (r.used) $('cUsedT').textContent = r.used;
    $('pDateLabel').textContent = r.from || '구매일';
  }

  function calc() {
    var key = $('pType').value, r = RULES[key];
    var out = $('pResult');
    if (r.never) { out.innerHTML = '<div class="big">환불 대상 아님</div><div class="sub">' + r.never + '</div>'; return; }
    if (r.wallet) {
      out.innerHTML = '<div class="big" style="color:var(--good)">안 쓴 잔액은 환불 요청 가능</div>' +
        '<div class="sub">지갑에 충전한 돈 중 아직 쓰지 않은 잔액은 환불을 요청할 수 있습니다. 규정에 따로 기간은 적혀 있지 않고, 잔액을 입금받을 통장 사본 같은 정보를 따로 내야 해요. 신청은 카카오톡 상담으로 합니다.</div>';
      return;
    }

    var t = today();
    var start = parseDate($('pDate').value);
    if (!start) { out.innerHTML = '<div class="err">' + r.from + '을 넣어 주세요.</div>'; return; }
    if (start > t) { out.innerHTML = '<div class="err">날짜가 오늘보다 뒤예요. 다시 확인해 주세요.</div>'; return; }

    if (r.sub) { calcSub(start, t, out); return; }

    var reasons = [], info = [];
    var deadline = addDays(start, 14);
    var left = days(t, deadline);
    var open = false;

    if (r.pre) {
      var rel = parseDate($('pRel').value);
      if (!rel || rel > t) {
        open = true;
        info.push('아직 공식 발매일 전이라 <b>언제든</b> 구매 취소를 요청할 수 있어요.' + (rel ? ' 발매일(' + ymd(rel) + ')이 지나면 구매일부터 14일 기준이 적용돼요' + (deadline < rel ? '. 구매일부터 14일이 발매일보다 먼저 끝나므로, 발매 후에는 바로 기간이 지난 것으로 볼 수 있으니 바꿀 생각이면 발매 전에 신청하세요.' : ' (마감 ' + ymd(deadline) + ').') : ''));
      } else {
        info.push('이미 발매됐으니 구매(예약)일부터 14일을 셉니다. 발매일이 아니라 구매일 기준이라는 점에 주의하세요.');
      }
    }

    if (!open && left < 0) reasons.push(r.from + '부터 14일이 지났어요 (마감 ' + ymd(deadline) + ').');
    if ($('cUsed').checked) reasons.push('“' + r.used + '”에 체크했어요. 이 경우 환불 조건을 벗어납니다.');
    if (r.free && $('cFree').checked) reasons.push('프로모션 등으로 무료로 받은 게임 내 소모성 콘텐츠는 환불되지 않습니다.');

    var defect = $('cDefect').checked;
    var html;
    if (reasons.length && defect) {
      html = '<div class="big">결함이라면 따로 요청해 볼 수 있어요</div><ul>' + reasons.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' +
        '<div class="sub" style="margin-top:8px">PlayStation 고객지원 안내는 “제품에 결함이 있는 경우를 제외하면” 체크리스트를 모두 충족해야 한다고 적고 있습니다. 결함은 예외라는 뜻이라, 증상을 구체적으로 적어 카카오톡 상담으로 요청해 보세요. 결함 인정 여부는 소니가 판단합니다.</div>';
    } else if (reasons.length) {
      html = '<div class="big">정책상 환불 대상 아님</div><ul>' + reasons.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' +
        '<div class="sub" style="margin-top:8px">게임이 실행되지 않거나 콘텐츠가 들어오지 않는 등 결함이 있다면 “결함이 있다”에 체크해 보세요.</div>';
    } else {
      html = '<div class="big" style="color:var(--good)">지금 환불 요청 가능해요</div><ul>';
      if (open) html += '<li>마감: 발매일 전까지는 언제든</li>';
      else html += '<li>마감: ' + ymd(deadline) + ' 무렵 · ' + (left === 0 ? '<b>오늘이 마지막 날일 수 있어요</b>' : left + '일 남음') + '</li>';
      html += '<li>환불이 처리되기 전에 실행·스트리밍하면 거절될 수 있어요. 신청 뒤에도 손대지 마세요.</li></ul>';
      if (!open && left <= 2) html += '<div class="sub" style="margin-top:8px">마감이 가까워요. 계산기는 날짜 단위로 세니 오늘 바로 신청하세요.</div>';
    }
    if (info.length) html += '<div class="sub" style="margin-top:8px">' + info.join(' ') + '</div>';
    out.innerHTML = html;
  }

  function calcSub(start, t, out) {
    var months = +$('pLen').value;
    var price = num($('pPrice').value);
    var end = addMonths(start, months);
    var limit = addDays(start, 14);
    var left = days(t, limit);
    var html;
    if (t >= end) {
      out.innerHTML = '<div class="big">이 결제 기간은 이미 끝났어요</div><div class="sub">' + ymd(end) + '에 끝나는 기간이라 돌려받을 미사용 기간이 없습니다. 자동 갱신으로 새로 결제됐다면 그 갱신일을 넣어 보세요.</div>';
      return;
    }
    if (left >= 0) {
      html = '<div class="big" style="color:var(--good)">전액 환불 요청 가능</div><ul>' +
        '<li>' + (price ? '돌려받을 금액: <b>' + won(price) + '</b> (결제 금액 전체)' : '결제 금액 전체를 돌려받을 수 있어요') + '</li>' +
        '<li>전액 환불 마감: ' + ymd(limit) + ' 무렵 · ' + (left === 0 ? '<b>오늘이 마지막 날일 수 있어요</b>' : left + '일 남음') + '</li></ul>';
    } else {
      var total = days(start, end), unused = days(t, end);
      html = '<div class="big">부분(일할) 환불 요청 가능</div><ul>' +
        '<li>14일이 지나 전액은 어렵고, 안 쓴 기간만큼 일할 계산해 돌려받습니다.</li>' +
        '<li>남은 기간: ' + unused + '일 / 전체 ' + total + '일 (' + ymd(end) + '까지)</li>';
      if (price) html += '<li>예상 환불액: <b>약 ' + won(price * unused / total) + '</b></li>';
      html += '</ul><div class="sub" style="margin-top:8px">예상액은 “결제 금액 × 남은 일수 ÷ 전체 일수”로 어림한 값입니다. 공식 규정은 일할 계산한다고만 적고 있어 실제 금액과 다를 수 있어요. 이벤트로 덤으로 받은 기간은 계산에서 빠집니다.</div>';
    }
    html += '<div class="sub" style="margin-top:8px">무료 체험으로 시작했다면 체험을 쓸 수 있게 된 날부터 14일을 셉니다. 환불과 별개로, 다음 결제를 막으려면 자동 갱신을 해지하세요(해지해도 만료일까지는 이용 가능).</div>';
    out.innerHTML = html;
  }

  $('pDate').value = iso(addDays(today(), -5));
  $('pType').addEventListener('change', function () { layout(); calc(); });
  ['pDate', 'pRel', 'pPrice'].forEach(function (id) { $(id).addEventListener('input', calc); });
  ['pLen', 'cUsed', 'cFree', 'cDefect'].forEach(function (id) { $(id).addEventListener('change', calc); });
  layout(); calc();
})();
