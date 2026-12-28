(function () {
  var $ = function (id) { return document.getElementById(id); };
  var DAY = 86400000;

  function won(n) { return Math.floor(n).toLocaleString('ko-KR') + '원'; }
  function num(v) {
    var s = String(v).replace(/[,\s원일]/g, '');
    return /^\d+$/.test(s) ? Number(s) : NaN;
  }
  function parseDate(v) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v);
    return m ? Date.UTC(+m[1], +m[2] - 1, +m[3]) : NaN;
  }
  function fmt(t) {
    var d = new Date(t);
    return d.getUTCFullYear() + '년 ' + (d.getUTCMonth() + 1) + '월 ' + d.getUTCDate() + '일';
  }
  function iso(d) {
    function p(n) { return (n < 10 ? '0' : '') + n; }
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
  }
  function err(msg) { return '<div class="err">' + msg + '</div>'; }
  function box(big, sub, items) {
    var h = '<div class="big">' + big + '</div><div class="sub">' + sub + '</div>';
    if (items && items.length) h += '<ul><li>' + items.join('</li><li>') + '</li></ul>';
    return h;
  }

  function calc() {
    var total = Number($('plan').value.split(',')[1]);
    var price = num($('price').value);
    var start = parseDate($('start').value);
    var cancel = parseDate($('cancel').value);
    var auto = $('buy').value === 'auto';
    var used = $('used').value === 'yes';
    var out = $('result');

    if (!(price > 0)) { out.innerHTML = err('낸 금액을 숫자로 넣어 주세요.'); return; }
    if (isNaN(start) || isNaN(cancel)) { out.innerHTML = err('이용 시작일과 신청일을 골라 주세요.'); return; }
    var passed = Math.round((cancel - start) / DAY);
    if (passed < 0) { out.innerHTML = err('신청일이 시작일보다 앞이에요. 아직 시작 전인 이용권은 고객지원에 문의하세요.'); return; }
    var left = total - passed;
    if (left <= 0) { out.innerHTML = box('이용 기간이 끝났어요', '시작일부터 ' + passed + '일이 지났습니다. 자동 갱신됐다면 갱신된 날짜를 시작일로 넣어 주세요.'); return; }

    if (!auto) {
      out.innerHTML = box('계산식이 공개돼 있지 않아요', '1회 구매한 이용권은 고객지원이 사용 여부와 남은 일수를 확인해 환불을 계산합니다.', [
        '시작일 기준 남은 일수: 약 ' + left + '일 / ' + total + '일',
        '참고로 남은 일수 비례만 하면 ' + won(price * left / total) + ' (실제 환급액이 아니라 어림값)'
      ]);
      return;
    }

    var deadline = start + 7 * DAY;
    if (!used && passed <= 7) {
      out.innerHTML = box('전액 ' + won(price) + ' 환급 대상', '7일 이내 미사용 청약 철회', [
        '마지막 날로 보는 날: ' + fmt(deadline) + ' (신청일 기준 ' + (7 - passed) + '일 남음)',
        '그 전에 서비스를 쓰면 전액 환급 대상에서 빠집니다.'
      ]);
      return;
    }

    if (total <= 31) {
      out.innerHTML = box('중도 해지 조항 대상이 아니에요', '중도 해지는 1개월을 초과하는 이용권에 적혀 있어요.', [
        used ? '이미 사용해서 7일 청약 철회 대상이 아닙니다.' : '7일이 지나 청약 철회 기간이 끝났습니다.',
        '사정이 있다면 고객지원에 문의해 보세요.'
      ]);
      return;
    }

    var first = price * 0.9 * left / total;
    var after = Math.max(0, price * left / total - price * 0.1);
    var lo = Math.floor(Math.min(first, after)), hi = Math.floor(Math.max(first, after));
    var items = [
      '사용 ' + passed + '일 / 남음 ' + left + '일 (전체 ' + total + '일)',
      '위약금(대금의 10%): ' + won(price * 0.1),
      '10%를 먼저 떼고 비례: ' + won(first),
      '비례한 뒤 10%를 뺌: ' + won(after),
      '한 달(30일) 더 미루면 대략 ' + won(price * Math.min(30, left) / total * 0.9) + '~' + won(price * Math.min(30, left) / total) + ' 줄어들 수 있어요'
    ];
    if (!used) items.push('7일이 지났지만 안 썼다면 그 점을 꼭 알리세요. 이 경우의 계산은 안내에 따로 없습니다.');
    out.innerHTML = box('약 ' + (lo === hi ? won(lo) : won(lo) + ' ~ ' + won(hi)), '중도 해지 환급 예상액 (어림)', items);
  }

  function swap() {
    var rate = Number($('now').value);
    var days = num($('days').value);
    var out = $('swap');
    if (!(days >= 0 && days <= 1095)) { out.innerHTML = err('남은 일수를 0~1,095 사이 숫자로 넣어 주세요.'); return; }
    out.innerHTML = box(won(days * rate) + ' 할인', '남은 ' + days + '일 × ' + rate + '원. 전환하면 기존 남은 기간은 0일이 됩니다.');
  }

  $('plan').addEventListener('change', function () {
    $('price').value = this.value.split(',')[0];
    calc();
  });
  ['price', 'buy', 'start', 'cancel', 'used'].forEach(function (id) {
    $(id).addEventListener('input', calc);
    $(id).addEventListener('change', calc);
  });
  ['now', 'days'].forEach(function (id) {
    $(id).addEventListener('input', swap);
    $(id).addEventListener('change', swap);
  });

  var today = new Date();
  $('cancel').value = iso(today);
  $('start').value = iso(new Date(today.getFullYear(), today.getMonth(), today.getDate() - 100));
  calc();
  swap();
})();
