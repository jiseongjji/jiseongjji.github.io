(function () {
  'use strict';

  var H = 3600000, D = 24 * H;
  function $(id) { return document.getElementById(id); }
  function num(v) { var n = parseFloat(String(v).replace(/[^0-9.]/g, '')); return isFinite(n) ? n : 0; }
  function fmt(n) { return Math.round(n).toLocaleString('ko-KR'); }
  function pad(n) { return String(n).padStart(2, '0'); }
  function local(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + 'T' + pad(d.getHours()) + ':' + pad(d.getMinutes()); }
  function when(d) { return (d.getMonth() + 1) + '월 ' + d.getDate() + '일 ' + pad(d.getHours()) + ':' + pad(d.getMinutes()); }
  function left(ms) {
    var h = Math.floor(ms / H), m = Math.floor((ms % H) / 60000);
    if (h >= 48) return Math.floor(h / 24) + '일 ' + (h % 24) + '시간';
    return (h ? h + '시간 ' : '') + m + '분';
  }

  // window: 구글에 직접 요청할 수 있는 기간(ms)
  var RULES = {
    iap:  { window: 48 * H, after: '48시간이 지나면 구글이 아니라 <b>개발사</b>에 문의해야 해요. Play 스토어 앱 상세 › 앱 지원에 연락처가 있습니다.' },
    app:  { window: 48 * H, after: '48시간이 지나면 개발사에 문의해야 해요.', again: true },
    sub:  { window: 48 * H, after: '48시간이 지나면 개발사에 문의해야 해요. 더 이상 결제되지 않게 하려면 결제 및 구독 › 구독에서 해지하세요.' },
    book: { window: 7 * D, broken: 65 * D, after: '7일이 지났어요.' },
    rent: { never: '전자책 대여는 모든 판매가 최종이라 환불되지 않습니다.' },
    audio:{ window: 7 * D, listen: true, after: '7일이 지났어요.' },
    gift: { gift: true },
    unauth: { window: 120 * D, after: '결제 후 120일이 지나 무단 결제 신고 기간이 끝났어요. 카드사·결제사에 문의해 보세요.' }
  };

  function setVis(id, on) { $(id).style.display = on ? '' : 'none'; }

  function layout() {
    var k = $('gType').value, r = RULES[k];
    setVis('fWhen', !!r.window);
    setVis('fGift', !!r.gift);
    setVis('fChecks', !!r.window);
    setVis('cAgainL', !!r.again);
    setVis('cListenL', !!r.listen);
    setVis('cBrokenL', !!r.broken);
    setVis('cShareL', k !== 'unauth' ? !!r.window : true);
  }

  function calc() {
    var k = $('gType').value, r = RULES[k], out = $('gResult');
    if (r.never) { out.innerHTML = '<div class="big">환불 대상 아님</div><div class="sub">' + r.never + '</div>'; return; }
    if (r.gift) {
      var face = num($('gFace').value), rest = num($('gLeft').value);
      if (!face) { out.innerHTML = '<div class="err">카드 액면가를 넣어 주세요.</div>'; return; }
      var ratio = rest / face;
      out.innerHTML = ratio <= 0.4
        ? '<div class="big" style="color:var(--good)">잔액 환불 요청 가능</div><div class="sub">남은 잔액이 액면가의 ' + fmt(ratio * 100) + '%예요. 한국 거주자는 등록한 기프트카드 잔액이 액면가의 40% 이하일 때 그 잔액(' + fmt(rest) + '원) 환불을 요청할 수 있습니다.</div>'
        : '<div class="big">아직 대상 아님</div><div class="sub">남은 잔액이 액면가의 ' + fmt(ratio * 100) + '%예요. 40% 이하(이 카드는 ' + fmt(face * 0.4) + '원 이하)로 줄어들면 잔액 환불을 요청할 수 있습니다. 기프트카드와 충전 잔액은 그 외에는 원칙적으로 환불되지 않아요.</div>';
      return;
    }
    var v = $('gWhen').value;
    if (!v) { out.innerHTML = '<div class="err">결제 일시를 넣어 주세요.</div>'; return; }
    var t0 = new Date(v), now = new Date();
    if (t0 > now) { out.innerHTML = '<div class="err">결제 일시가 지금보다 뒤예요.</div>'; return; }

    var win = r.window;
    if (r.broken && $('cBroken').checked) win = r.broken;
    var end = new Date(t0.getTime() + win), rem = end - now;
    var block = [];
    if (r.again && $('cAgain').checked) block.push('같은 앱은 한 번만 환불받을 수 있어요. 다시 산 경우에는 환불되지 않습니다.');
    if (r.listen && $('cListen').checked) block.push('오디오북은 듣기 시작하면 환불되지 않습니다.');

    var html;
    if (block.length) {
      html = '<div class="big">환불 대상 아님</div><ul>' + block.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>';
    } else if (rem > 0) {
      html = '<div class="big" style="color:var(--good)">' + (k === 'unauth' ? '지금 신고 가능' : '지금 구글에 신청 가능') + '</div><ul>' +
        '<li>마감: ' + when(end) + ' · <b>' + left(rem) + ' 남음</b></li>' +
        '<li>신청: Play 스토어 › 프로필 › 결제 및 구독 › 예산 및 주문 내역 › 해당 결제 › 문제 신고</li></ul>';
      if (rem < 6 * H) html += '<div class="sub" style="margin-top:6px">마감이 얼마 안 남았어요. 지금 바로 신청하세요.</div>';
    } else {
      html = '<div class="big">구글 직접 요청 기간이 지났어요</div><div class="sub">' + r.after + ' (마감은 ' + when(end) + '이었어요.)</div>';
    }
    if ($('cShare').checked && $('cShareL').style.display !== 'none') {
      html += '<div class="sub" style="margin-top:8px">계정이나 결제 정보를 다른 사람에게 준 경우, 구글은 보통 환불이 어렵다고 안내합니다.</div>';
    }
    out.innerHTML = html;
  }

  $('gWhen').value = local(new Date(Date.now() - 20 * H));
  $('gType').addEventListener('change', function () { layout(); calc(); });
  ['gWhen', 'gFace', 'gLeft'].forEach(function (id) { $(id).addEventListener('input', calc); });
  ['cAgain', 'cListen', 'cBroken', 'cShare'].forEach(function (id) { $(id).addEventListener('change', calc); });
  layout(); calc();
  setInterval(calc, 60000); // 남은 시간이 1분마다 갱신되도록
})();
