(function () {
  var $ = function (id) { return document.getElementById(id); };
  // PlayStation 한국 PS Plus 페이지 가격 (2027-01-01 확인): 1·3·12개월
  var TIERS = {
    essential: { name: '에센셜', m1: 12000, m3: 31000, m12: 86400 },
    special: { name: '스페셜', m1: 18000, m3: 50500, m12: 145800 },
    premium: { name: '프리미엄', m1: 21000, m3: 59500, m12: 171000 }
  };

  function won(n) { return Math.round(n).toLocaleString('ko-KR') + '원'; }

  // 필요한 달 수를 채우는 가장 싼 이용권 묶음. 값이 같으면 더 긴 쪽.
  function cheapest(t, months) {
    var best = null;
    for (var a = 0; a <= Math.ceil(months / 12); a++) {
      for (var b = 0; b <= Math.ceil(months / 3); b++) {
        var c = Math.max(0, months - a * 12 - b * 3);
        var cost = a * t.m12 + b * t.m3 + c * t.m1;
        var cover = a * 12 + b * 3 + c;
        if (!best || cost < best.cost || (cost === best.cost && cover > best.cover)) {
          best = { a: a, b: b, c: c, cost: cost, cover: cover };
        }
      }
    }
    return best;
  }

  function combo(x) {
    var s = [];
    if (x.a) s.push('12개월권 ' + x.a + '개');
    if (x.b) s.push('3개월권 ' + x.b + '개');
    if (x.c) s.push('1개월권 ' + x.c + '개');
    return s.join(' + ');
  }

  function calc() {
    var key = $('tier').value;
    var months = Number($('months').value);
    var t = TIERS[key];
    var best = cheapest(t, months);
    var onlyMonthly = months * t.m1;

    var h = '<div class="big">' + won(best.cost) + '</div>' +
      '<div class="sub">' + t.name + ' · ' + combo(best) + '</div><ul>';
    h += '<li>쓰는 ' + months + '개월로 나누면 한 달 ' + won(best.cost / months) + '</li>';
    if (best.cover > months) {
      h += '<li>이 조합은 ' + best.cover + '개월치라 <b>' + (best.cover - months) + '개월이 남아요</b>. 그래도 딱 맞춰 사는 것보다 싸거나 같습니다.</li>';
    }
    if (onlyMonthly > best.cost) {
      h += '<li>1개월권만 ' + months + '번 살 때(' + won(onlyMonthly) + ')보다 ' + won(onlyMonthly - best.cost) + ' 아껴요</li>';
    }
    $('result').innerHTML = h + '</ul>';

    var rows = '';
    var base = cheapest(TIERS.essential, months).cost;
    Object.keys(TIERS).forEach(function (k) {
      var o = cheapest(TIERS[k], months);
      rows += '<tr' + (k === key ? ' class="best"' : '') + '><td>' + TIERS[k].name + '</td><td>' +
        won(o.cost) + '</td><td>' + (k === 'essential' ? '기준' : '+' + won(o.cost - base)) + '</td></tr>';
    });
    $('compare').innerHTML = rows;
  }

  $('tier').addEventListener('change', calc);
  $('months').addEventListener('change', calc);

  var opts = '';
  for (var i = 1; i <= 24; i++) {
    opts += '<option value="' + i + '"' + (i === 8 ? ' selected' : '') + '>' + i + '개월</option>';
  }
  $('months').innerHTML = opts;
  calc();
})();
