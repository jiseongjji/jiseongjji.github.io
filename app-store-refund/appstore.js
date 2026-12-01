(function () {
  'use strict';

  var H = 3600000, D = 24 * H;
  function $(id) { return document.getElementById(id); }
  function pad(n) { return String(n).padStart(2, '0'); }
  function local(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + 'T' + pad(d.getHours()) + ':' + pad(d.getMinutes()); }
  function when(d) { return d.getFullYear() + '년 ' + (d.getMonth() + 1) + '월 ' + d.getDate() + '일 ' + pad(d.getHours()) + ':' + pad(d.getMinutes()); }
  function left(ms) {
    var h = Math.floor(ms / H), m = Math.floor((ms % H) / 60000);
    if (h >= 48) return Math.floor(h / 24) + '일 ' + (h % 24) + '시간';
    return (h ? h + '시간 ' : '') + m + '분';
  }
  var HOW = '<li>신청: reportaproblem.apple.com › 환불 요청 › 사유 선택 › 항목 선택 › 제출</li>';

  function layout() {
    var trial = $('aType').value === 'trial';
    $('aWhenL').textContent = trial ? '무료 체험 종료 일시' : '결제 일시';
    $('aHint').textContent = trial
      ? '설정 › 내 이름 › 구독에서 해당 구독을 누르면 체험 종료일이 보입니다'
      : '결제 확인 이메일(“Apple 영수증”)이나 설정 › 내 이름 › 미디어 및 구입 항목 › 구입 내역';
  }

  function calc() {
    var type = $('aType').value, out = $('aResult');
    var v = $('aWhen').value;
    if (!v) { out.innerHTML = '<div class="err">일시를 넣어 주세요.</div>'; return; }
    var t = new Date(v), now = new Date(), html;

    if (type === 'trial') {
      var by = new Date(t.getTime() - 24 * H), rem = by - now;
      if (t <= now) html = '<div class="big">체험이 이미 끝났어요</div><div class="sub">유료로 전환됐다면 지금 해지해 다음 결제를 막고, 구독 결제 후 7일 안이면 “구독 결제 환불”로 다시 확인해 보세요.</div>';
      else if (rem > 0) html = '<div class="big" style="color:var(--good)">' + when(by) + '까지 해지</div><ul><li>남은 시간: <b>' + left(rem) + '</b></li><li>체험 종료 24시간 전까지 해지해야 결제되지 않아요.</li><li>해지: 설정 › 내 이름 › 구독 › 해당 구독 › 구독 취소</li></ul>';
      else html = '<div class="big">해지 권장 시각이 지났어요</div><div class="sub">체험 종료까지 ' + left(t - now) + ' 남았지만, 애플은 종료 24시간 전까지 해지하라고 안내합니다. 지금이라도 바로 해지하고, 결제되면 7일 안에 환불을 요청하세요.</div>';
      out.innerHTML = html; return;
    }
    if (t > now) { out.innerHTML = '<div class="err">결제 일시가 지금보다 뒤예요.</div>'; return; }

    var end = new Date(t.getTime() + 7 * D), r = end - now;
    if (r > 0) {
      html = '<div class="big" style="color:var(--good)">7일 기준 안이에요</div><ul>' +
        '<li>기준 마감: ' + when(end) + ' · <b>' + left(r) + ' 남음</b></li>' + HOW +
        (type === 'sub'
          ? '<li>이미 이용한 기간만큼은 일할 계산해서 빠지고 환불됩니다. 다음 결제를 막으려면 따로 해지도 하세요.</li>'
          : '<li>이미 사용한 아이템·재화는 디지털 콘텐츠라 거절될 수 있어요. 쓰지 않았다면 빨리 신청하세요.</li>') +
        '</ul>';
    } else {
      html = '<div class="big">약관상 7일 기준은 지났어요</div><div class="sub">기준 마감은 ' + when(end) + '이었습니다. 다만 reportaproblem의 환불 요청에는 공식적으로 정해진 기한이 없어서, 결제 오류나 미전달 같은 사유가 있다면 신청은 해 볼 수 있어요. 승인 여부는 애플이 결정합니다.</div><ul>' + HOW + '</ul>';
    }
    out.innerHTML = html;
  }

  $('aWhen').value = local(new Date(Date.now() - 2 * D));
  $('aType').addEventListener('change', function () {
    layout();
    $('aWhen').value = local(new Date(Date.now() + ($('aType').value === 'trial' ? 3 * D : -2 * D)));
    calc();
  });
  $('aWhen').addEventListener('input', calc);
  layout(); calc();
  setInterval(calc, 60000);
})();
