(function () {
  'use strict';

  // 세 가지 축: s(+ 바로 시작 / - 천천히 시동), j(+ 따져서 고름 / - 느낌으로 고름), e(+ 끝맺음 확실 / - 열어 둠)
  var TYPES = {
    chakchak: {
      sign: [1, 1, 1], emoji: '🗒️', routine: '할 일 세 가지 적고 시작하는 아침', type: '착착형',
      tag: '정해 둔 순서대로 바로 움직이고, 끝낸 건 확실히 지우는 사람',
      persona: '결정이 서면 망설이지 않고 움직이는 사람입니다. 물건을 살 때도 일을 맡을 때도 먼저 따져 보고 고른 다음에는 곧장 시작해요. 시작한 일은 끝까지 마무리해서 “다 했다” 표시를 남겨야 마음이 편합니다. 주변에서는 “맡기면 마음이 놓인다”고 말하는 쪽이에요.',
      shine: '마감과 순서가 분명한 일을 맡았을 때. 해야 할 일을 쪼개 놓고 하나씩 지워 가며 속도를 내는 데 능합니다.',
      tired: '계획이 자꾸 바뀌거나 결론 없이 회의만 길어질 때. 끝을 알 수 없는 일이 쌓이면 급격히 지칩니다.',
      why: '알람이 한 번 울리면 일어나 오늘 할 일 세 가지를 적고, 첫 번째 일부터 바로 시작하는 아침과 닮았어요.'
    },
    gilzabi: {
      sign: [1, 1, -1], emoji: '🧭', routine: '일정을 확인하고 상황 따라 순서를 바꾸는 아침', type: '길잡이형',
      tag: '빠르게 출발하되 상황을 보며 길을 고쳐 가는 사람',
      persona: '일단 움직이면서도 판단은 꼼꼼히 하는 사람입니다. 방향을 정하는 데는 근거를 따지지만, 가는 도중에 상황이 달라지면 미련 없이 경로를 바꿔요. 한 가지를 완전히 끝내기 전에 다음 일로 넘어가는 일이 잦아 열린 일이 여러 개 있어도 크게 불안해하지 않습니다.',
      shine: '변수가 많은 프로젝트나 여행처럼 계획과 실제가 어긋나는 상황. 빠르게 정보를 모아 새 길을 찾아냅니다.',
      tired: '한번 정해진 방식을 끝까지 따라야 하는 일, 사소한 확인 절차가 많은 환경. 방향을 바꿀 자유가 줄면 답답해해요.',
      why: '눈 뜨자마자 일정부터 확인해 곧바로 움직이다가, 중간에 일이 바뀌면 순서를 새로 짜는 아침과 닮았어요.'
    },
    sprint: {
      sign: [1, -1, 1], emoji: '🏃', routine: '일어나자마자 한 가지를 몰아서 끝내는 아침', type: '단거리형',
      tag: '느낌이 오면 바로 달려가 한 번에 끝내는 사람',
      persona: '고민을 오래 하지 않고 끌리는 쪽으로 곧장 움직이는 사람입니다. 일단 시작하면 집중해서 한 번에 끝내 버려요. 그래서 짧은 시간에 큰 성과를 내기도 하지만, 옆에서 보면 “언제 저걸 다 했지?” 싶을 만큼 순식간입니다. 끝내고 나면 미련 없이 털어내는 편이에요.',
      shine: '당장 해치워야 하는 일이 있을 때. 짧은 시간에 몰아서 끝내는 순발력과 추진력이 돋보입니다.',
      tired: '천천히 오래 이어 가야 하는 일, 아침부터 저녁까지 에너지를 고르게 써야 하는 날. 속도가 끊기면 흥미도 같이 식어요.',
      why: '눈 뜨자마자 청소나 운동처럼 끌리는 한 가지를 몰아서 끝내 놓고 하루를 여는 아침과 닮았어요.'
    },
    jeuksing: {
      sign: [1, -1, -1], emoji: '🎲', routine: '끌리는 일부터 손대는 아침', type: '즉흥형',
      tag: '생각보다 손이 먼저 나가고, 열린 채로도 개의치 않는 사람',
      persona: '“일단 해 보자”가 먼저 나오는 사람입니다. 계획이 없어도 두려워하지 않고 눈앞의 일부터 손대요. 어제 하던 일이 이어지기도 하고 전혀 새로운 일이 시작되기도 하며, 끝나지 않은 일이 쌓여도 크게 신경 쓰지 않습니다. 덕분에 새로운 기회를 가장 먼저 잡는 편이에요.',
      shine: '정답이 없는 상황이나 새로 벌이는 일. 누구보다 빨리 시작해서 분위기를 만들어 냅니다.',
      tired: '꼼꼼한 확인과 마무리가 길게 이어지는 일. 시작의 재미가 사라진 뒤의 정리 작업에서 에너지가 떨어져요.',
      why: '눈 뜨면 그날 끌리는 일부터 손대고, 어제 하던 일은 이어질 때도 있고 아닐 때도 있는 아침과 닮았어요.'
    },
    junbi: {
      sign: [-1, 1, 1], emoji: '🫖', routine: '차 한 잔 우리며 하루 순서를 정하는 아침', type: '준비형',
      tag: '천천히 시동을 걸지만 한번 걸리면 빈틈없이 끝내는 사람',
      persona: '시작은 느려도 방향은 정확한 사람입니다. 일을 맡으면 먼저 정보를 모으고 순서를 정리한 뒤 움직여요. 준비 시간이 길어 보여도, 막상 시작하면 중간에 흔들리지 않고 마무리까지 갑니다. 정리된 환경에서 가장 편안해하고, 약속과 기한을 잘 지키는 사람으로 기억돼요.',
      shine: '시간을 들여 준비한 만큼 결과가 따라오는 일. 자료 정리, 문서 작성, 일정 설계처럼 꼼꼼함이 필요한 일에서 빛납니다.',
      tired: '준비할 틈 없이 바로 결정해야 하는 상황, 갑작스러운 일정 변경. 워밍업 시간이 없으면 평소 실력이 안 나와요.',
      why: '차 한 잔을 우리며 달력과 메모를 천천히 보고, 순서를 정한 뒤 하나씩 지워 가는 아침과 닮았어요.'
    },
    tamsaek: {
      sign: [-1, 1, -1], emoji: '🔭', routine: '한참 훑어보다 점심 전에야 시작하는 아침', type: '탐색형',
      tag: '충분히 살펴본 뒤에야 움직이고, 열린 질문을 품고 가는 사람',
      persona: '알고 싶은 것이 많아서 시작이 느린 사람입니다. 일어나자마자 뉴스와 메일, 메모를 훑으며 머릿속을 정리하고, 마음이 놓이면 그제야 움직여요. 결론을 서둘러 내리지 않아서 열린 질문이 여러 개 있어도 괜찮습니다. 그 질문들이 어느 순간 한꺼번에 연결되는 경험을 자주 해요.',
      shine: '정보가 많고 정답이 하나가 아닌 일. 연구, 기획, 조사처럼 넓게 보고 연결해야 하는 일에서 빛납니다.',
      tired: '정보가 부족한데 당장 결론을 내야 하는 날, 시작을 재촉받는 상황. 충분히 살펴볼 시간이 필요해요.',
      why: '일어나 한참 뉴스와 메일과 메모를 훑으며 생각을 정리하고, 점심 전에야 본격적으로 시작하는 아침과 닮았어요.'
    },
    rhythm: {
      sign: [-1, -1, 1], emoji: '🎧', routine: '음악으로 시동 걸고 한 가지를 끝내는 아침', type: '리듬형',
      tag: '기분이 올라올 때까지 천천히, 올라오면 끝까지 가는 사람',
      persona: '시작에 시간이 필요하지만 자기만의 리듬을 타면 놀라운 집중력을 보이는 사람입니다. 판단은 직감에 맡기는 편이고, 한번 마음이 가면 끝맺음까지 챙겨요. 분위기와 환경에 민감해서 좋아하는 음악이나 자리가 갖춰지면 실력이 확 올라옵니다.',
      shine: '자기 방식대로 몰입할 수 있는 작업. 창작, 연주, 글쓰기처럼 리듬이 중요한 일에서 결과가 뛰어나요.',
      tired: '시동 걸 시간 없이 바로 성과를 내야 하는 환경, 리듬이 계속 끊기는 날. 흐름이 깨지면 회복에 시간이 걸립니다.',
      why: '좋아하는 음악을 틀어 천천히 기분을 끌어올린 뒤, 한 가지를 끝까지 해내는 아침과 닮았어요.'
    },
    neugeut: {
      sign: [-1, -1, -1], emoji: '☁️', routine: '알람을 두어 번 미루고 흘러가는 아침', type: '느긋형',
      tag: '서두르지 않고 그날 끌리는 대로 흘러가는 사람',
      persona: '시간에 쫓기기보다 흐름을 타는 사람입니다. 아침에도 알람을 두어 번 미루고, 그날 기분과 컨디션에 맞춰 하루를 풀어 가요. 압박을 받지 않으면 훨씬 너그럽고 유연해서 주변 사람을 편하게 해 줍니다. 열린 일이 많아도 “언젠가는 되겠지” 하는 여유가 있어요.',
      shine: '긴장이 높은 사람들 사이에서 분위기를 누그러뜨릴 때, 빡빡한 일정 중에도 숨 쉴 틈을 만들 때. 여유가 곧 장점이 됩니다.',
      tired: '분 단위로 짜인 일정, 엄격한 마감과 확인이 연달아 이어지는 주간. 속도를 강요받으면 쉽게 소진돼요.',
      why: '알람을 두어 번 미루고 느긋하게 일어나 그날 끌리는 대로 하루를 풀어 가는 아침과 닮았어요.'
    }
  };
  var ORDER = ['chakchak', 'gilzabi', 'sprint', 'jeuksing', 'junbi', 'tamsaek', 'rhythm', 'neugeut'];

  // 질문마다 한 축만 잰다. 네 답의 점수는 +2, +1, -1, -2이고, 보기 순서는 화면에서 섞는다.
  var QUESTIONS = [
    { ax: 0, q: '새로 받은 게임이나 앱을 처음 켰다.', a: [
      ['설명은 건너뛰고 일단 눌러 보며 익힌다', 2],
      ['첫 화면만 훑고 바로 시작한다', 1],
      ['안내를 차근차근 따라가며 천천히 시작한다', -1],
      ['설정을 한참 둘러보고 나서야 본격적으로 시작한다', -2]] },
    { ax: 1, q: '이어폰을 새로 사야 한다.', a: [
      ['후기와 사양을 표로 정리해 비교한 뒤 고른다', 2],
      ['후기를 몇 개 보고 가격 대비 괜찮은 걸 고른다', 1],
      ['써 본 사람의 한마디를 믿고 고른다', -1],
      ['매장에서 끼어 보고 느낌이 오는 걸 바로 산다', -2]] },
    { ax: 2, q: '읽던 책이 반쯤 남았는데 다른 책이 더 궁금해졌다.', a: [
      ['읽던 책부터 끝내고 다음 책을 읽는다', 2],
      ['이번 장까지 읽고 바꾼다', 1],
      ['새 책을 먼저 읽고, 읽던 책은 나중에 이어 읽는다', -1],
      ['여러 권이 번갈아 펼쳐져 있어도 신경 쓰이지 않는다', -2]] },
    { ax: 0, q: '처음 가는 모임에서 자리에 앉았다.', a: [
      ['앉자마자 옆 사람에게 먼저 말을 건다', 2],
      ['자리를 잡고 조금 있다가 이야기에 끼어든다', 1],
      ['처음엔 듣다가 분위기를 보고 말을 꺼낸다', -1],
      ['한 시간쯤 지켜본 뒤에야 말문이 열린다', -2]] },
    { ax: 1, q: '친구 생일 선물을 골라야 한다.', a: [
      ['지난 대화를 떠올려 필요한 걸 찾고 가격까지 비교한다', 2],
      ['후보 몇 개를 놓고 장단점을 따져 본다', 1],
      ['구경하다 눈에 띄는 걸 고른다', -1],
      ['보는 순간 “이거다” 싶은 걸 산다', -2]] },
    { ax: 2, q: '저녁을 먹고 나니 싱크대에 그릇이 쌓여 있다.', a: [
      ['바로 설거지를 끝내야 마음 편히 쉰다', 2],
      ['조금 쉬었다가 자기 전에는 끝낸다', 1],
      ['내일 아침에 한꺼번에 한다', -1],
      ['눈에 거슬릴 때까지 그냥 둔다', -2]] },
    { ax: 0, q: '해야 할 큰 작업이 있는 날, 책상에 앉았다.', a: [
      ['앉자마자 첫 줄부터 쓴다', 2],
      ['물 한 잔 마시고 곧 시작한다', 1],
      ['책상 정리와 음악 고르기부터 하고 시작한다', -1],
      ['자료를 한참 뒤적이며 감을 잡다가 한두 시간 뒤에 본격적으로 한다', -2]] },
    { ax: 1, q: '여행지에서 점심 먹을 곳을 정해야 한다.', a: [
      ['별점, 리뷰 수, 거리까지 보고 정한다', 2],
      ['평점이 괜찮은 곳 중에서 가까운 곳으로 간다', 1],
      ['골목을 걷다 냄새가 좋은 곳으로 들어간다', -1],
      ['가장 끌리는 가게 앞에서 그냥 문을 연다', -2]] },
    { ax: 2, q: '휴대폰에 안 읽은 알림이 가득하다.', a: [
      ['전부 확인해서 숫자를 0으로 만든다', 2],
      ['중요한 것만 정리하고 나머지는 훑어보고 넘긴다', 1],
      ['신경 쓰이는 것만 열어 보고 나머지는 둔다', -1],
      ['숫자가 얼마든 별로 신경 쓰지 않는다', -2]] },
    { ax: 0, q: '수영장 물이 생각보다 차갑다.', a: [
      ['그냥 풍덩 들어간다', 2],
      ['발만 담갔다가 곧 들어간다', 1],
      ['물을 몸에 조금씩 끼얹으며 적응한다', -1],
      ['가장자리에서 한참 몸을 풀다가 들어간다', -2]] },
    { ax: 1, q: '방에 둘 가구를 고르고 있다.', a: [
      ['치수를 재고 배치도를 그려 본 뒤 주문한다', 2],
      ['치수는 확인하고 나머지는 취향대로 고른다', 1],
      ['사진을 보고 마음에 들면 담고 치수는 나중에 본다', -1],
      ['마음에 쏙 들면 바로 주문한다', -2]] },
    { ax: 2, q: '브라우저에 탭이 여러 개 열려 있다.', a: [
      ['다 쓰고 나면 바로 닫는다', 2],
      ['하루가 끝날 때 정리한다', 1],
      ['너무 느려졌을 때 한꺼번에 닫는다', -1],
      ['수십 개가 열린 채 며칠이 지나가기도 한다', -2]] }
  ];

  var AXES = [
    { plus: '바로 시작', minus: '천천히 시동' },
    { plus: '따져서 고름', minus: '느낌으로 고름' },
    { plus: '끝맺음 확실', minus: '열어 둔 채로' }
  ];

  function find(sign) {
    return ORDER.filter(function (k) {
      var t = TYPES[k].sign;
      return t[0] === sign[0] && t[1] === sign[1] && t[2] === sign[2];
    })[0];
  }
  // 잘 맞는 아침: 마무리 축만 반대 / 정반대: 세 축 모두 반대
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
        '<div class="sub">이 성향과 닮은 월요일 아침 루틴은</div>' +
        '<div class="result-emoji" aria-hidden="true">' + t.emoji + '</div>' +
        '<div class="result-name" style="font-size:22px">' + t.routine + '</div>' +
        '<p style="margin-bottom:0">' + t.why + '</p>' +
      '</div>' +
      '<div class="result"><ul style="margin:0">' +
        '<li>같이 있으면 균형이 맞는 아침: <strong>' + good.emoji + ' ' + good.routine + '</strong> (' + good.type + ')</li>' +
        '<li>방식이 정반대인 아침: <strong>' + bad.emoji + ' ' + bad.routine + '</strong> (' + bad.type + ')</li>' +
      '</ul></div>' +
      '<div class="btn-row">' +
        '<button class="btn btn-primary" id="shareBtn">결과 공유하기</button>' +
        '<button class="btn" id="retryBtn">' + (mine ? '다시 하기' : '나도 테스트하기') + '</button>' +
      '</div>' +
      '<div class="sub" id="shareMsg" style="margin-top:8px"></div>';
    show('result');
    $('bar').style.width = '100%';

    $('shareBtn').addEventListener('click', function () {
      var text = '나는 ' + t.type + ', 닮은 월요일 아침은 ' + t.emoji + ' ' + t.routine + '! 너는 뭐야?';
      if (navigator.share) {
        navigator.share({ title: '나와 닮은 월요일 아침 테스트', text: text, url: shareUrl }).catch(function () {});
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
