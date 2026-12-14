(function () {
  'use strict';

  // 세 가지 축: n(+ 새것 시도 / - 익숙한 것), s(+ 느긋하게 머묾 / - 빠르게 처리), t(+ 나를 위한 작은 사치 / - 담백·알뜰)
  var TYPES = {
    latte: {
      sign: [1, 1, 1], emoji: '☕', menu: '시즌 한정 시그니처 라떼', type: '모험형',
      tag: '새 메뉴판 앞에서 눈이 반짝이는 사람',
      persona: '카페에 들어가면 가장 먼저 “이번 달 신메뉴”를 찾는 사람입니다. 처음 보는 가게, 처음 보는 작품, 처음 가 보는 동네가 반갑고, 그걸 서두르지 않고 충분히 즐기는 편이에요. 기분 좋은 일에는 돈과 시간을 아끼지 않아서 주변에서는 “너랑 가면 항상 새로운 데 간다”고 말해요.',
      shine: '모임에서 “뭐 하지?” 하며 다들 멈춰 있을 때. 새로 생긴 가게, 요즘 뜨는 전시, 안 가 본 산책길을 척척 꺼내 놓는 역할이 잘 어울려요.',
      tired: '매일 똑같은 일과가 이어지거나 정해진 틀 안에서 서둘러야 할 때. 새로움이 없는 날이 길어지면 쉽게 시들해지고, 충동적으로 질러 놓고 뒤늦게 통장을 보기도 해요.',
      why: '계절마다 새 옷을 입고 나오는 시그니처 라떼는, 맛볼 가치가 있다면 가격과 시간을 따지지 않는 당신과 닮았어요.',
      good: 'americano', bad: 'tea'
    },
    drip: {
      sign: [1, 1, -1], emoji: '🫖', menu: '산미 있는 핸드드립', type: '탐구형',
      tag: '새로운 걸 천천히, 깊게 파는 사람',
      persona: '관심이 생기면 후기와 자료를 찾아 끝까지 비교해 보는 사람입니다. 같은 취미라도 처음 보는 방식이나 도구를 시도해 보지만, 겉치레에는 돈을 쓰지 않고 정말 마음에 드는 것에만 투자해요. 서두르지 않고 한 가지에 오래 머물러서, 어느새 주변에서 “그건 네가 제일 잘 알지”라는 말을 듣게 됩니다.',
      shine: '정답이 없는 주제를 파고들 때. 취미, 공부, 장비 고르기처럼 혼자 시간을 들여 비교하고 정리하는 일에서 두각을 나타내요.',
      tired: '빠르게 결정하라고 재촉받을 때, 충분히 알아보지 못한 채 선택해야 할 때. 알아보다 시간이 훌쩍 가서 정작 결정이 늦어지는 일도 있어요.',
      why: '원두와 추출 방법을 하나씩 바꿔 가며 맛을 찾아가는 핸드드립처럼, 천천히 깊게 파고드는 모습이 닮았어요.',
      good: 'tea', bad: 'mocha'
    },
    ade: {
      sign: [1, -1, 1], emoji: '🍹', menu: '과일 에이드', type: '산뜻형',
      tag: '가볍게 시도하고, 기분 좋게 쓰는 사람',
      persona: '궁금하면 일단 해 보고, 좋으면 바로 사는 사람입니다. 결정도 빠르고 움직임도 가벼워서 약속이 생기면 금세 일정이 잡혀요. 새로운 걸 좋아하지만 오래 붙잡고 있기보다 한 번 해 보고 다음으로 넘어가는 편이라, 해 본 것의 가짓수가 많습니다. 소소한 기분 전환에는 기꺼이 지갑을 열어요.',
      shine: '분위기를 환기해야 할 때. 지루해진 자리에서 “우리 이거 해 볼래?” 하고 판을 바꾸는 사람이 당신이에요.',
      tired: '정해진 순서대로 오래 앉아 있어야 하는 일, 한 가지를 끈기 있게 이어가야 하는 시기. 흥미가 식으면 금방 다른 걸 찾게 돼요.',
      why: '톡 쏘고 시원하게 넘어가며 기분부터 환기시키는 과일 에이드처럼, 가볍고 산뜻하게 분위기를 바꿔요.',
      good: 'vanilla', bad: 'americano'
    },
    cold: {
      sign: [1, -1, -1], emoji: '🧊', menu: '새 원두 콜드브루', type: '발굴형',
      tag: '새로운 것도 효율적으로 찾아내는 사람',
      persona: '남들이 아직 모르는 좋은 걸 먼저 찾아내는 사람입니다. 후기를 빠르게 훑고, 가성비가 맞는다 싶으면 바로 결정해요. 새로운 도구와 방법도 잘 받아들이지만 필요 없는 지출은 단호하게 줄입니다. 시간도 돈도 낭비 없이 쓰는 편이라 일처리가 깔끔하다는 말을 자주 들어요.',
      shine: '정보를 빠르게 모아 가장 좋은 선택지를 골라야 할 때. 여행 일정, 장비 구매, 업무 도구 고르기에서 “이거 괜찮더라”라고 한마디를 꺼내면 신뢰가 가요.',
      tired: '비효율적인 회의, 결정은 미루고 이야기만 길어지는 자리. 느긋하게 즐기는 시간이 필요한 사람 앞에서는 은근히 마음이 급해지기도 해요.',
      why: '한 번 우려 두면 필요할 때 바로 꺼내 쓰는 콜드브루처럼, 미리 알아보고 군더더기 없이 움직여요.',
      good: 'mocha', bad: 'latte'
    },
    vanilla: {
      sign: [-1, 1, 1], emoji: '🍰', menu: '바닐라 라떼와 조각 케이크', type: '포근형',
      tag: '아는 맛을 가장 제대로 즐기는 사람',
      persona: '좋아하는 가게와 좋아하는 메뉴가 분명한 사람입니다. 새로운 걸 찾아 헤매기보다 이미 검증된 좋은 것을 느긋하게, 가끔은 조금 호사스럽게 즐겨요. 단골 가게에서 자주 앉는 자리가 있고, 주말에는 약속 없이 푹 쉬는 시간을 소중하게 지킵니다. 내 기분을 챙기는 작은 사치에는 인색하지 않아요.',
      shine: '지친 사람이 쉬어 갈 곳이 필요할 때. 편한 자리, 익숙한 메뉴, 여유로운 시간을 알아서 마련해 주는 사람으로 가까운 이들에게 “너랑 있으면 마음이 놓여”라는 말을 들어요.',
      tired: '갑작스러운 일정 변경, 모르는 곳에서 서둘러 움직여야 하는 상황. 익숙한 리듬이 깨지는 날이 이어지면 평소보다 쉽게 지쳐요.',
      why: '달콤하고 부드러운 맛이 예상대로 와 주는 바닐라 라떼와 케이크처럼, 안심되는 편안함을 건네요.',
      good: 'ade', bad: 'cold'
    },
    tea: {
      sign: [-1, 1, -1], emoji: '🍵', menu: '따뜻한 유자차', type: '고요형',
      tag: '조용하고 담백하게, 오래 머무는 사람',
      persona: '시끄러운 곳보다 조용한 자리, 새로운 자극보다 익숙한 평온을 좋아하는 사람입니다. 필요한 것만 갖추고 사는 편이라 군더더기가 없고, 일상의 리듬이 일정해요. 한자리에 오래 앉아 책을 읽거나 생각을 정리하는 시간을 즐기고, 말수는 적어도 곁에 있으면 마음이 편해지는 사람으로 기억돼요.',
      shine: '다들 허둥대는 자리에서 중심을 잡아야 할 때. 서두르지 않는 태도 하나만으로 주변을 진정시키고, 꾸준함이 필요한 일을 끝까지 이어 가요.',
      tired: '새로운 환경에 갑자기 던져지거나, 빠른 결정을 연달아 요구받는 시기. 변화가 많은 날에는 혼자 있는 시간이 꼭 필요해요.',
      why: '뜨거운 물에 천천히 우러나 오래 온기를 남기는 유자차처럼, 요란하지 않지만 곁에 있으면 따뜻해요.',
      good: 'drip', bad: 'latte'
    },
    mocha: {
      sign: [-1, -1, 1], emoji: '🧋', menu: '아이스 카페모카', type: '충전형',
      tag: '바쁜 하루에 확실한 보상을 주는 사람',
      persona: '평소에는 정해진 루틴대로 빠르게 일을 처리하고, 그 대신 중간중간 확실한 보상을 챙기는 사람입니다. 새로운 걸 찾아 헤매기보다 내가 좋아하는 게 뭔지 이미 알고 있어서, 그걸 좋은 타이밍에 아낌없이 즐겨요. 퇴근길 간식, 금요일 저녁 메뉴처럼 하루의 “충전 포인트”를 놓치지 않습니다.',
      shine: '해야 할 일이 쌓여 있을 때. 우선순위를 정하고 척척 처리한 뒤 “이제 쉬자”를 말할 수 있는 사람이라 팀의 리듬을 잡아 줘요.',
      tired: '보상 없이 길게 이어지는 일, 변수가 많아 루틴이 무너지는 시기. 충전 포인트가 사라지면 평소보다 훨씬 빨리 지쳐요.',
      why: '진하고 달콤하게 한 번에 에너지를 채워 주는 아이스 카페모카처럼, 바쁜 하루에 확실한 충전을 책임져요.',
      good: 'cold', bad: 'drip'
    },
    americano: {
      sign: [-1, -1, -1], emoji: '🥤', menu: '아이스 아메리카노', type: '한결형',
      tag: '고민 없이 한결같은 사람',
      persona: '메뉴판을 보기도 전에 “아이스 아메리카노요”가 나오는 사람입니다. 고르는 데 쓰는 에너지를 아껴서 다른 곳에 쓰는 편이고, 익숙한 것이 가장 효율적이라고 믿어요. 일처리가 빠르고 군더더기 없어서 같이 일하면 편하다는 말을 듣지만, 정작 본인은 큰 변화 없는 일상이 제일 마음 편합니다.',
      shine: '정해진 일을 정확하고 빠르게 해내야 할 때. 꾸준한 루틴이 필요한 업무, 반복되는 작업, 마감 관리에서 가장 믿음직해요.',
      tired: '선택지가 너무 많은 상황, 갑자기 바뀐 계획, 오래 앉아 의미 없이 이어지는 대화. 결정을 계속 요구받으면 평소보다 빨리 지쳐요.',
      why: '재료도 맛도 단순하지만 어느 자리에서나 어울리는 아이스 아메리카노처럼, 한결같아서 믿을 수 있어요.',
      good: 'latte', bad: 'ade'
    }
  };
  var ORDER = ['latte', 'drip', 'ade', 'cold', 'vanilla', 'tea', 'mocha', 'americano'];

  // 질문마다 한 축만 잰다. 네 답의 점수는 +2, +1, -1, -2이고, 보기 순서는 섞어 두었다.
  var QUESTIONS = [
    { ax: 0, q: '넷플릭스를 켰다. 오늘 밤에 볼 건?', a: [
      ['예전에 봤던 시리즈를 또 정주행한다', -2],
      ['추천 목록 맨 위에 뜬 처음 보는 작품을 튼다', 1],
      ['보던 장르 안에서 안 본 작품을 고른다', -1],
      ['제목도 처음 듣는 해외 작품에 도전한다', 2]] },
    { ax: 1, q: '약속 장소에 40분이나 일찍 도착했다.', a: [
      ['일찍 온 김에 메일이나 급한 일부터 처리한다', -2],
      ['근처를 천천히 걸으며 구경한다', 2],
      ['가까운 일 하나만 해치우고 시간 맞춰 간다', -1],
      ['앉을 곳을 찾아 멍하니 시간을 보낸다', 1]] },
    { ax: 2, q: '월급날(혹은 용돈 받은 날) 저녁 메뉴는?', a: [
      ['평소와 똑같이 먹는다. 월급날이라고 달라질 건 없다', -2],
      ['오늘은 평소 못 먹던 걸 시킨다', 2],
      ['일단 저축부터 하고, 나머지로 소소하게 먹는다', -1],
      ['디저트나 음료만 하나 더 곁들인다', 1]] },
    { ax: 0, q: '점심시간, 오늘은 어디서 먹을까?', a: [
      ['회사 근처에 새로 생긴 가게부터 가 본다', 2],
      ['늘 가던 곳 중에서 고른다', -2],
      ['후기가 좋으면 새 가게도 가 본다', 1],
      ['가던 곳 위주지만 한 달에 한두 번만 새 곳을 간다', -1]] },
    { ax: 1, q: '친구와 식당에서 밥을 다 먹고 난 뒤.', a: [
      ['디저트까지 시켜서 한 시간쯤 더 이야기한다', 1],
      ['계산하고 바로 일어난다', -2],
      ['대화가 이어지면 그대로 눌러앉는다. 시간은 상관없다', 2],
      ['다 먹었다 싶으면 슬슬 일어나는 분위기를 만든다', -1]] },
    { ax: 2, q: '장바구니 금액이 무료배송 기준에 조금 모자란다.', a: [
      ['그냥 배송비를 낸다. 필요한 것만 산다', -2],
      ['찜해 둔 것 중 하나를 같이 담는다', 1],
      ['다음에 살 생필품을 미리 담아 채운다', -1],
      ['이참에 갖고 싶던 걸 하나 더 담는다', 2]] },
    { ax: 0, q: '휴대폰을 새로 샀다. 앱 배치와 설정은?', a: [
      ['이전 폰 그대로 복원한다. 손에 익은 게 최고다', -2],
      ['복원한 뒤 이것저것 설정을 바꿔 본다', 1],
      ['새 마음으로 처음부터 다시 정리한다', 2],
      ['거의 그대로 복원하고 쓰지 않던 앱만 정리한다', -1]] },
    { ax: 1, q: '평소 영상(강의·유튜브)을 볼 때 재생 속도는?', a: [
      ['기본 속도로 본다. 말 사이 쉬는 부분도 좋다', 2],
      ['1.5배속 이상으로 핵심만 본다', -2],
      ['보통은 기본이고, 재미없는 부분만 건너뛴다', 1],
      ['1.25배속 정도로 약간 빠르게 본다', -1]] },
    { ax: 2, q: '2박 3일 여행 숙소를 고른다. 기준은?', a: [
      ['잠만 자면 되니 가장 저렴하고 깔끔한 곳', -2],
      ['숙소 컨디션이 여행의 반이다. 좋은 곳으로 간다', 2],
      ['후기 좋은 가성비 숙소를 찾는다', -1],
      ['적당히 좋은 곳이면 조금 더 내도 괜찮다', 1]] },
    { ax: 0, q: '다음 휴가 여행지를 고른다.', a: [
      ['작년에 좋았던 곳에 또 간다', -2],
      ['가 봤던 곳이지만 이번엔 못 본 코스를 추가한다', -1],
      ['한 번도 안 가 본 나라나 도시로 간다', 2],
      ['안 가 본 곳이되 교통과 숙소가 편한 곳으로 간다', 1]] },
    { ax: 1, q: '평일 아침, 눈을 뜬 순간부터 집을 나설 때까지.', a: [
      ['할 일 순서가 정해져 있어서 10분 안에 끝난다', -2],
      ['커피나 음악으로 조용한 시간을 꼭 갖고 나간다', 2],
      ['여유 있게 일어나서 천천히 준비한다', 1],
      ['늦지 않을 만큼만 자고 서둘러 나간다', -1]] },
    { ax: 2, q: '새 운동화가 필요하다. 어떻게 고를까?', a: [
      ['기본 디자인에 튼튼한 걸 하나 산다', -2],
      ['가격에 상관없이 신으면 기분 좋아지는 걸 고른다', 2],
      ['세일할 때 가격 맞는 걸 산다', -1],
      ['마음에 쏙 들면 조금 비싸도 산다', 1]] }
  ];

  var AXES = [
    { plus: '새로운 것에 도전', minus: '익숙한 것이 편함' },
    { plus: '느긋하게 머무름', minus: '빠르게 처리' },
    { plus: '나를 위한 작은 사치', minus: '담백하고 알뜰' }
  ];

  // answers: 질문 순서대로 고른 보기 번호. 축 합이 0이면 그 축의 마지막 질문 답을 따른다.
  function score(answers) {
    var sum = [0, 0, 0], last = [0, 0, 0];
    answers.forEach(function (j, i) {
      var q = QUESTIONS[i], v = q.a[j][1];
      sum[q.ax] += v;
      last[q.ax] = v;
    });
    var sign = sum.map(function (s, k) { return s > 0 ? 1 : s < 0 ? -1 : (last[k] > 0 ? 1 : -1); });
    var key = ORDER.filter(function (k) {
      var t = TYPES[k].sign;
      return t[0] === sign[0] && t[1] === sign[1] && t[2] === sign[2];
    })[0];
    return { key: key, sum: sum };
  }

  // 분포 점검용 (node에서 require)
  if (typeof document === 'undefined') {
    if (typeof module !== 'undefined') module.exports = { TYPES: TYPES, ORDER: ORDER, QUESTIONS: QUESTIONS, score: score };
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
    var good = TYPES[t.good], bad = TYPES[t.bad];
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
        '<div class="sub">이 성향과 닮은 카페 메뉴는</div>' +
        '<div class="result-emoji" aria-hidden="true">' + t.emoji + '</div>' +
        '<div class="result-name" style="font-size:24px">' + t.menu + '</div>' +
        '<p style="margin-bottom:0">' + t.why + '</p>' +
      '</div>' +
      '<div class="result"><ul style="margin:0">' +
        '<li>같이 가면 편한 메뉴: <strong>' + good.emoji + ' ' + good.menu + '</strong> (' + good.type + ')</li>' +
        '<li>취향이 부딪히기 쉬운 메뉴: <strong>' + bad.emoji + ' ' + bad.menu + '</strong> (' + bad.type + ')</li>' +
      '</ul></div>' +
      '<div class="btn-row">' +
        '<button class="btn btn-primary" id="shareBtn">결과 공유하기</button>' +
        '<button class="btn" id="retryBtn">' + (mine ? '다시 하기' : '나도 테스트하기') + '</button>' +
      '</div>' +
      '<div class="sub" id="shareMsg" style="margin-top:8px"></div>';
    show('result');
    $('bar').style.width = '100%';

    $('shareBtn').addEventListener('click', function () {
      var text = '나는 ' + t.type + ', 닮은 카페 메뉴는 ' + t.emoji + ' ' + t.menu + '! 너는 뭐야?';
      if (navigator.share) {
        navigator.share({ title: '나와 닮은 카페 메뉴 테스트', text: text, url: shareUrl }).catch(function () {});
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
  if (shared && TYPES[shared]) renderResult(shared, null);
})();
