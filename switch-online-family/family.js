(function () {
  var $ = function (id) { return document.getElementById(id); };
  // 한국닌텐도 요금 플랜 (2026-12-30 확인)
  var P = { month: 5900, solo: 24900, soloPack: 49900, family: 47900, familyPack: 84900 };

  function won(n) { return Math.ceil(n).toLocaleString('ko-KR') + '원'; }

  // 성인 n명 중 k명이 추가 팩을 원할 때 가능한 조합
  function options(n, k) {
    var rest = n - k;
    var list = [{
      name: '모두 개인 플랜',
      total: k * P.soloPack + rest * P.solo,
      share: k && rest ? '추가 팩 ' + won(P.soloPack) + ' / 기본 ' + won(P.solo) : won(k ? P.soloPack : P.solo)
    }];
    if (k === 0) {
      list.push({ name: '패밀리 플랜 (기본)', total: P.family, share: won(P.family / n) });
    }
    list.push({ name: '패밀리 플랜 + 추가 팩', total: P.familyPack, share: won(P.familyPack / n) });
    if (k > 0 && rest >= 2) {
      list.push({
        name: '기본 ' + rest + '명은 패밀리, 추가 팩 ' + k + '명은 패밀리 밖에서 개인',
        total: P.family + k * P.soloPack,
        share: '추가 팩 ' + won(P.soloPack) + ' / 기본 ' + won(P.family / rest)
      });
    }
    return list.sort(function (a, b) { return a.total - b.total; });
  }

  function calc() {
    var n = Number($('people').value);
    var k = Number($('pack').value);
    var list = options(n, k);
    var best = list[0];
    var h = '<div class="big">' + best.name + ' · ' + won(best.total) + '</div>' +
      '<div class="sub">12개월 합계 · 1인당 ' + best.share + '</div>';
    var items = list.slice(1).map(function (o) {
      var d = o.total - best.total;
      return o.name + ': ' + won(o.total) + ' (' + (d ? won(d) + ' 더 냄' : '같은 값') + ')';
    });
    if (k === 0 && n > 1) items.push('추가 팩까지 다 같이 올리면 1인당 ' + won(P.familyPack / n));
    $('result').innerHTML = h + '<ul><li>' + items.join('</li><li>') + '</li></ul>';
  }

  function fillPack() {
    var n = Number($('people').value);
    var sel = $('pack');
    var keep = Math.min(Number(sel.value) || 0, n);
    var h = '';
    for (var i = 0; i <= n; i++) {
      h += '<option value="' + i + '">' + (i === 0 ? '아무도 없음' : i === n ? '전원 (' + i + '명)' : i + '명') + '</option>';
    }
    sel.innerHTML = h;
    sel.value = String(keep);
  }

  function monthly() {
    var m = Number($('months').value);
    var sum = m * P.month;
    var cheaper = sum < P.solo;
    $('monthly').innerHTML =
      '<div class="big">' + (cheaper ? '30일권 ' + m + '번' : '12개월권') + '</div>' +
      '<div class="sub">30일권 ' + m + '번 ' + won(sum) + ' vs 12개월권 ' + won(P.solo) +
      ' · ' + won(Math.abs(P.solo - sum)) + ' 차이</div>';
  }

  $('people').addEventListener('change', function () { fillPack(); calc(); });
  $('pack').addEventListener('change', calc);
  $('months').addEventListener('change', monthly);
  fillPack();
  calc();
  monthly();
})();
