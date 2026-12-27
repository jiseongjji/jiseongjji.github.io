(function () {
  'use strict';

  var HOUR = 3600000, DAY = 86400000;
  function $(id) { return document.getElementById(id); }
  function pad(n) { return String(n).padStart(2, '0'); }
  function ymd(d) { return d.getFullYear() + '년 ' + (d.getMonth() + 1) + '월 ' + d.getDate() + '일'; }
  function hm(d) { return pad(d.getHours()) + ':' + pad(d.getMinutes()); }
  function midnight(d) { return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
  function addDays(d, n) { var r = new Date(d); r.setDate(r.getDate() + n); return r; }
  function iso(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function stamp(d) { return d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()); }
  function li(a) { return '<ul>' + a.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>'; }

  var S = {
    ps: {
      name: 'PS Plus',
      steps: [
        '<b>웹</b>: PlayStation 계정 관리 → 정기 구독 서비스 → 해당 구독의 [취소]',
        '<b>PS5</b>: 설정 → 유저 및 계정 → 계정 → 결제 및 정기 구독 서비스 → 정기 구독 서비스 → 정기 구독 서비스 취소하기',
        '<b>PS4</b>: 설정 → 계정 관리 → 계정 정보 → 정기 서비스 → 구독 선택 → 정기 구독 서비스 취소하기',
        '<b>PS App</b>: PlayStation Store → 오른쪽 위 메뉴 → 정기 구독 서비스 관리 → [취소]'
      ],
      after: '해지하면 다음 결제일부터 구독이 비활성화됩니다. 그 전에 마음이 바뀌면 [정기 구독 서비스 재활성화]를 누르면 돼요.',
      refund: '이미 결제된 금액은 해지와 별도로 환불을 요청해야 합니다. 조건은 <a href="../../ps-store-refund/">PS 스토어 환불 확인</a>에서 날짜를 넣어 보세요.'
    },
    nintendo: {
      name: 'Nintendo Switch Online',
      hours: 48,
      rule: '닌텐도는 자동 연장 결제가 <b>이용 기간이 끝나기 48시간 전</b>에 이루어집니다. 만료일이 아니라 이 시각이 진짜 마감이에요.',
      steps: [
        '닌텐도 어카운트 → Nintendo Switch Online → [자동 연장 결제의 갱신 정지]',
        '다른 이용권이라면: 닌텐도 어카운트 → 이용권 → Nintendo Switch 이용권 화면에서 갱신 정지'
      ],
      after: '결제 예정 시각 전에 갱신 정지하면 이후 기간이 연장되지 않습니다. 계정의 국가/지역을 바꾸려면 자동 연장 결제를 모두 정지해야 해요.',
      refund: '자동 연장 결제로 산 이용권은 <b>이용 기간 시작 7일 안에 사용하지 않았다면</b> 전액 환불(청약 철회) 대상입니다. 사용했더라도 기간이 1개월을 넘는 이용권은 해지할 수 있고, 대금의 10%를 위약금으로 뺀 뒤 남은 기간 비율만큼 돌려받습니다.'
    },
    xbox: {
      name: 'Xbox Game Pass',
      steps: [
        '<b>Xbox 본체</b>: Xbox 버튼 → 프로필 및 시스템 → 설정 → 계정 → 구독 → 구독 선택 → 구독 취소',
        '<b>웹</b>: 구독을 산 Microsoft 계정으로 로그인 → 구독 페이지에서 제품의 [관리] → 구독 취소',
        '[관리] 대신 ‘되풀이 청구 켜기’가 보이면 이미 만료 예정 상태라 더 청구되지 않습니다'
      ],
      after: '되풀이 청구를 끄면 만료일까지 혜택은 그대로이고 이후 요금은 청구되지 않습니다.',
      refund: '최초 구매 후 30일 이내이거나 첫 정기 청구일 전(둘 중 빠른 쪽)에 취소하면 환불을 받을 수 있습니다. 최근 정기 결제분은 결제 후 30일 안에 취소하면 돌려받을 수 있는데, 구독 제품별로 계정당 한 번뿐입니다. 대한민국은 마지막 구독 요금의 비례 환불 대상 국가로 안내돼 있어요. 매장에서 산 선불 코드는 판매처 정책을 따릅니다.'
    },
    plus: {
      name: 'Roblox Plus',
      steps: [
        'Roblox 설정 → 구독(Subscriptions)',
        '해지할 구독의 화살표(&gt;)를 눌러 상세 화면 열기',
        '[Cancel Renewal(갱신 취소)]을 누르고 안내대로 확인',
        '앱 스토어로 결제했다면 기기의 구독 목록에 남아 있지 않은지도 확인하세요'
      ],
      after: '갱신일 전이면 언제든 해지할 수 있고, 이미 낸 기간의 혜택은 끝까지 유지됩니다. 로그인이 안 되면 구독한 계정의 사용자 이름을 적어 갱신일 전에 Roblox에 문의해야 해요.',
      refund: 'Roblox Plus 구매는 최종 거래이며 환불되지 않습니다. 제때 해지하는 것이 전부예요.'
    },
    premium: {
      name: 'Roblox Premium',
      steps: [
        '<b>PC·웹</b>: 구매한 계정으로 로그인 → 톱니바퀴 → 설정 → 구독 → [갱신 취소]',
        '<b>iPhone</b>: 설정 → Apple 계정 이름 → 구독 → Roblox 취소',
        '<b>Android</b>: Play 스토어 → 프로필 → 결제 및 정기 결제 → Premium 취소',
        'Windows·Amazon 앱 스토어에서 산 멤버십은 자동 갱신되지 않습니다'
      ],
      after: '해지해도 결제한 기간까지는 혜택이 남습니다. 단, Premium은 2026년 4월 30일부터 새로 살 수 없어 <b>한 번 해지하면 다시 구독할 수 없습니다.</b>',
      refund: '멤버십은 환불이 불가능합니다. 갱신일 전에 해지하세요.'
    },
    google: {
      name: 'Google Play 정기 결제',
      steps: [
        'Android 기기에서 Google Play 정기 결제 화면으로 이동',
        '취소할 항목 선택 → [정기 결제 취소] → 안내 따르기',
        '항목이 안 보이면 다른 Google 계정으로 산 것은 아닌지 확인하세요'
      ],
      after: '<b>앱을 지워도 정기 결제는 취소되지 않습니다.</b> 취소해도 이미 낸 기간까지는 쓸 수 있어요. 갱신 최대 48시간 전에 결제 수단에 승인 보류가 잡힐 수 있습니다.',
      refund: '환불은 별도 절차입니다. <a href="../../google-play-refund/">구글 플레이 환불 확인</a>을 참고하세요.'
    },
    apple: {
      name: 'Apple(App Store) 구독',
      steps: [
        'iPhone 설정 → 맨 위 내 이름 → 구독',
        '해지할 항목 → [구독 취소] (아래로 스크롤해야 보일 수 있어요)',
        '목록에 없으면 메일에서 ‘Apple 영수증’을 검색해 어느 Apple 계정으로 결제했는지 확인하세요. 가족의 구독은 그 가족이 직접 취소해야 합니다'
      ],
      after: '취소 버튼이 없고 만료 안내가 빨간색으로 보이면 이미 해지된 상태입니다.',
      refund: '환불은 <a href="../../app-store-refund/">앱스토어 환불 기간 확인</a>에서 따로 확인하세요.'
    }
  };

  var calInfo = null;

  function calc() {
    var key = $('sSvc').value, s = S[key], out = $('sResult');
    var trial = key === 'apple' && $('sTrial').checked;
    $('fTrial').hidden = key !== 'apple';
    var hours = trial ? 24 : (s.hours || 0);
    var dv = $('sDate').value, tv = $('sTime').value;
    var info = li(s.steps) +
      '<div class="sub" style="margin-top:10px"><b>해지하면:</b> ' + s.after + '</div>' +
      '<div class="sub" style="margin-top:8px"><b>환불:</b> ' + s.refund + '</div>';
    calInfo = null;
    $('sCal').hidden = true;

    if (!dv) {
      out.innerHTML = '<div class="err">다음 결제일(또는 만료일)을 넣어 주세요.</div>' + info;
      return;
    }
    var p = dv.split('-'), t = tv ? tv.split(':') : null;
    var end = new Date(+p[0], +p[1] - 1, +p[2], t ? +t[0] : 0, t ? +t[1] : 0);
    var deadline = new Date(end.getTime() - hours * HOUR);
    var now = new Date(), today = midnight(now);
    var dDay = midnight(deadline);
    var left = Math.round((dDay - today) / DAY);
    var passed = t ? now >= deadline : (hours ? today > dDay : today >= dDay);

    var head, note;
    if (hours) {
      var when = ymd(deadline) + (t ? ' ' + hm(deadline) : '');
      head = when + ' 전까지';
      note = trial
        ? 'Apple은 체험 구독을 갱신하지 않으려면 <b>체험이 끝나기 최소 24시간 전</b>에 취소하라고 안내합니다.'
        : s.rule;
      if (!t) note += ' 시각을 넣지 않아 날짜만 계산했어요. 이날의 <b>만료 시각과 같은 시각</b>이 마감이니 시각을 확인해 넣으면 정확합니다.';
    } else {
      head = ymd(end) + (t ? ' ' + hm(end) : '') + ' 전까지';
      note = '공식 안내에 몇 시간 전이라는 마감은 따로 없고, 다음 결제 전에 해지하면 됩니다. 결제 처리 시각을 알기 어려우니 <b>하루 전까지</b> 끝내는 것을 권해요.';
    }

    var html;
    if (passed) {
      html = '<div class="big" style="color:#c0392b">마감이 지났거나 오늘이 결제일이에요</div>' +
        '<div class="sub">계산상 마감: ' + head.replace(' 전까지', '') + '. 지금 바로 구독 화면에서 결제 여부를 확인하고, 아직이라면 해지하세요. 이미 결제됐다면 아래 환불 안내를 보세요.</div>';
    } else {
      html = '<div class="big" style="color:var(--good)">' + head + '</div>' +
        '<div class="sub">' + (left === 0 ? '<b>마감이 오늘입니다.</b> 지금 하세요.' : '마감일까지 ' + left + '일 남았어요.') + '</div>';
      var remind = addDays(dDay, -1);
      if (remind < today) remind = today;
      calInfo = { name: s.name, day: remind, deadline: head };
      $('sCal').hidden = false;
      $('sCal').textContent = '📅 ' + (remind.getMonth() + 1) + '월 ' + remind.getDate() + '일 알림 일정 받기 (.ics)';
    }
    out.innerHTML = html + '<div class="sub" style="margin-top:8px">' + note + '</div>' + info;
  }

  function downloadIcs() {
    if (!calInfo) return;
    var d = calInfo.day;
    var lines = [
      'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//teumsae//sub-cancel//KO', 'BEGIN:VEVENT',
      'UID:sub-cancel-' + Date.now() + '@jiseongjji.github.io',
      'DTSTAMP:' + new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, ''),
      'DTSTART;VALUE=DATE:' + stamp(d),
      'DTEND;VALUE=DATE:' + stamp(addDays(d, 1)),
      'SUMMARY:' + calInfo.name + ' 자동 갱신 해지하기',
      'DESCRIPTION:해지 마감 ' + calInfo.deadline,
      'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:구독 해지', 'TRIGGER:PT9H', 'END:VALARM',
      'END:VEVENT', 'END:VCALENDAR'
    ];
    var a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' }));
    a.download = 'cancel-reminder.ics';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
  }

  var q = new URLSearchParams(location.search).get('s');
  if (q && S[q]) $('sSvc').value = q;
  $('sDate').value = iso(addDays(new Date(), 7));
  ['sSvc', 'sDate', 'sTime', 'sTrial'].forEach(function (id) {
    $(id).addEventListener('input', calc);
    $(id).addEventListener('change', calc);
  });
  $('sCal').addEventListener('click', downloadIcs);
  calc();
})();
