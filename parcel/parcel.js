/* 택배 박스 크기·무게로 우체국 소포 요금 / EMS 부피중량 계산 – 브라우저 안에서만 계산 */
(function () {
  'use strict';

  // 우체국 창구소포 요금 단계 (parcel.epost.go.kr 요금안내, 2026-12-04 확인)
  // 단계마다 크기(세 변 합) 상한과 무게 상한. 크기와 무게 중 큰 단계 요금을 적용.
  var COUNTER = [
    { size: 80, kg: 3, reg: 4000, normal: 2700, jeju: 6500 },
    { size: 100, kg: 5, reg: 4500, normal: 3200, jeju: 7000 },
    { size: 100, kg: 7, reg: 5000, normal: 3700, jeju: 7500 },
    { size: 120, kg: 10, reg: 6000, normal: 4700, jeju: 8500 },
    { size: 120, kg: 15, reg: 7000, normal: 5700, jeju: 9500 },
    { size: 120, kg: 20, reg: 8000, normal: 6700, jeju: 10500 },
    { size: 120, kg: 25, reg: 11000, normal: 9700, jeju: 13500 },
    { size: 160, kg: 30, reg: 13000, normal: 11700, jeju: 15500 }
  ];
  // 방문접수(픽업) 요금
  var PICKUP = [
    { size: 80, kg: 5, fee: 5000, jeju: 7500 },
    { size: 100, kg: 10, fee: 8000, jeju: 10500 },
    { size: 120, kg: 20, fee: 10000, jeju: 12500 },
    { size: 160, kg: 30, fee: 14000, jeju: 16500 }
  ];
  var LIMIT = { minSum: 35, maxSum: 160, maxSide: 100, maxKg: 30 };
  var SPLIT_DISCOUNT = 3000; // 20kg 초과 소포를 각 10kg 초과 두 개로 나눠 접수 시
  var EMS_DIVISOR = 6000;

  // 크기만 볼 때 단계, 무게만 볼 때 단계 (가장 낮은 단계부터 처음 들어가는 칸)
  function sizeTier(table, sum) {
    for (var i = 0; i < table.length; i++) if (sum <= table[i].size) return i;
    return -1;
  }
  function kgTier(table, kg) {
    for (var i = 0; i < table.length; i++) if (kg <= table[i].kg) return i;
    return -1;
  }

  function quote(l, w, h, kg) {
    var sum = l + w + h, longest = Math.max(l, w, h);
    var problems = [];
    if (sum < LIMIT.minSum) problems.push('세 변의 합이 ' + sum + 'cm예요. 우체국 소포는 최소 ' + LIMIT.minSum + 'cm 이상이어야 해요. 조금 더 큰 상자나 봉투에 담아 주세요.');
    if (sum > LIMIT.maxSum) problems.push('세 변의 합이 ' + sum + 'cm로 최대 ' + LIMIT.maxSum + 'cm를 넘어요.');
    if (longest > LIMIT.maxSide) problems.push('가장 긴 변이 ' + longest + 'cm로, 한 변 최대 ' + LIMIT.maxSide + 'cm를 넘어요.');
    if (kg > LIMIT.maxKg) problems.push('무게가 ' + kg + 'kg로 최대 ' + LIMIT.maxKg + 'kg를 넘어요. 상자를 나눠 보내야 해요.');
    var r = { sum: sum, longest: longest, problems: problems };
    if (problems.length) return r;
    var s = sizeTier(COUNTER, sum), k = kgTier(COUNTER, kg);
    r.tier = Math.max(s, k);
    r.bySize = s > k;
    r.counter = COUNTER[r.tier];
    var ps = sizeTier(PICKUP, sum), pk = kgTier(PICKUP, kg);
    r.pickupTier = Math.max(ps, pk);
    r.pickup = PICKUP[r.pickupTier];
    r.pickupBySize = ps > pk;
    // 크기 때문에 단계가 올라갔다면, 세 변 합을 어디까지 줄이면 싸지는지
    if (r.bySize) {
      // 바로 아래 크기 경계(예: 120 → 100)로 줄였을 때 가장 가까운 절약
      for (var t = s - 1; t >= 0; t--) {
        var to = COUNTER[t].size;
        if (to >= sum) continue;
        var cand = Math.max(sizeTier(COUNTER, to), k);
        if (COUNTER[cand].reg < r.counter.reg) {
          r.shrink = { to: to, reg: COUNTER[cand].reg };
          break;
        }
      }
    }
    r.split = kg > 20;
    return r;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { quote: quote, COUNTER: COUNTER, PICKUP: PICKUP };
    return;
  }

  function $(id) { return document.getElementById(id); }
  function num(id) {
    var v = parseFloat(String($(id).value).replace(/,/g, ''));
    return isFinite(v) ? v : NaN;
  }
  function won(n) { return n.toLocaleString('ko-KR') + '원'; }
  function range(t, i) {
    // t: 'size' 또는 'kg', i: 단계 번호 → "80~100cm", "3kg 이하" 같은 구간 이름
    var key = t, unit = t === 'size' ? 'cm' : 'kg';
    var cur = COUNTER[i][key], prev = null;
    for (var j = i - 1; j >= 0; j--) if (COUNTER[j][key] < cur) { prev = COUNTER[j][key]; break; }
    return prev === null ? cur + unit + ' 이하' : prev + '~' + cur + unit;
  }

  function calcParcel() {
    var l = num('pL'), w = num('pW'), h = num('pH'), kg = num('pKg');
    var out = $('pResult');
    if ([l, w, h, kg].some(function (x) { return !(x > 0); })) {
      out.innerHTML = '<span class="err">가로·세로·높이와 무게를 0보다 큰 숫자로 넣어 주세요.</span>';
      return;
    }
    var r = quote(l, w, h, kg);
    var jeju = $('pJeju').checked;
    if (r.problems.length) {
      out.innerHTML = '<div class="sub">세 변의 합 ' + r.sum + 'cm · ' + kg + 'kg</div>' +
        '<div class="big">우체국 소포 접수 불가</div><ul>' +
        r.problems.map(function (p) { return '<li>' + p + '</li>'; }).join('') + '</ul>';
      return;
    }
    var c = r.counter, p = r.pickup;
    var s = sizeTier(COUNTER, r.sum), k = kgTier(COUNTER, kg);
    var html = '<div class="sub">세 변의 합 ' + r.sum + 'cm(' + range('size', s) + ' 구간) · 무게 ' + kg + 'kg(' + range('kg', k) + ' 구간)</div>' +
      '<div class="big">창구 등기소포 ' + won(jeju ? c.jeju : c.reg) + '</div>' +
      '<table style="margin-top:10px"><thead><tr><th style="text-align:left">접수 방식</th><th>요금</th></tr></thead><tbody>' +
      '<tr><td style="text-align:left">창구 등기소포 ' + (jeju ? '(제주→육지 익일)' : '(익일배달)') + '</td><td>' + won(jeju ? c.jeju : c.reg) + '</td></tr>' +
      (jeju ? '<tr><td style="text-align:left">창구 등기소포 (제주⇄육지 D+2일)</td><td>' + won(c.reg) + '</td></tr>' : '') +
      '<tr><td style="text-align:left">창구 일반소포 (D+3일, 분실 보상 없음)</td><td>' + won(c.normal) + '</td></tr>' +
      '<tr><td style="text-align:left">방문접수 ' + (jeju ? '(제주→육지 익일)' : '(익일배달)') + '</td><td>' + won(jeju ? p.jeju : p.fee) + '</td></tr>' +
      '</tbody></table><ul>';
    html += r.bySize
      ? '<li><strong>무게보다 상자 크기 때문에</strong> 요금 단계가 올라갔어요. 크기와 무게 중 높은 단계 요금을 받아요.</li>'
      : (s === k
        ? '<li>크기와 무게가 같은 단계라 그 단계 요금이 그대로 적용돼요.</li>'
        : '<li>무게 기준으로 요금 단계가 정해졌어요. 상자 크기는 여유가 있어서 줄여도 요금은 같아요.</li>');
    if (r.shrink) {
      html += '<li>세 변의 합을 <strong>' + r.shrink.to + 'cm 이하</strong>로 줄이면(지금보다 ' + (Math.round((r.sum - r.shrink.to) * 10) / 10) + 'cm) 창구 등기소포가 ' +
        won(r.shrink.reg) + '으로 내려가요. 더 작은 상자에 담거나 높이를 잘라 보세요.</li>';
    }
    if (r.split) {
      html += '<li>20kg을 넘는 소포는 상자 두 개(각 10kg 초과)로 나눠 같은 시각·같은 사람에게 보내면 분할 전 요금에서 ' + won(SPLIT_DISCOUNT) + ' 감액돼요.</li>';
    }
    html += '</ul>';
    out.innerHTML = html;
  }

  function calcEms() {
    var l = num('eL'), w = num('eW'), h = num('eH'), kg = num('eKg');
    var out = $('eResult');
    if ([l, w, h, kg].some(function (x) { return !(x > 0); })) {
      out.innerHTML = '<span class="err">가로·세로·높이와 실제 무게를 0보다 큰 숫자로 넣어 주세요.</span>';
      return;
    }
    var vol = l * w * h / EMS_DIVISOR;
    var applied = Math.max(vol, kg);
    var volStr = (Math.round(vol * 100) / 100).toLocaleString('ko-KR');
    out.innerHTML = '<div class="sub">' + l + ' × ' + w + ' × ' + h + ' ÷ ' + EMS_DIVISOR.toLocaleString('ko-KR') + ' = 부피중량 ' + volStr + 'kg</div>' +
      '<div class="big">요금 적용 무게 ' + (Math.round(applied * 100) / 100).toLocaleString('ko-KR') + 'kg</div><ul>' +
      (vol > kg
        ? '<li>실제 무게(' + kg + 'kg)보다 <strong>부피중량이 더 커서</strong> 부피중량으로 요금이 매겨져요. 상자를 줄이면 요금이 내려갈 수 있어요.</li>'
        : '<li>실제 무게가 부피중량보다 커서 실제 무게로 요금이 매겨져요.</li>') +
      '<li>EMS 요금표에서 이 무게가 들어가는 칸의 요금이 적용돼요. 나라별 최대 무게(20kg인 나라도 있음)와 최대 규격을 넘으면 보낼 수 없어요.</li></ul>';
  }

  ['pL', 'pW', 'pH', 'pKg'].forEach(function (id) { $(id).addEventListener('input', calcParcel); });
  $('pJeju').addEventListener('change', calcParcel);
  ['eL', 'eW', 'eH', 'eKg'].forEach(function (id) { $(id).addEventListener('input', calcEms); });

  document.querySelectorAll('.tabs button').forEach(function (b) {
    b.addEventListener('click', function () {
      var t = b.getAttribute('data-tab');
      document.querySelectorAll('.tabs button').forEach(function (x) { x.setAttribute('aria-selected', x === b ? 'true' : 'false'); });
      document.querySelectorAll('.panel').forEach(function (p) { p.hidden = p.getAttribute('data-panel') !== t; });
    });
  });

  calcParcel();
  calcEms();
})();
