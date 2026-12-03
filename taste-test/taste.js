/* 식성 프로필 테스트 – 브라우저 안에서만 계산, 저장·전송 없음 */
(function () {
  'use strict';

  // 선호도 축(높을수록 좋아함)과 혐오도 축(높을수록 피함)
  var LIKES = [
    { k: 'bitter', name: '쓴맛', ex: '커피·다크초콜릿' },
    { k: 'spicy', name: '매운맛', ex: '청양고추·마라' },
    { k: 'sour', name: '신맛', ex: '식초·레몬' },
    { k: 'herb', name: '향 강한 채소', ex: '고수·깻잎·미나리' },
    { k: 'ferment', name: '발효·숙성 풍미', ex: '청국장·홍어·블루치즈' },
    { k: 'rich', name: '기름지고 고소한 맛', ex: '비계·버터·크림' }
  ];
  var DISLIKES = [
    { k: 'offal', name: '내장·부속 부위', ex: '간·허파·염통' },
    { k: 'seafood', name: '날 해산물의 비린 맛', ex: '굴·멍게·회' },
    { k: 'mushroom', name: '버섯 특유의 향', ex: '표고·송이' },
    { k: 'texture', name: '물컹·미끈한 식감', ex: '묵·가지·마' }
  ];
  var LIKE_LABEL = ['거의 없음', '낮은 선호', '보통', '높은 선호', '매우 높은 선호'];
  var DIS_LABEL = ['거의 없음', '낮음', '보통', '높음', '극도로 높음'];

  // 질문마다 한 축을 잰다. 답의 순서(0~4)가 그 축의 점수.
  var QUESTIONS = [
    { dim: 'bitter', q: '카페에서 늘 시키는 음료는?', a: [
      '딸기라떼, 초코처럼 달달한 음료', '바닐라라떼처럼 커피 맛은 살짝만', '카페라떼', '아메리카노', '에스프레소, 아니면 카카오 86% 초콜릿을 곁들여서'] },
    { dim: 'spicy', q: '떡볶이집 맵기 단계를 고른다면?', a: [
      '순한맛, 아니면 짜장떡볶이', '보통맛', '매운맛', '아주 매운맛', '제일 매운 단계에 청양고추 추가'] },
    { dim: 'sour', q: '물냉면이 나왔다. 식초는?', a: [
      '안 넣는다. 신 건 별로', '한 바퀴만', '두세 바퀴', '넉넉히. 레몬즙 들어간 음식도 좋아한다', '거의 들이붓는다. 레몬 조각도 그냥 씹어 먹을 수 있다'] },
    { dim: 'herb', q: '쌀국수 위에 고수가 수북하게 올라왔다.', a: [
      '전부 건져 낸다. 비누 맛이 난다', '건져 내고 참으며 먹는다', '그냥 같이 먹는다', '좋다. 깻잎, 미나리도 듬뿍', '“고수 추가요!”'] },
    { dim: 'ferment', q: '청국장, 묵은지, 블루치즈, 홍어 중에 먹을 수 있는 건?', a: [
      '하나도 못 먹겠다. 냄새부터 힘들다', '묵은지 정도는 괜찮다', '청국장, 묵은지는 좋아한다', '블루치즈나 낫토도 괜찮다', '홍어삼합까지 즐긴다'] },
    { dim: 'rich', q: '삼겹살 비계, 크림 파스타 같은 기름진 맛은?', a: [
      '느끼해서 한두 입이면 끝', '김치랑 같이 먹으면 조금은', '적당히 좋아한다', '비계가 제일 맛있는 부분이다', '버터 한 숟가락 더, 마요네즈도 추가'] },
    { dim: 'offal', q: '순대를 시켰더니 간, 허파, 염통이 같이 나왔다.', a: [
      '내장부터 집어 먹는다', '간은 좋아한다', '주면 먹고, 없어도 그만', '순대만 골라 먹는다', '내장이 담긴 접시도 치워 줬으면'] },
    { dim: 'seafood', q: '굴, 멍게, 생선회 같은 날 해산물은?', a: [
      '없어서 못 먹는다', '회는 좋은데 멍게는 글쎄', '익힌 해산물이면 괜찮다', '해물탕 국물 정도까지만', '비린내 때문에 근처도 싫다'] },
    { dim: 'mushroom', q: '잡채에 표고버섯이 잔뜩 들어 있다.', a: [
      '버섯부터 골라 먹는다', '신경 안 쓰고 먹는다', '향이 센 버섯은 조금 부담', '버섯만 쏙쏙 골라낸다', '버섯 향이 밴 당면도 못 먹겠다'] },
    { dim: 'texture', q: '도토리묵, 가지볶음, 마처럼 물컹하거나 미끈한 식감은?', a: [
      '탱글하고 부드러워서 좋다', '딱히 상관없다', '가지는 좀 별로', '씹는 순간 뱉고 싶어진다', '생각만 해도 소름'] }
  ];

  var TYPES = {
    adventurer: {
      emoji: '🧭', name: '모험가 입맛', tag: '폭넓은 수용 · 낮은 혐오',
      desc: '처음 보는 메뉴가 있으면 일단 시켜 보는 사람. 해외여행에서 길거리 음식부터 찾고, 친구들이 “이거 먹을 수 있어?” 하고 내미는 음식도 웬만하면 받아먹어요. 가리는 게 거의 없어서 회식 메뉴 정할 때 가장 편한 사람이기도 합니다.',
      meal: '메뉴 고르기를 맡기면 새로운 맛집을 잔뜩 알게 돼요. 다만 같이 가는 사람이 순한 입맛이라면, 한 메뉴는 무난한 걸로 섞어 주세요.'
    },
    selective: {
      emoji: '🎯', name: '확실한 취향파', tag: '폭넓은 수용 · 선택적 혐오',
      desc: '맵고 쓰고 진한 맛까지 두루 즐기지만, 못 먹는 건 딱 정해져 있는 사람. “이건 좋고, 저건 절대 안 돼”가 분명해서 같이 밥 먹는 사람도 금방 파악해요. 입맛이 까다로운 게 아니라 기준이 뚜렷한 쪽입니다.',
      meal: '함께 밥 먹을 때는 이 사람이 피하는 한두 가지만 기억하면 돼요. 그것만 빼면 어디든 따라가는 든든한 식사 메이트.'
    },
    mild: {
      emoji: '🍚', name: '순한 맛 지킴이', tag: '순하고 익숙한 음식 선호',
      desc: '흔히 “초딩 입맛”이라 놀림받지만, 사실은 익숙하고 편안한 맛을 아는 사람. 아주 맵거나 쓰거나 향이 센 음식보다 돈가스, 볶음밥, 김치찌개처럼 검증된 메뉴가 좋아요. 그래도 딱히 못 먹는 건 적어서 어디 가도 무난하게 한 끼를 해결합니다.',
      meal: '매운 집에 갈 때는 순한 맛 메뉴가 있는지 한 번만 확인해 주세요. 그거면 충분히 즐겁게 먹는 사람이에요.'
    },
    picky: {
      emoji: '🔍', name: '깐깐한 입맛', tag: '제한적 수용 · 강한 편식',
      desc: '좋아하는 맛은 좁고, 싫은 건 확실한 사람. 처음 가는 식당보다 늘 가던 단골집이 편하고, 메뉴판에서 먹을 수 있는 걸 먼저 걸러 내는 게 습관이에요. 대신 좋아하는 음식은 누구보다 정확하게 맛을 구별합니다.',
      meal: '같이 메뉴를 정할 때 “못 먹는 거 있어?”를 먼저 물어봐 주면 고마워해요. 단골집 추천은 이 사람에게 물어보세요.'
    }
  };

  // answers: 0~4 숫자 10개 → 프로필
  function profile(answers) {
    var v = {};
    QUESTIONS.forEach(function (q, i) { v[q.dim] = answers[i]; });
    var likeSum = 0;
    LIKES.forEach(function (d) { likeSum += v[d.k]; });
    var dis = DISLIKES.map(function (d) { return v[d.k]; }).sort(function (a, b) { return b - a; });
    var wide = likeSum >= 12;          // 선호 평균이 '보통' 이상
    var strong = dis[1] >= 3;          // '높음' 이상으로 피하는 게 두 종류 이상
    var type = wide ? (strong ? 'selective' : 'adventurer') : (strong ? 'picky' : 'mild');
    // 그래프 좌표(0~1). 사분면 경계가 가운데에 오도록 나눠서 배치
    var x = wide ? 0.55 + (likeSum - 12) / 12 * 0.37 : 0.08 + likeSum / 11 * 0.37;
    var s = dis[0] + dis[1];
    var y = strong ? 0.6 + (s - 6) / 2 * 0.3 : 0.08 + s / 6 * 0.37;
    return { v: v, likeSum: likeSum, type: type, x: x, y: y };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { QUESTIONS: QUESTIONS, profile: profile, TYPES: TYPES };
    return;
  }

  function $(id) { return document.getElementById(id); }
  var answers = [];

  function show(id) {
    ['start', 'quiz', 'result'].forEach(function (s) { $(s).hidden = s !== id; });
  }

  function renderQuestion() {
    var i = answers.length;
    var q = QUESTIONS[i];
    $('bar').style.width = (i / QUESTIONS.length * 100) + '%';
    $('qCount').textContent = (i + 1) + ' / ' + QUESTIONS.length;
    $('qText').textContent = q.q;
    var box = $('qOpts');
    box.innerHTML = '';
    q.a.forEach(function (text, j) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = text;
      b.addEventListener('click', function () { choose(j); });
      box.appendChild(b);
    });
    $('backBtn').style.visibility = i === 0 ? 'hidden' : 'visible';
  }

  function choose(j) {
    answers.push(j);
    if (answers.length < QUESTIONS.length) renderQuestion();
    else renderResult(answers.slice(), true);
  }

  function barRow(d, val, labels, cls) {
    var cells = '';
    for (var i = 0; i < 5; i++) cells += '<span' + (i <= val ? ' class="on"' : '') + '></span>';
    return '<div class="tp-row ' + cls + '">' +
      '<div class="tp-head"><span>' + d.name + ' <small>' + d.ex + '</small></span><b>' + labels[val] + '</b></div>' +
      '<div class="tp-cells" role="img" aria-label="' + d.name + ' ' + labels[val] + ' (5단계 중 ' + (val + 1) + ')">' + cells + '</div></div>';
  }

  function quadrantSvg(p) {
    // 그림 영역: x 40~310, y 10~250
    var X0 = 40, X1 = 310, Y0 = 10, Y1 = 250;
    var cx = X0 + p.x * (X1 - X0), cy = Y1 - p.y * (Y1 - Y0);
    var mx = (X0 + X1) / 2, my = (Y0 + Y1) / 2;
    var q = { picky: [X0, Y0], selective: [mx, Y0], mild: [X0, my], adventurer: [mx, my] }[p.type];
    // 점이 있는 칸은 글자를 점 반대쪽(위/아래)으로 옮겨 겹치지 않게
    function lbl(key, x, top, a, b) {
      var y = top + 40;
      if (key === p.type) y = cy < top + 60 ? top + 85 : top + 28;
      return '<text x="' + x + '" y="' + y + '" class="tq-t">' + a + '</text><text x="' + x + '" y="' + (y + 17) + '" class="tq-t">' + b + '</text>';
    }
    return '<svg class="tq" viewBox="0 0 320 300" role="img" aria-label="입맛 사분면 그래프: ' + TYPES[p.type].name + ' 영역에 위치">' +
      '<rect x="' + q[0] + '" y="' + q[1] + '" width="' + (mx - X0) + '" height="' + (my - Y0) + '" class="tq-hl"/>' +
      '<line x1="' + mx + '" y1="' + Y0 + '" x2="' + mx + '" y2="' + Y1 + '" class="tq-dash"/>' +
      '<line x1="' + X0 + '" y1="' + my + '" x2="' + X1 + '" y2="' + my + '" class="tq-dash"/>' +
      '<polyline points="' + X0 + ',' + Y0 + ' ' + X0 + ',' + Y1 + ' ' + X1 + ',' + Y1 + '" class="tq-axis"/>' +
      lbl('picky', (X0 + mx) / 2, Y0, '제한적 수용', '강한 편식') +
      lbl('selective', (mx + X1) / 2, Y0, '폭넓은 수용', '선택적 혐오') +
      lbl('mild', (X0 + mx) / 2, my, '순하고 익숙한', '음식 선호') +
      lbl('adventurer', (mx + X1) / 2, my, '폭넓은 수용', '낮은 혐오') +
      '<circle cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="15" class="tq-halo"/>' +
      '<circle cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="7" class="tq-dot"/>' +
      '<text x="' + X0 + '" y="268" class="tq-s" text-anchor="start">낮음</text>' +
      '<text x="' + X1 + '" y="268" class="tq-s" text-anchor="end">높음</text>' +
      '<text x="' + mx + '" y="292" class="tq-a">다양한 풍미에 대한 수용성 →</text>' +
      '<text x="14" y="' + my + '" class="tq-a" transform="rotate(-90 14 ' + my + ')">특정 음식 혐오 강도 →</text>' +
      '</svg>';
  }

  function topOf(list, v, highest) {
    var best = null;
    list.forEach(function (d) { if (best === null || v[d.k] > v[best.k]) best = d; });
    return v[best.k] >= highest ? best : null;
  }

  function renderResult(ans, mine) {
    var p = profile(ans);
    var t = TYPES[p.type];
    var code = ans.join('');
    var shareUrl = location.origin + location.pathname + '?a=' + code;
    var fav = topOf(LIKES, p.v, 3), avoid = topOf(DISLIKES, p.v, 3);

    var likes = LIKES.map(function (d) { return barRow(d, p.v[d.k], LIKE_LABEL, 'tp-like'); }).join('');
    var dislikes = DISLIKES.map(function (d) { return barRow(d, p.v[d.k], DIS_LABEL, 'tp-dis'); }).join('');

    $('result').innerHTML =
      '<div class="sub">' + (mine ? '내 입맛 유형은' : '친구가 공유한 식성 프로필') + '</div>' +
      '<div class="result-emoji" aria-hidden="true">' + t.emoji + '</div>' +
      '<div class="result-name">' + t.name + '</div>' +
      '<div class="result-tag">' + t.tag + '</div>' +
      '<p>' + t.desc + '</p>' +
      '<div class="result"><ul style="margin:0">' +
        '<li>가장 끌리는 맛: <strong>' + (fav ? fav.name : '딱히 없음 – 무난한 맛이 최고') + '</strong></li>' +
        '<li>가장 피하는 것: <strong>' + (avoid ? avoid.name : '딱히 없음 – 대부분 잘 먹어요') + '</strong></li>' +
      '</ul></div>' +
      '<h3>입맛 지도</h3>' + quadrantSvg(p) +
      '<h3>항목별 프로필</h3>' +
      '<div class="tp-box"><div class="tp-title">감각적 선호도</div>' + likes +
      '<hr><div class="tp-title">감각적 혐오도</div>' + dislikes + '</div>' +
      '<h3>🍽️ 이 사람과 밥 먹을 때</h3><p>' + t.meal + '</p>' +
      '<div class="btn-row">' +
        '<button class="btn btn-primary" id="shareBtn">결과 공유하기</button>' +
        '<button class="btn" id="retryBtn">' + (mine ? '다시 하기' : '나도 테스트하기') + '</button>' +
      '</div>' +
      '<div class="sub" id="shareMsg" style="margin-top:8px"></div>';
    show('result');
    $('bar').style.width = '100%';

    $('shareBtn').addEventListener('click', function () {
      var text = '내 입맛은 ' + t.emoji + ' ' + t.name + '! 막대 그래프로 비교해 보자. 너는 어떤 입맛이야?';
      if (navigator.share) {
        navigator.share({ title: '식성 프로필 테스트', text: text, url: shareUrl }).catch(function () {});
      } else if (navigator.clipboard) {
        navigator.clipboard.writeText(text + ' ' + shareUrl).then(function () {
          $('shareMsg').textContent = '결과 링크를 복사했어요. 친구에게 붙여 넣어 보내세요!';
        }, function () { $('shareMsg').textContent = shareUrl; });
      } else {
        $('shareMsg').textContent = shareUrl;
      }
    });
    $('retryBtn').addEventListener('click', function () {
      answers = [];
      try { history.replaceState(null, '', location.pathname); } catch (e) {}
      show('quiz');
      renderQuestion();
    });
    if (mine) { try { history.replaceState(null, '', '?a=' + code); } catch (e) {} }
    $('app').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  $('startBtn').addEventListener('click', function () {
    answers = [];
    show('quiz');
    renderQuestion();
  });
  $('backBtn').addEventListener('click', function () {
    if (answers.length) { answers.pop(); renderQuestion(); }
  });

  var shared = new URLSearchParams(location.search).get('a');
  if (shared && /^[0-4]{10}$/.test(shared)) {
    renderResult(shared.split('').map(Number), false);
  }
})();
