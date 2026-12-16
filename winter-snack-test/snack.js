(function () {
  'use strict';

  // 세 가지 축: d(+ 한 가지를 깊게 / - 여러 가지를 두루), w(+ 사람과 함께 / - 혼자), p(+ 미리 챙김 / - 그때그때)
  var TYPES = {
    gogu: {
      sign: [1, 1, 1], emoji: '🍠', snack: '군고구마', type: '살뜰형',
      tag: '오래 공들여 챙기고, 기꺼이 나눠 주는 사람',
      persona: '한 번 마음을 쓰면 끝까지 가는 사람입니다. 약속이 생기면 장소와 시간을 미리 확인하고, 모임에서는 누가 뭘 못 먹는지까지 기억해 두죠. 그렇게 공들인 것을 혼자 갖지 않고 주변 사람과 나눌 때 가장 뿌듯해합니다. 주변에서는 “네가 있으면 일이 알아서 굴러간다”고 말해요.',
      shine: '여럿이 움직이는 일의 뒤를 챙겨야 할 때. 준비물 목록, 일정 공유, 마무리 정리처럼 눈에 띄지 않아도 꼭 필요한 일을 끝까지 해냅니다.',
      tired: '준비한 만큼 상대가 따라와 주지 않을 때, 혼자 모든 걸 떠안고 있다는 느낌이 들 때. 가끔은 “이건 못 하겠어”라고 말하는 연습이 필요해요.',
      why: '껍질을 벗기면 따뜻하고 달게 속이 차 있고, 한 봉지면 여럿이 나눠 먹기 좋은 군고구마처럼 든든하고 후해요.'
    },
    bung: {
      sign: [1, 1, -1], emoji: '🐟', snack: '붕어빵', type: '단골형',
      tag: '정해 둔 것에 정을 붙이고, 사람과 함께할 때 신나는 사람',
      persona: '마음에 든 것은 오래 두고 보는 사람입니다. 자주 가는 가게, 즐겨 만나는 사람, 꾸준히 하는 취미가 분명해요. 계획을 빡빡하게 세우기보다 “오늘 갈래?”로 시작하는 편이지만, 막상 가면 한 가지에 푹 빠져서 제일 오래 남아 있기도 합니다. 정이 많아서 같이 있으면 분위기가 따뜻해져요.',
      shine: '즉흥적으로 모인 자리를 오래 기억나게 만들 때. 별것 아닌 만남도 단골 이야기와 농담으로 특별하게 만드는 재주가 있어요.',
      tired: '미리 정해진 빡빡한 일정, 모르는 사람만 가득한 자리. 익숙한 사람과 익숙한 곳에서 에너지를 얻는 편이라 낯선 곳이 길어지면 지칩니다.',
      why: '길을 가다 따뜻한 냄새에 이끌려 서게 되고, 늘 가던 자리에서 여럿이 나눠 먹는 붕어빵처럼 정겹고 즉흥적이에요.'
    },
    gyul: {
      sign: [1, -1, 1], emoji: '🍊', snack: '귤 한 박스', type: '비축형',
      tag: '혼자서 차근차근 채워 두는 사람',
      persona: '하나를 정하면 조용히 깊이 파고드는 사람입니다. 필요한 것은 미리 사 두고, 계획은 눈에 띄지 않게 착착 진행해요. 혼자 있는 시간에서 에너지를 얻고, 그 시간에 쌓아 둔 것이 어느 순간 큰 실력이 되어 나타납니다. 말수는 적어도 “이 사람이 이걸 이렇게 잘 알았어?” 하는 반전이 있어요.',
      shine: '오래 걸리는 준비나 혼자 해야 하는 작업. 시험 준비, 자격증, 작품 하나 완성하기처럼 꾸준함이 필요한 일에서 진가가 나와요.',
      tired: '준비할 틈도 없이 갑자기 사람 앞에 나서야 할 때, 여러 사람의 의견을 한꺼번에 맞춰야 할 때. 혼자 정리할 시간이 꼭 필요해요.',
      why: '한 박스를 사 두면 겨우내 하나씩 꺼내 먹게 되는 귤처럼, 미리 채워 두고 조용히 오래 누리는 모습이 닮았어요.'
    },
    hoppang: {
      sign: [1, -1, -1], emoji: '🥟', snack: '편의점 호빵', type: '몰두형',
      tag: '필이 꽂히면 혼자서 끝까지 파고드는 사람',
      persona: '계획은 없지만 마음이 동하면 누구보다 깊이 빠져드는 사람입니다. 갑자기 한 가지에 꽂혀 며칠을 거기에만 쓰고, 그러다 훌쩍 다른 걸로 넘어가기도 해요. 누구와 함께하지 않아도 잘 지내고, 혼자 있는 시간에 가장 창의적입니다. 필요한 걸 그때그때 구해 쓰는 임기응변도 좋아요.',
      shine: '마감이 코앞인데 해결책이 막막한 순간. 필이 오는 순간의 집중력으로 짧은 시간에 결과를 내는 모습이 빛납니다.',
      tired: '꼼꼼한 사전 준비와 잦은 보고, 단체 일정을 오래 맞춰야 할 때. 몰입이 끊기는 환경이 이어지면 급격히 의욕이 떨어져요.',
      why: '생각나면 가까운 편의점에서 바로 데워 먹고, 한 입 베어 물면 그 순간에 푹 빠지는 호빵처럼 단순하고 몰입이 강해요.'
    },
    eomuk: {
      sign: [-1, 1, 1], emoji: '🍢', snack: '어묵 국물', type: '총무형',
      tag: '두루 살피고 미리 챙겨 모두를 따뜻하게 하는 사람',
      persona: '한 가지에 매이기보다 여러 일을 동시에 굴리는 데 능한 사람입니다. 모임이 생기면 자연스럽게 연락을 돌리고, 일정과 장소와 예산을 미리 정리해 두죠. 사람 사이를 오가며 분위기를 읽고, 누구 하나 소외되지 않게 챙깁니다. 한 사람 한 사람과 두루 지내서 인맥이 넓어요.',
      shine: '여러 사람과 여러 일정이 얽혀 있을 때. 흩어진 정보를 모으고 정리해서 모두가 같은 곳을 보게 만드는 역할을 도맡아요.',
      tired: '혼자 오래 몰두해야 하는 일, 아무도 확인해 주지 않는 일. 사람과 이어져 있는 느낌이 줄어들면 힘이 빠져요.',
      why: '추운 날 여럿에게 한 컵씩 건네기 좋고, 여러 꼬치를 한꺼번에 우려낸 국물처럼 모두의 몸을 데워 줘요.'
    },
    hotteok: {
      sign: [-1, 1, -1], emoji: '🥞', snack: '호떡', type: '분위기형',
      tag: '즉흥으로 판을 벌이고 모두를 신나게 하는 사람',
      persona: '“일단 만나자!”가 입에 붙은 사람입니다. 계획표 없이 움직여도 어디서든 금방 어울리고, 새로 만난 사람과도 금세 친해져요. 관심사가 넓어서 이것저것 맛보는 걸 즐기고, 지루한 자리를 순식간에 활기 있게 바꾸죠. 걱정이 있어도 사람들과 웃고 나면 가벼워집니다.',
      shine: '처음 보는 사람들이 어색하게 앉아 있는 자리. 가볍게 말을 걸어 분위기를 풀고, 즉석에서 할 거리를 만들어 내는 데 탁월해요.',
      tired: '혼자 오래 있어야 하는 날, 미리 정해진 일정만 반복되는 시기. 사람과 자극이 줄면 금방 심심해지고 처져요.',
      why: '줄 서서 먼저 받은 사람이 “조심해, 속이 뜨거워” 하고 건네고, 한입에 달콤한 속이 터지는 호떡처럼 즉흥적이고 반응이 확실해요.'
    },
    cocoa: {
      sign: [-1, -1, 1], emoji: '☕', snack: '핫초코', type: '차분형',
      tag: '혼자만의 시간을 미리 만들어 두고 가볍게 누리는 사람',
      persona: '이것저것 조금씩 해 보는 걸 좋아하지만, 그 시간은 혼자일 때가 편한 사람입니다. 일정은 가볍게 미리 정리해 두고, 쉬는 날에는 책 한 권, 영상 하나, 산책 조금처럼 여러 가지를 알맞게 섞어요. 하루를 내 속도로 설계하는 데 능해서 지쳐도 금방 회복합니다.',
      shine: '여러 가지 일을 혼자 균형 있게 굴려야 할 때. 일정과 휴식을 알맞게 섞는 감각 덕분에 오래 지치지 않고 이어 가요.',
      tired: '사람이 많은 자리가 연달아 이어지는 주간, 갑작스러운 변경이 연속될 때. 혼자 충전할 시간을 막지 말아 주세요.',
      why: '밤에 혼자 컵에 타서 천천히 마시는 핫초코처럼, 달콤하고 아늑한 나만의 시간을 미리 준비해 두는 모습이 닮았어요.'
    },
    walnut: {
      sign: [-1, -1, -1], emoji: '🌰', snack: '호두과자', type: '발걸음형',
      tag: '가볍게 걸으며 이것저것 즐기는 자유로운 사람',
      persona: '정해진 목적지 없이 걷다가 마음에 드는 곳에 들어가는 사람입니다. 혼자 다니는 것이 편하고, 계획이 없어서 오히려 뜻밖의 발견을 자주 해요. 한 가지에 오래 머물지 않아서 아는 것이 다양하고, 필요하면 그때그때 방법을 찾아냅니다. 어디에도 매이지 않는 가벼움이 매력이에요.',
      shine: '정답이 없는 상황, 계획이 틀어져서 다들 당황한 순간. 가볍게 방향을 바꿔 다른 길을 찾는 유연함이 힘이 됩니다.',
      tired: '꽉 짜인 일정과 오래 앉아 있어야 하는 자리, 계속 비교하고 보고해야 하는 환경. 숨 쉴 틈이 없으면 답답해해요.',
      why: '걸어가며 한 알씩 집어 먹기 좋고, 봉지째 들고 가볍게 즐기는 호두과자처럼 자유롭고 부담이 없어요.'
    }
  };
  var ORDER = ['gogu', 'bung', 'gyul', 'hoppang', 'eomuk', 'hotteok', 'cocoa', 'walnut'];

  // 질문마다 한 축만 잰다. 네 답의 점수는 +2, +1, -1, -2이고, 보기 순서는 섞어 두었다.
  var QUESTIONS = [
    { ax: 0, q: '쉬는 날 오후, 하고 싶은 게 세 가지 있다.', a: [
      ['하나를 정해서 해가 질 때까지 계속한다', 2],
      ['세 가지를 한 시간씩 맛보듯 돌아가며 한다', -2],
      ['하나를 하다가 질리면 다른 걸로 넘어간다', -1],
      ['하나를 주로 하고 짬짬이 다른 걸 곁들인다', 1]] },
    { ax: 1, q: '길을 걷다 노을이 정말 예쁜 걸 봤다.', a: [
      ['혼자 한참 보고 나서 사진 한 장만 남긴다', -1],
      ['바로 누군가에게 사진을 보내며 “봐봐!” 한다', 2],
      ['사진은 찍되 나중에 얘기할 사람이 생각나면 보낸다', 1],
      ['그냥 눈으로만 보고 지나간다. 누구에게 보낼 생각은 없다', -2]] },
    { ax: 2, q: '내일 아침 일찍 외출해야 한다. 전날 밤엔?', a: [
      ['입을 옷, 가방, 교통편까지 다 챙겨 두고 잔다', 2],
      ['아침에 일어나서 생각나는 대로 챙긴다', -2],
      ['중요한 것 한두 개만 챙겨 두고 나머진 아침에', -1],
      ['큰 틀은 챙겨 두되 소소한 건 아침에 정한다', 1]] },
    { ax: 0, q: '유튜브를 보다 보니 두 시간이 지났다. 돌아보면?', a: [
      ['마음에 든 채널 하나의 영상을 연달아 봤다', 2],
      ['관심 가는 주제 하나를 정해 몇 편 더 봤다', 1],
      ['썸네일만 보고 이 영상 저 영상 옮겨 다녔다', -2],
      ['서너 가지 다른 주제를 가볍게 훑었다', -1]] },
    { ax: 1, q: '고민이 생겨서 마음이 무겁다.', a: [
      ['가까운 사람에게 털어놓고 나면 훨씬 가벼워진다', 2],
      ['혼자 정리해 보고 결론이 나면 그때 얘기한다', -1],
      ['웬만하면 혼자 생각하며 해결한다', -2],
      ['조금 정리한 뒤 한두 사람에게만 털어놓는다', 1]] },
    { ax: 2, q: '마감이 일주일 남은 일이 있다.', a: [
      ['일정을 나눠서 하루씩 조금씩 진행한다', 2],
      ['마감 이틀 전에 몰아서 한다. 그때 집중이 잘된다', -2],
      ['시작은 일찍 하지만 막판에 몰리는 편이다', 1],
      ['일단 두고 보다가 마감이 가까워지면 시작한다', -1]] },
    { ax: 0, q: '서점이나 도서관에 갔다.', a: [
      ['한 분야 코너에서만 오래 머문다', 2],
      ['여러 코너를 돌며 눈에 들어오는 책을 한 권씩 뽑아 본다', -2],
      ['보던 분야에서 신간을 훑고 다른 코너도 잠깐 본다', 1],
      ['목적 없이 돌다 끌리는 책 몇 권을 집어 든다', -1]] },
    { ax: 1, q: '아무 일정이 없는 일요일이다.', a: [
      ['누구라도 만날 사람이 없나 연락부터 돌려 본다', 2],
      ['혼자서 보낼 하루를 편하게 설계한다', -2],
      ['누가 연락 오면 만나고 아니면 혼자 지낸다', 1],
      ['혼자 보내되 저녁에 잠깐 통화 정도는 한다', -1]] },
    { ax: 2, q: '일기예보에 내일 비가 온다고 한다.', a: [
      ['우산과 여벌 신발까지 현관에 꺼내 둔다', 2],
      ['내일 비 오면 그때 생각한다', -2],
      ['우산이 가방에 있는지 정도만 확인한다', 1],
      ['아침에 하늘을 보고 정한다', -1]] },
    { ax: 0, q: '새로운 취미를 시작했다. 한 달 뒤 내 모습은?', a: [
      ['그것만 하고 있다. 장비도 하나씩 늘어난다', 2],
      ['다른 취미도 이미 하나 더 시작했다', -2],
      ['꾸준히 하되 다른 것도 조금씩 한다', 1],
      ['처음만큼의 열정은 없고 다른 데 관심이 간다', -1]] },
    { ax: 1, q: '맛집을 하나 발견했다.', a: [
      ['혼자 다시 와서 조용히 단골이 된다', -1],
      ['다음 모임에 꼭 데려갈 사람들이 바로 떠오른다', 2],
      ['사람들에게 알려 주고 싶긴 하지만 우선 혼자 가 본다', 1],
      ['굳이 알리지 않고 나만 알고 싶다', -2]] },
    { ax: 2, q: '여행 가방을 싸는 순간은 언제?', a: [
      ['일주일 전부터 목록을 만들어 하나씩 넣는다', 2],
      ['출발 당일 아침에 눈에 보이는 걸 넣는다', -2],
      ['전날 저녁에 한꺼번에 싼다', 1],
      ['대충 싸고 모자란 건 현지에서 산다', -1]] }
  ];

  var AXES = [
    { plus: '한 가지를 깊게', minus: '여러 가지를 두루' },
    { plus: '사람과 함께', minus: '혼자서' },
    { plus: '미리 챙김', minus: '그때그때' }
  ];

  function find(sign) {
    return ORDER.filter(function (k) {
      var t = TYPES[k].sign;
      return t[0] === sign[0] && t[1] === sign[1] && t[2] === sign[2];
    })[0];
  }
  // 잘 맞는 간식: 채비 축만 반대 / 부딪히기 쉬운 간식: 세 축 모두 반대
  function partner(key) { var s = TYPES[key].sign; return find([s[0], s[1], -s[2]]); }
  function opposite(key) { var s = TYPES[key].sign; return find([-s[0], -s[1], -s[2]]); }

  // answers: 질문 순서대로 고른 보기 번호. 축 합이 0이면 그 축의 마지막 질문 답을 따른다.
  function score(answers) {
    var sum = [0, 0, 0], last = [0, 0, 0];
    answers.forEach(function (j, i) {
      var q = QUESTIONS[i], v = q.a[j][1];
      sum[q.ax] += v;
      last[q.ax] = v;
    });
    var sign = sum.map(function (s, k) { return s > 0 ? 1 : s < 0 ? -1 : (last[k] > 0 ? 1 : -1); });
    return { key: find(sign), sum: sum };
  }

  // 분포 점검용 (node에서 require)
  if (typeof document === 'undefined') {
    if (typeof module !== 'undefined') module.exports = { TYPES: TYPES, ORDER: ORDER, QUESTIONS: QUESTIONS, score: score, partner: partner, opposite: opposite };
    return;
  }

  function $(id) { return document.getElementById(id); }
  var answers = [];
  var order = [];

  function show(id) {
    ['start', 'quiz', 'result'].forEach(function (s) { $(s).hidden = s !== id; });
  }

  function shuffled(n) {
    var a = [], i, j, t;
    for (i = 0; i < n; i++) a.push(i);
    for (i = n - 1; i > 0; i--) { j = Math.floor(Math.random() * (i + 1)); t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }

  function renderQuestion() {
    var i = answers.length;
    var q = QUESTIONS[i];
    $('bar').style.width = (i / QUESTIONS.length * 100) + '%';
    $('qCount').textContent = (i + 1) + ' / ' + QUESTIONS.length;
    $('qText').textContent = q.q;
    var box = $('qOpts');
    box.innerHTML = '';
    order[i] = order[i] || shuffled(q.a.length);
    order[i].forEach(function (j) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = q.a[j][0];
      b.addEventListener('click', function () { choose(j); });
      box.appendChild(b);
    });
    $('backBtn').style.visibility = i === 0 ? 'hidden' : 'visible';
  }

  function choose(j) {
    answers.push(j);
    if (answers.length < QUESTIONS.length) renderQuestion();
    else finish();
  }

  function finish() {
    var r = score(answers);
    renderResult(r.key, r.sum);
  }

  function meters(sum) {
    // 축마다 네 문항, 합은 -8 ~ +8. 0이면 가운데.
    return '<div class="ct-meters">' + AXES.map(function (ax, k) {
      var pct = Math.round((sum[k] + 8) / 16 * 100);
      return '<div class="ct-axis">' +
        '<div class="ct-labels"><span>' + ax.minus + '</span><span>' + ax.plus + '</span></div>' +
        '<div class="ct-track"><i style="left:' + pct + '%"></i></div>' +
      '</div>';
    }).join('') + '</div>';
  }

  function renderResult(key, sum) {
    var t = TYPES[key];
    var good = TYPES[partner(key)], bad = TYPES[opposite(key)];
    var mine = !!sum;
    var shareUrl = location.origin + location.pathname + '?r=' + key;
    $('result').innerHTML =
      '<div class="sub">' + (mine ? '나의 성향은' : '친구가 공유한 결과') + '</div>' +
      '<div class="result-name">' + t.type + '</div>' +
      '<div class="result-tag">' + t.tag + '</div>' +
      '<h3>' + t.type + ', 이런 사람이에요</h3><p>' + t.persona + '</p>' +
      '<h3>이럴 때 빛나요</h3><p>' + t.shine + '</p>' +
      '<h3>이럴 때 지쳐요</h3><p>' + t.tired + '</p>' +
      (mine ? '<h3>세 가지 성향 막대</h3>' + meters(sum) : '') +
      '<div class="ct-menu">' +
        '<div class="sub">이 성향과 닮은 겨울 간식은</div>' +
        '<div class="result-emoji" aria-hidden="true">' + t.emoji + '</div>' +
        '<div class="result-name" style="font-size:24px">' + t.snack + '</div>' +
        '<p style="margin-bottom:0">' + t.why + '</p>' +
      '</div>' +
      '<div class="result"><ul style="margin:0">' +
        '<li>같이 있으면 균형이 맞는 간식: <strong>' + good.emoji + ' ' + good.snack + '</strong> (' + good.type + ')</li>' +
        '<li>방식이 정반대인 간식: <strong>' + bad.emoji + ' ' + bad.snack + '</strong> (' + bad.type + ')</li>' +
      '</ul></div>' +
      '<div class="btn-row">' +
        '<button class="btn btn-primary" id="shareBtn">결과 공유하기</button>' +
        '<button class="btn" id="retryBtn">' + (mine ? '다시 하기' : '나도 테스트하기') + '</button>' +
      '</div>' +
      '<div class="sub" id="shareMsg" style="margin-top:8px"></div>';
    show('result');
    $('bar').style.width = '100%';

    $('shareBtn').addEventListener('click', function () {
      var text = '나는 ' + t.type + ', 닮은 겨울 간식은 ' + t.emoji + ' ' + t.snack + '! 너는 뭐야?';
      if (navigator.share) {
        navigator.share({ title: '나와 닮은 겨울 간식 테스트', text: text, url: shareUrl }).catch(function () {});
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
      order = [];
      try { history.replaceState(null, '', location.pathname); } catch (e) {}
      show('quiz');
      renderQuestion();
    });
    if (mine) { try { history.replaceState(null, '', '?r=' + key); } catch (e) {} }
    $('app').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  $('startBtn').addEventListener('click', function () {
    answers = [];
    order = [];
    show('quiz');
    renderQuestion();
  });
  $('backBtn').addEventListener('click', function () {
    if (answers.length) { answers.pop(); renderQuestion(); }
  });

  var shared = new URLSearchParams(location.search).get('r');
  if (shared && TYPES[shared]) renderResult(shared, null);
})();
