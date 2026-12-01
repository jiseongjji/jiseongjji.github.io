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
  function ymd(d) { return d.getFullYear() + '년 ' + (d.getMonth() + 1) + '월 ' + d.getDate() + '일'; }
  function iso(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function hm(min) { var h = Math.floor(min / 60), m = Math.round(min % 60); return (h ? h + '시간 ' : '') + m + '분'; }

  // 항목별 설정: days(기간), hours(48시간형), play(2시간 조건), used(사용 체크 문구), from(기준일 라벨)
  var RULES = {
    game:   { days: 14, play: true, from: '구매일' },
    pre:    { days: 14, play: true, from: '구매일', pre: true, playLabel: '플레이 시간 (얼리·어드밴스 액세스 포함, 베타 제외)' },
    dlc:    { days: 14, play: true, from: 'DLC 구매일', used: 'DLC를 사용·소모·변경했다', playLabel: 'DLC 구매 후 본편 플레이 시간' },
    gift:   { days: 14, play: true, from: '선물 구매일', note: '받은 선물은 받은 사람이 환불을 신청해야 하고, 돈은 보낸 사람에게 돌아갑니다.' },
    bundle: { days: 14, play: true, from: '구매일', used: '번들 안의 항목을 남에게 넘겼다', playLabel: '번들 안 게임들의 플레이 시간 합계' },
    valveItem: { hours: 48, from: '구매일', used: '아이템을 사용·소모·변경·교환했다' },
    item:   { optIn: true },
    sub:    { hours: 48, from: '결제(갱신)일', used: '이번 결제 기간에 구독 게임을 하거나 혜택을 썼다' },
    wallet: { days: 14, from: '충전일', used: '충전한 금액을 조금이라도 썼다' },
    hw:     { days: 14, from: '받은 날', used: '새것이 아닌 상태다(개조·파손 등)', note: '신청 후 14일 안에 기기를 돌려보내야 하고, 반품 배송비는 구매자 부담입니다.' },
    video:  { never: '동영상(영화·시리즈·강좌)은 환불 대상이 아닙니다. 환불 가능한 상품과 함께 묶인 번들로 샀다면 예외예요.' },
    key:    { never: '스팀 밖(다른 쇼핑몰 등)에서 산 게임 키나 스팀 지갑 카드는 스팀에서 환불하지 않습니다. 구매한 곳에 문의하세요.' }
  };

  function setVis(id, on) { $(id).style.display = on ? '' : 'none'; }

  function layout() {
    var r = RULES[$('sType').value];
    var dated = !!(r.days || r.hours);
    setVis('fDate', dated);
    setVis('fRel', !!r.pre);
    setVis('fPlay', !!r.play);
    setVis('fChecks', dated);
    setVis('cUsedL', !!r.used);
    setVis('cVacL', !!r.play);
    setVis('cNrL', $('sType').value === 'dlc' || $('sType').value === 'bundle');
    if (r.used) $('cUsedT').textContent = r.used;
    $('sDateLabel').textContent = r.from || '구매일';
    $('sPlayLabel').textContent = r.playLabel || '플레이 시간';
    $('sH').closest('.row').style.gridTemplateColumns = '1fr 1fr';
  }

  function calc() {
    var key = $('sType').value, r = RULES[key];
    var out = $('sResult');
    if (r.never) { out.innerHTML = '<div class="big">환불 대상 아님</div><div class="sub">' + r.never + '</div>'; return; }
    if (r.optIn) {
      out.innerHTML = '<div class="big">개발사가 허용한 경우에만</div><div class="sub">다른 회사 게임의 인게임 아이템은 개발사가 환불을 허용했을 때만 가능하고, 결제 화면에 환불 가능 여부가 표시됩니다. 표시가 없었다면 스팀에서는 환불되지 않아요.</div>';
      return;
    }
    var t = today();
    var start = parseDate($('sDate').value);
    if (!start) { out.innerHTML = '<div class="err">' + (r.from || '구매일') + '을 넣어 주세요.</div>'; return; }
    if (start > t) { out.innerHTML = '<div class="err">날짜가 오늘보다 뒤예요. 다시 확인해 주세요.</div>'; return; }

    var reasons = [], info = [];
    var deadline = null, left = null;

    if (r.pre) {
      var rel = parseDate($('sRel').value);
      if (!rel || rel > t) {
        info.push('아직 출시 전이라 <b>언제든</b> 환불할 수 있어요(출시 전에 플레이할 수 없는 예약 구매 기준). 출시일부터 14일·2시간 기준이 새로 시작됩니다.');
      } else {
        start = rel > start ? rel : start;
        info.push('출시일(' + ymd(rel) + ')부터 14일을 셉니다.');
      }
      if (!rel || rel > t) deadline = 'open';
    }

    if (deadline !== 'open') {
      if (r.days) {
        deadline = addDays(start, r.days);
        left = Math.round((deadline - t) / DAY);
        if (left < 0) reasons.push(r.from + '부터 ' + r.days + '일이 지났어요 (마감 ' + ymd(deadline) + ').');
      } else if (r.hours) {
        deadline = addDays(start, 2);
        left = Math.round((deadline - t) / DAY);
        if (left < 0) reasons.push(r.from + '부터 48시간이 지났어요.');
      }
    }

    var playMin = num($('sH').value) * 60 + num($('sM').value);
    if (r.play && playMin >= 120) reasons.push('플레이 시간이 ' + hm(playMin) + '이라 2시간을 넘었어요.');
    if (r.used && $('cUsed').checked) reasons.push('“' + r.used + '”에 체크했어요. 이 경우 환불 조건을 벗어납니다.');
    if (r.play && $('cVac').checked) reasons.push('VAC 밴을 받은 게임은 환불받을 권리가 사라집니다.');
    if ($('cNr').checked && $('cNrL').style.display !== 'none') reasons.push('상점에 “환불 불가”로 표시된 상품이에요.');

    var html;
    if (reasons.length) {
      html = '<div class="big">정책상 환불 대상 아님</div><ul>' + reasons.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' +
        '<div class="sub" style="margin-top:8px">실행이 안 되거나 결함이 있는 등 사정이 있다면 기준 밖이라도 신청은 해 볼 수 있어요. 스팀이 검토는 합니다.</div>';
    } else {
      html = '<div class="big" style="color:var(--good)">지금 환불 가능해요</div><ul>';
      if (deadline === 'open') html += '<li>마감: 출시 후 14일까지</li>';
      else if (r.hours) html += '<li>마감: ' + ymd(deadline) + ' 무렵 (구매 시각부터 48시간)</li>';
      else html += '<li>마감: ' + ymd(deadline) + ' 무렵 · ' + (left === 0 ? '<b>오늘이 마지막 날일 수 있어요</b>' : left + '일 남음') + '</li>';
      if (r.play) html += '<li>남은 플레이 시간: ' + hm(120 - playMin) + ' (2시간 기준)</li>';
      html += '</ul>';
      if (left !== null && left <= 2) html += '<div class="sub" style="margin-top:8px">마감이 가까워요. 실제 마감 시각은 구매 시각에 따라 달라지니 오늘 신청하세요.</div>';
    }
    if (info.length) html += '<div class="sub" style="margin-top:8px">' + info.join(' ') + '</div>';
    if (r.note) html += '<div class="sub" style="margin-top:8px">' + r.note + '</div>';
    out.innerHTML = html;
  }

  $('sDate').value = iso(addDays(today(), -3));
  $('sType').addEventListener('change', function () { layout(); calc(); });
  ['sDate', 'sRel', 'sH', 'sM'].forEach(function (id) { $(id).addEventListener('input', calc); });
  ['cUsed', 'cVac', 'cNr'].forEach(function (id) { $(id).addEventListener('change', calc); });
  layout(); calc();
})();
