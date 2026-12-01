(function () {
  'use strict';

  var PLANTS = {
    monstera: {
      emoji: '🪴', name: '몬스테라', tag: '느긋하지만 결국 크게 자라는 대기만성형',
      desc: '당신은 서두르지 않아요. 남들이 빨리 가는 것 같아도 내 속도로 한 장씩 잎을 펼치다 보면, 어느새 방 한쪽을 다 차지할 만큼 커져 있는 사람입니다. 새로운 걸 해 보는 데 거부감이 없고, 한번 마음 붙인 곳에는 오래 뿌리를 내려요. 다만 너무 느긋해서 마감 직전에 몰아서 하는 일이 종종 있죠.',
      good: 'ivy', bad: 'venus',
      zombie: '넓은 잎으로 시야를 가리는 방어 진지. 처음엔 존재감이 없지만 시간이 갈수록 든든해져요.',
      care: '밝은 간접광을 좋아하고 직사광선에는 잎이 탈 수 있어요. 겉흙이 2~3cm 정도 말랐을 때 물을 주고, 추위에 약하니 겨울에는 창가 냉기를 피해 주세요.'
    },
    cactus: {
      emoji: '🌵', name: '선인장', tag: '겉은 따끔, 속은 촉촉한 독립형',
      desc: '혼자서도 잘 지내고, 남에게 기대기보다 스스로 해결하는 쪽이 편한 사람입니다. 처음 보는 사람은 차갑다고 느끼기도 하지만, 가까워지면 누구보다 꾸준하고 의리 있어요. 필요한 말만 하는 편이라 오해도 받지만, 그 한마디가 정확할 때가 많습니다. 힘든 티를 잘 안 내니 가끔은 먼저 털어놓아도 괜찮아요.',
      good: 'stucky', bad: 'mimosa',
      zombie: '맨 앞에서 가시로 버티는 탱커. 좀비가 닿는 순간 후회하게 만들어요.',
      care: '햇빛을 가능한 한 많이 받게 해 주세요. 봄·가을에는 흙이 완전히 마른 뒤 흠뻑 주고, 겨울에는 물을 거의 끊는 게 좋아요. 사랑을 너무 많이(물을 자주) 주는 게 가장 큰 실패 원인입니다.'
    },
    stucky: {
      emoji: '🌿', name: '스투키', tag: '어디서든 버티는 무던한 든든형',
      desc: '환경이 바뀌어도, 일이 몰려도 크게 흔들리지 않는 사람입니다. 화려하게 튀지는 않지만, 주변 사람들은 당신이 있으면 이상하게 마음이 놓여요. 에너지를 아껴 쓰는 타입이라 쉬는 날엔 확실히 쉬어야 하고, 그게 다시 버티는 힘이 됩니다. 자기 얘기를 잘 안 해서 속을 알기 어렵다는 말도 듣죠.',
      good: 'cactus', bad: 'sunflower',
      zombie: '절대 쓰러지지 않는 벽. 화려한 공격은 없어도 끝까지 자리를 지켜요.',
      care: '물은 한 달에 한 번 정도, 겨울에는 그보다 더 적게 줘도 충분해요. 그늘진 실내에서도 버티지만 밝은 곳에서 더 건강하게 자랍니다. 과습이 가장 위험하니 물받침에 물이 고이지 않게 해 주세요.'
    },
    sunflower: {
      emoji: '🌻', name: '해바라기', tag: '있는 곳을 환하게 만드는 에너지형',
      desc: '당신이 들어오면 분위기가 달라져요. 사람 만나는 걸 좋아하고, 기분이 처진 친구를 끌고 나가 웃게 만드는 재주가 있습니다. 좋아하는 게 생기면 그쪽으로 고개를 돌리듯 몰입하고, 표현도 솔직해요. 다만 혼자 있는 시간이 길어지면 금방 시들 수 있으니, 에너지를 채워 줄 사람을 곁에 두세요.',
      good: 'lavender', bad: 'stucky',
      zombie: '동료들의 사기를 끌어올리는 응원단장. 해바라기가 있는 줄은 무너지지 않아요.',
      care: '하루 6시간 이상 직사광선이 드는 곳이 좋아요. 한해살이라 봄에 씨앗을 심어 여름에 꽃을 보고, 꽃이 지면 씨앗을 받아 다음 해에 다시 심을 수 있습니다.'
    },
    lavender: {
      emoji: '💜', name: '라벤더', tag: '곁에 있으면 편안해지는 힐링형',
      desc: '차분하고 다정해서, 같이 있으면 마음이 편해진다는 말을 자주 듣는 사람입니다. 좋아하는 음악, 향, 공간처럼 나를 돌보는 방법을 잘 알고 있어요. 갈등을 싫어해서 참는 편인데, 쌓이면 조용히 거리를 두기도 하죠. 당신의 편안함은 주변을 위한 것이기도 하지만 당신 자신을 위한 것이기도 하다는 걸 잊지 마세요.',
      good: 'sunflower', bad: 'venus',
      zombie: '향기로 동료를 회복시키는 힐러. 전투가 길어질수록 진가가 드러나요.',
      care: '햇빛과 통풍을 가장 좋아해요. 흙이 마른 뒤에 물을 주고, 습한 장마철에는 과습으로 뿌리가 상하기 쉬우니 비를 피해 바람 잘 통하는 곳에 두세요.'
    },
    mimosa: {
      emoji: '🌱', name: '미모사', tag: '작은 변화도 알아채는 섬세한 공감형',
      desc: '친구 말투가 평소와 조금만 달라도 알아채는 사람입니다. 공감 능력이 뛰어나서 고민 상담을 많이 받고, 상대가 무슨 말을 듣고 싶은지 잘 알아요. 대신 낯선 환경이나 날 선 말에는 쉽게 움츠러들죠. 잎을 접었다가도 잠시 뒤 다시 펼치는 미모사처럼, 당신도 충분히 회복할 수 있는 사람이에요.',
      good: 'lavender', bad: 'cactus',
      zombie: '좀비의 접근을 가장 먼저 감지하는 경보 장치. 미모사가 움츠리면 모두가 대비해요.',
      care: '잎을 건드리면 접혔다가 잠시 뒤 다시 펴져요. 너무 자주 건드리면 식물이 지치니 적당히만! 햇빛을 좋아하고, 흙이 바싹 마르지 않도록 촉촉하게 유지해 주세요.'
    },
    venus: {
      emoji: '🪤', name: '파리지옥', tag: '순해 보이지만 계획은 치밀한 전략형',
      desc: '겉보기엔 조용하고 순한데, 머릿속에는 이미 계획 B와 C까지 있는 사람입니다. 문제가 생기면 감정보다 해결책부터 떠올리고, 결정적인 순간에 정확하게 움직여요. 반전 매력이 있다는 말을 자주 듣죠. 다만 모든 걸 통제하려다 보면 지칠 수 있으니, 가끔은 계획 없이 흘러가 보는 것도 좋아요.',
      good: 'cactus', bad: 'monstera',
      zombie: '함정을 깔고 기다리는 작전 참모. 좀비가 덫을 밟는 순간, 계획대로입니다.',
      care: '수돗물의 미네랄에 약해서 빗물이나 증류수를 주는 게 좋아요. 비료는 주지 말고, 겨울에는 휴면기가 필요합니다. 재미로 덫을 닫게 하면 식물이 에너지를 낭비하니 참아 주세요.'
    },
    ivy: {
      emoji: '🍃', name: '아이비', tag: '어디든 뻗어 나가 사람을 잇는 연결형',
      desc: '새로운 곳에 가도 금방 친구를 만들고, 서로 모르던 사람들을 이어 주는 사람입니다. 정보도 빠르고 발도 넓어서 “그건 OO한테 물어봐”의 주인공이죠. 어떤 환경에서도 적응하는 유연함이 가장 큰 무기예요. 다만 여기저기 뻗다 보면 정작 내 뿌리를 챙기지 못할 때가 있으니, 가끔은 나에게 집중하는 시간을 가져 보세요.',
      good: 'monstera', bad: 'cactus',
      zombie: '덩굴로 전장 곳곳을 연결하는 보급로. 아이비가 닿은 곳마다 진지가 생겨요.',
      care: '반그늘에서도 잘 자라 실내에서 키우기 좋아요. 겉흙이 마르면 물을 주고, 통풍이 안 되면 응애 같은 벌레가 생기기 쉬우니 가끔 잎에 물을 뿌리고 환기해 주세요.'
    }
  };
  var ORDER = ['monstera', 'cactus', 'stucky', 'sunflower', 'lavender', 'mimosa', 'venus', 'ivy'];

  // 답마다 점수를 받는 식물
  var QUESTIONS = [
    { q: '주말에 갑자기 시간이 생겼다. 나는?', a: [
      ['친구들에게 연락해서 바로 나간다', { sunflower: 2, ivy: 1 }],
      ['집에서 아무것도 안 하고 충전한다', { stucky: 2, cactus: 1 }],
      ['미뤄 둔 새 취미를 시작해 본다', { monstera: 2, venus: 1 }],
      ['조용히 산책하면서 생각을 정리한다', { lavender: 2, mimosa: 1 }]] },
    { q: '단톡방에서 나는 주로…', a: [
      ['분위기 띄우는 담당', { sunflower: 2 }],
      ['필요한 말만 짧게', { cactus: 2 }],
      ['다 읽고 조용히 이모티콘', { mimosa: 2, stucky: 1 }],
      ['유용한 링크와 정보 공유', { ivy: 2 }]] },
    { q: '스트레스를 받으면?', a: [
      ['일단 잔다. 자고 나면 괜찮아진다', { stucky: 2 }],
      ['사람을 만나서 수다로 푼다', { ivy: 2, sunflower: 1 }],
      ['혼자 원인을 분석하고 계획을 세운다', { venus: 2, cactus: 1 }],
      ['좋아하는 음악이나 향으로 마음을 달랜다', { lavender: 2 }]] },
    { q: '친구가 고민을 털어놓는다. 나는?', a: [
      ['“많이 힘들었겠다” 공감부터 한다', { mimosa: 2, lavender: 1 }],
      ['현실적인 해결책을 같이 찾는다', { venus: 2, cactus: 1 }],
      ['기분 전환하러 맛있는 거 먹으러 간다', { sunflower: 2 }],
      ['말없이 끝까지 들어 준다', { monstera: 2, stucky: 1 }]] },
    { q: '여행 갈 때 나의 스타일은?', a: [
      ['분 단위 계획표가 있어야 마음이 놓인다', { venus: 2 }],
      ['숙소만 정하고 나머지는 그때그때', { monstera: 2 }],
      ['사람 많은 핫플은 다 가 봐야 한다', { ivy: 2, sunflower: 1 }],
      ['조용한 자연 속에서 쉬다 오고 싶다', { lavender: 2, cactus: 1 }]] },
    { q: '지금 내 방 상태와 가장 가까운 건?', a: [
      ['늘 정리되어 있고 좋은 향이 난다', { lavender: 1, venus: 1 }],
      ['물건이 거의 없는 미니멀', { cactus: 2 }],
      ['물건은 많지만 나만 아는 질서가 있다', { monstera: 1, ivy: 1 }],
      ['그날그날 다르다', { stucky: 1, sunflower: 1 }]] },
    { q: '사람들이 나를 알고 나서 자주 하는 말은?', a: [
      ['“차가워 보였는데 완전 따뜻하네”', { cactus: 2 }],
      ['“순한 줄 알았는데 생각보다 단호하네”', { venus: 2 }],
      ['“처음부터 지금까지 한결같이 밝아”', { sunflower: 2 }],
      ['“조용한데 은근히 깊이가 있어”', { mimosa: 1, lavender: 1, stucky: 1 }]] },
    { q: '전학이나 이직처럼 새 환경에 가면?', a: [
      ['일주일 안에 친한 사람이 생긴다', { ivy: 2 }],
      ['천천히, 하지만 확실하게 내 자리를 만든다', { monstera: 2 }],
      ['어디서든 그럭저럭 버틴다', { stucky: 2 }],
      ['한동안 눈치를 많이 본다', { mimosa: 2 }]] },
    { q: '하나만 가질 수 있다면 갖고 싶은 능력은?', a: [
      ['사람의 속마음 읽기', { mimosa: 2 }],
      ['절대 지치지 않는 체력', { stucky: 1, sunflower: 1 }],
      ['미래 예측', { venus: 2 }],
      ['어디든 순간이동', { ivy: 1, monstera: 1 }]] },
    { q: '마지막 질문! 좀비가 몰려온다. 나의 역할은?', a: [
      ['맨 앞에서 막아서는 탱커', { cactus: 2, stucky: 1 }],
      ['뒤에서 작전을 짜는 지휘관', { venus: 2 }],
      ['다친 동료를 치료하고 응원하기', { lavender: 1, sunflower: 1, mimosa: 1 }],
      ['곳곳에 진지를 깔고 길을 잇는다', { ivy: 2, monstera: 1 }]] }
  ];

  var GAME_NAME = 'Help Me, Plants! Zombie Farm';
  var GAME_URL = ''; // 게임 링크가 정해지면 여기에 넣는다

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
    q.a.forEach(function (opt, j) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = opt[0];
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
    var score = {};
    ORDER.forEach(function (k) { score[k] = 0; });
    answers.forEach(function (j, i) {
      var w = QUESTIONS[i].a[j][1];
      Object.keys(w).forEach(function (k) { score[k] += w[k]; });
    });
    // 동점이면 마지막 질문들에서 받은 점수가 큰 쪽
    var best = ORDER.slice().sort(function (a, b) {
      if (score[b] !== score[a]) return score[b] - score[a];
      for (var i = answers.length - 1; i >= 0; i--) {
        var w = QUESTIONS[i].a[answers[i]][1];
        var d = (w[b] || 0) - (w[a] || 0);
        if (d) return d;
      }
      return 0;
    })[0];
    renderResult(best, true);
  }

  function renderResult(key, mine) {
    var p = PLANTS[key];
    var good = PLANTS[p.good], bad = PLANTS[p.bad];
    var shareUrl = location.origin + location.pathname + '?r=' + key;
    var gameLine = GAME_URL
      ? '<a class="btn btn-primary" href="' + GAME_URL + '" target="_blank" rel="noopener">로블록스에서 플레이하기</a>'
      : '<div class="sub">로블록스에서 “' + GAME_NAME + '”을 검색해 보세요.</div>';
    $('result').innerHTML =
      '<div class="sub">' + (mine ? '나와 닮은 식물은' : '친구가 공유한 결과') + '</div>' +
      '<div class="result-emoji" aria-hidden="true">' + p.emoji + '</div>' +
      '<div class="result-name">' + p.name + '</div>' +
      '<div class="result-tag">' + p.tag + '</div>' +
      '<p>' + p.desc + '</p>' +
      '<div class="result"><ul style="margin:0">' +
        '<li>잘 맞는 식물: <strong>' + good.emoji + ' ' + good.name + '</strong> – ' + good.tag + '</li>' +
        '<li>부딪히기 쉬운 식물: <strong>' + bad.emoji + ' ' + bad.name + '</strong> – ' + bad.tag + '</li>' +
      '</ul></div>' +
      '<h3>🧟 좀비가 쳐들어온다면?</h3><p>' + p.zombie + '</p>' +
      '<h3>🌿 진짜 ' + p.name + ' 키우는 법</h3><p>' + p.care + '</p>' +
      '<div class="btn-row">' +
        '<button class="btn btn-primary" id="shareBtn">결과 공유하기</button>' +
        '<button class="btn" id="retryBtn">' + (mine ? '다시 하기' : '나도 테스트하기') + '</button>' +
      '</div>' +
      '<div class="sub" id="shareMsg" style="margin-top:8px"></div>' +
      '<div class="promo"><strong>식물로 좀비를 막아라!</strong><br>' + p.name + ' 같은 식물들이 좀비 떼를 막아 내는 로블록스 타워 디펜스 게임 <b>' + GAME_NAME + '</b>도 즐겨 보세요.' +
        '<div style="margin-top:10px">' + gameLine + '</div></div>';
    show('result');
    $('bar').style.width = '100%';

    $('shareBtn').addEventListener('click', function () {
      var text = '나와 닮은 식물은 ' + p.emoji + ' ' + p.name + '! 너는 무슨 식물이야?';
      if (navigator.share) {
        navigator.share({ title: '나와 닮은 식물 테스트', text: text, url: shareUrl }).catch(function () {});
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
    if (mine) { try { history.replaceState(null, '', '?r=' + key); } catch (e) {} }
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

  var shared = new URLSearchParams(location.search).get('r');
  if (shared && PLANTS[shared]) renderResult(shared, false);
})();
