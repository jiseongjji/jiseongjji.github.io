(function () {
  'use strict';

  var DAY = 86400000;
  function $(id) { return document.getElementById(id); }
  function pad(n) { return String(n).padStart(2, '0'); }
  function today() { var d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
  function addDays(d, n) { var r = new Date(d); r.setDate(r.getDate() + n); return r; }
  function ymd(d) { return d.getFullYear() + '년 ' + (d.getMonth() + 1) + '월 ' + d.getDate() + '일'; }
  function iso(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function parseDate(v) {
    if (!v) return null;
    var p = v.split('-');
    return new Date(+p[0], +p[1] - 1, +p[2]);
  }

  // ch: 결제 경로, date: 구매일 + 미사용 체크, time: 구매 시각
  var SHOW = {
    robux:     { ch: true, date: true, unused: '산 로벅스를 아직 하나도 쓰지 않았다' },
    minor:     { ch: true },
    unauth:    { ch: true },
    item:      { date: true, unused: '산 아이템·상품을 아직 사용하지 않았다' },
    broken:    {},
    paid:      { time: true, rebuy: true },
    paidRobux: {},
    sub:       { ch: true },
    premium:   { ch: true },
    gift:      {}
  };

  var STORE = {
    apple: 'Apple(App Store)', ms: 'Microsoft Store', ps: 'PlayStation',
    meta: 'Meta Quest', samsung: '삼성', amazon: 'Amazon'
  };

  function good(t) { return '<div class="big" style="color:var(--good)">' + t + '</div>'; }
  function big(t) { return '<div class="big">' + t + '</div>'; }
  function list(a) { return '<ul>' + a.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>'; }
  function note(t) { return '<div class="sub" style="margin-top:8px">' + t + '</div>'; }

  // 결제 경로별 문의처
  function where(ch) {
    if (ch === 'card') return 'Roblox 지원 센터(roblox.com/support)에 문의하세요. 카드사·PayPal에 이의를 내기 <b>전에</b> 먼저 문의해야 합니다.';
    if (ch === 'google') return 'Roblox 지원 센터(roblox.com/support)에 먼저 문의하세요. Google Play 주문 번호(GPA.###)를 함께 적고, Google에 이의를 내기 전에 연락하세요.';
    if (ch === 'xsolla') return '명세서에 ‘Xsolla*Roblox’로 찍혀 있다면 Xsolla 고객센터(help.xsolla.com)에 문의하세요.';
    if (ch === 'unknown') return '명세서를 확인하세요. ‘Xsolla*Roblox’면 help.xsolla.com, ‘Roblox’면 roblox.com/support, 앱 마켓 이름이 찍혔다면 그 마켓에 문의합니다.';
    return STORE[ch] + ' 결제는 <b>' + STORE[ch] + '의 환불 절차</b>를 거쳐야 합니다. Roblox 문서는 무단 결제라도 이 경로의 청구 건은 Roblox가 환불하지 않는다고 안내합니다.';
  }

  function storeLink(ch) {
    if (ch === 'google') return note('마켓의 환불 기준은 <a href="../google-play-refund/">구글 플레이 환불 확인</a>에서 따로 볼 수 있어요.');
    if (ch === 'apple') return note('마켓의 환불 기준은 <a href="../app-store-refund/">앱스토어 환불 확인</a>에서 따로 볼 수 있어요.');
    return '';
  }

  // 7일 철회 조항 판정. 반환: null(날짜 오류) 또는 {ok, deadline, left, reasons}
  function sevenDays() {
    var start = parseDate($('rDate').value);
    var t = today();
    if (!start) return { err: '구매일을 넣어 주세요.' };
    if (start > t) return { err: '날짜가 오늘보다 뒤예요. 다시 확인해 주세요.' };
    var deadline = addDays(start, 7);
    var left = Math.round((deadline - t) / DAY);
    var reasons = [];
    if (left < 0) reasons.push('구매일부터 7일이 지났어요 (마감 ' + ymd(deadline) + ').');
    if (!$('cUnused').checked) reasons.push('이미 사용했다면 약관이 말하는 “미사용 상품”으로 보기 어려워요.');
    return { ok: !reasons.length, deadline: deadline, left: left, reasons: reasons };
  }

  function leftText(left) { return left === 0 ? '<b>오늘이 마지막 날일 수 있어요</b>' : left + '일 남음'; }

  var VIEW = {
    robux: function (ch) {
      var r = sevenDays();
      if (r.err) return '<div class="err">' + r.err + '</div>';
      if (r.ok) {
        var html = good('7일 철회를 요청해 볼 수 있어요') + list([
          '근거: 이용 약관 부록 B(대한민국) — 소비자인 사용자는 구매일부터 7일 이내 <b>미사용 상품</b>을 수수료·위약금 없이 철회할 수 있습니다.',
          '마감: ' + ymd(r.deadline) + ' 무렵 · ' + leftText(r.left),
          '신청처: ' + (STORE[ch] ? STORE[ch] + '의 환불 절차와 Roblox 지원 센터(roblox.com/support). 요청 글에 부록 B의 철회 조항을 적으세요.' : where(ch))
        ]) + note('요청이 끝나기 전에는 로벅스를 쓰지 마세요.');
        return html + storeLink(ch);
      }
      return big('원칙적으로 환불 대상이 아니에요') + list(r.reasons) +
        note('약관 6.5는 국가별 부록이나 법이 요구하는 경우를 빼면 모든 로벅스 구매가 최종이며, 미사용 로벅스도 환불하지 않는다고 적고 있습니다. 내가 모르는 결제이거나 미성년자가 동의 없이 결제한 것이라면 상황을 바꿔 골라 보세요.') + storeLink(ch);
    },
    minor: function (ch) {
      return good('거래 취소를 요청할 수 있어요') + list([
        '근거: 이용 약관 부록 B(대한민국) — 법정 보호자가 동의하지 않은 미성년자의 구매는 <b>미성년자 본인이나 보호자</b>가 취소할 수 있습니다. 부록에 기간은 따로 적혀 있지 않지만 빨리 신청하는 편이 좋아요.',
        '신청처: ' + where(ch),
        '결제 내역, 카드 마지막 4자리, 아이의 사용자 이름, 보호자가 동의하지 않았다는 설명을 함께 보내세요.'
      ]) + note('⚠️ Roblox 고객지원 문서는 무단 결제가 발생한 계정은 삭제 처리될 수 있다고 안내합니다. 아이 계정을 지키고 싶다면 신청 전에 이 점을 확인하세요. 다시 결제되지 않게 기기의 구매 비밀번호도 켜 두세요.') + storeLink(ch);
    },
    unauth: function (ch) {
      return good('바로 신고하고 환불을 요청하세요') + list([
        where(ch),
        '신용/직불카드·PayPal·Google Play 결제는 Roblox 결제 부서가 검토해 가능한 경우 환불합니다.',
        '카드 분실·도용이 의심되면 카드사에도 알리세요. 다만 이의 신청을 먼저 접수하면 Roblox 환불은 불가능해질 수 있어요.'
      ]) + note('⚠️ 무단 결제가 발생한 Roblox 계정은 삭제 처리된다고 안내돼 있습니다.') + storeLink(ch);
    },
    item: function () {
      var r = sevenDays();
      if (r.err) return '<div class="err">' + r.err + '</div>';
      var html = big('로벅스를 돌려받기 어려워요') + list([
        '고객지원 문서는 아바타 상점·체험에서 산 아이템은 실수였든, 쓰지 않았든 로벅스를 돌려받을 방법이 없다고 안내합니다.',
        '검열됐거나 크리에이터가 접속을 막은 아이템도 환불되지 않습니다.'
      ]);
      if (r.ok) {
        html += note('다만 약관 부록 B(대한민국)는 소비자에게 구매일부터 7일 이내 미사용 상품의 철회권을 둡니다(마감 ' + ymd(r.deadline) + ' 무렵). 고객지원 문서의 안내와 어긋날 수 있어 받아들여질지는 확실하지 않지만, 해당한다고 생각하면 이 조항을 적어 지원 센터에 문의해 보세요.');
      }
      return html;
    },
    broken: function () {
      return good('지원 센터에 문의할 수 있어요') + list([
        'Roblox 고객지원은 아이템이 설명대로 작동하지 않으면 문의하라고 안내합니다.',
        '보낼 것: 사용자 이름, 아이템 이름, 아이템 링크, 무엇이 어떻게 안 되는지.',
        '체험 안 상품이라면 그 체험의 크리에이터에게도 알려 보세요.'
      ]) + note('문의한다고 환불이 보장되는 것은 아닙니다.');
    },
    paid: function () {
      var v = $('rTime').value;
      if (!v) return '<div class="err">처음 구매한 날짜와 시각을 넣어 주세요.</div>';
      var bought = new Date(v), now = new Date();
      if (isNaN(bought) || bought > now) return '<div class="err">구매 시각이 지금보다 뒤예요. 다시 확인해 주세요.</div>';
      var end = new Date(bought.getTime() + 2 * DAY);
      if ($('cRebuy').checked) return big('환불 대상 아님') + '<div class="sub">환불 후 같은 체험을 다시 구매한 경우에는 환불할 수 없습니다.</div>';
      var when = ymd(end) + ' ' + pad(end.getHours()) + ':' + pad(end.getMinutes());
      if (now > end) return big('48시간이 지났어요') + '<div class="sub">환불 요청 기한은 ' + when + '까지였습니다. 결함이나 법이 보장하는 권리가 있다면 지원 센터에 문의하세요.</div>';
      var h = Math.floor((end - now) / 3600000), m = Math.floor((end - now) % 3600000 / 60000);
      return good('환불 요청 가능해요') + list([
        '마감: <b>' + when + '</b> (약 ' + h + '시간 ' + m + '분 남음)',
        '데스크톱·웹·모바일에서 해당 체험 페이지의 <b>‘환불 요청’</b>을 선택하세요.'
      ]) + note('과도한 환불은 계정 정지 같은 조치로 이어질 수 있다고 안내돼 있어요.');
    },
    paidRobux: function () {
      return big('원칙적으로 환불 대상이 아니에요') +
        '<div class="sub">이용 약관은 로벅스로 결제한 유료 액세스는 Roblox가 허용하거나 법이 요구하지 않는 한 최종이며 환불되지 않는다고 적고 있습니다. 48시간 환불은 원화·달러 결제에 해당하는 규정입니다.</div>';
    },
    sub: function (ch) {
      return big('환불은 안 되고, 해지는 가능해요') + list([
        '체험 내 구독 구매는 환불이 불가능합니다. 다음 결제를 막으려면 <b>갱신 24시간 전까지</b> 설정 → 구독에서 갱신을 취소하세요.',
        '원화 결제 구독을 크리에이터가 완전히 삭제하면 가장 최근 결제액이 환불됩니다(5~7일).',
        ch === 'apple' || ch === 'google' ? '원화로 결제한 구독은 ' + (ch === 'apple' ? 'App Store' : 'Google Play') + ' 구독 설정에서도 해지할 수 있어요.' : '해지해도 남은 기간까지는 혜택이 유지됩니다.'
      ]) + storeLink(ch);
    },
    premium: function (ch) {
      return big('환불 대상이 아니에요') + list([
        'Premium 멤버십은 갱신을 깜빡해 결제된 경우에도 환불이 안 된다고 안내합니다. Roblox 구독 약관도 구독은 환불·양도할 수 없다고 적고 있어요(법이 포기를 허용하지 않는 권리는 유지).',
        ch === 'apple' || ch === 'google' ? '해지는 ' + (ch === 'apple' ? '기기 설정 → Apple ID → 구독' : 'Google Play → 결제 및 정기 결제') + '에서 하세요.' : '해지는 설정 → 구독에서 하세요.',
        'Premium은 2026년 4월 30일부터 새로 살 수 없어, 해지하면 다시 가입할 수 없습니다.'
      ]) + note('내가 모르는 구독 결제라면 ‘도용·무단 결제’를 골라 보세요.') + storeLink(ch);
    },
    gift: function () {
      return big('환불 대상이 아니에요') +
        '<div class="sub">한국 기프트 카드·크레딧 약관은 환불과 현금 전환이 안 된다고 적고 있습니다(법에서 요구하는 경우 제외). 인터넷 경매 등 허가되지 않은 곳에서 산 카드는 승인되지 않을 수 있으니, 그런 경우에는 산 곳에 먼저 따지세요.</div>';
    }
  };

  function setVis(id, on) { $(id).style.display = on ? '' : 'none'; }

  function layout() {
    var s = SHOW[$('rType').value];
    setVis('fCh', !!s.ch);
    setVis('fDate', !!s.date);
    setVis('fTime', !!s.time);
    setVis('fChecks', !!(s.unused || s.rebuy));
    setVis('cUnused', !!s.unused);
    $('cUnused').parentNode.style.display = s.unused ? '' : 'none';
    setVis('fRebuy', !!s.rebuy);
    if (s.unused) $('cUnusedT').textContent = s.unused;
  }

  function calc() {
    $('rResult').innerHTML = VIEW[$('rType').value]($('rCh').value);
  }

  var y = new Date(Date.now() - DAY / 2);
  $('rDate').value = iso(addDays(today(), -2));
  $('rTime').value = iso(y) + 'T' + pad(y.getHours()) + ':' + pad(y.getMinutes());
  $('rType').addEventListener('change', function () { layout(); calc(); });
  ['rDate', 'rTime'].forEach(function (id) { $(id).addEventListener('input', calc); });
  ['rCh', 'cUnused', 'cRebuy'].forEach(function (id) { $(id).addEventListener('change', calc); });
  layout(); calc();
})();
