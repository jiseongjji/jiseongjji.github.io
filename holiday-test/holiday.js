(function () {
  'use strict';

  // 세 가지 축: h(+ 손부터 댐 / - 알고 나서), m(+ 내 식으로 / - 정해진 대로), p(+ 사람에게 눈길 / - 대상에게 눈길)
  var TYPES = {
    kitchen: {
      sign: [1, 1, 1], emoji: '🍳', item: '친구 불러 냉장고 털기 요리', type: '판벌임형',
      tag: '일단 시작하고, 내 식으로 바꾸고, 사람을 끌어들이는 사람',
      persona: '계획서보다 “지금 올래?” 한마디가 빠른 사람입니다. 재료가 다 갖춰지지 않아도 있는 것으로 시작하고, 하다가 모양이 달라지면 그게 새 방법이 되죠. 곁에 있는 사람은 구경하러 왔다가 어느새 마늘을 까고 있습니다.',
      shine: '어색한 자리를 풀어야 할 때. 할 거리를 하나 만들어 모두가 손과 입을 함께 움직이게 합니다.',
      tired: '정해진 순서를 그대로 따라야 하고 말 한마디 섞을 틈도 없는 일. 중간에 잠깐 누군가와 나누는 시간을 끼워 넣어 보세요.',
      why: '있는 재료로 바로 불을 켜고, 옆 사람의 한마디에 양념이 바뀌는 냉장고 털기 요리처럼 흥이 많아요.'
    },
    room: {
      sign: [1, 1, -1], emoji: '🛋️', item: '방 구조 바꾸기', type: '개조형',
      tag: '직접 움직여 보며 내 방식대로 고쳐 나가는 사람',
      persona: '“이게 왜 여기 있지?” 싶은 것을 그냥 두지 못하는 사람입니다. 머릿속으로 오래 따지기보다 일단 옮겨 보고, 별로면 다시 옮기면 된다고 생각해요. 남이 만든 방식에도 내 손에 맞는 손질을 한 번은 더합니다.',
      shine: '오래 굳은 불편을 고칠 때. 다들 참고 쓰던 것을 눈에 보이는 결과로 바꿔 놓습니다.',
      tired: '고칠 점이 보이는데 손대면 안 되는 상황. 바꿀 수 있는 작은 범위 하나를 정해 두면 답답함이 덜해요.',
      why: '끌어 보고 돌려 보면서 내 동선에 맞는 자리를 찾는 방 구조 바꾸기처럼 거침이 없어요.'
    },
    oneday: {
      sign: [1, -1, 1], emoji: '🏺', item: '동네 원데이 클래스', type: '합류형',
      tag: '기꺼이 뛰어들고, 알려 주는 대로 익히며, 사람과 어울리는 사람',
      persona: '처음 하는 일에도 “해 볼게요”가 쉽게 나오는 사람입니다. 먼저 해 본 사람의 방법을 순순히 따라가며 금방 손에 익히고, 옆자리와 말을 트는 것도 어렵지 않아요. 덕분에 어느 모임에 가도 빨리 섞입니다.',
      shine: '새 팀, 새 모임의 첫 주. 배우려는 태도와 붙임성으로 빠르게 자기 자리를 만듭니다.',
      tired: '설명도 동료도 없이 혼자 알아내야 하는 일. 처음 한 번만 보여 달라고 부탁해도 괜찮아요.',
      why: '선생님 손을 따라 흙을 빚고, 옆 사람 작품을 보며 같이 웃는 원데이 클래스처럼 열려 있어요.'
    },
    kit: {
      sign: [1, -1, -1], emoji: '🧩', item: '설명서 따라 블록 조립', type: '조립형',
      tag: '손을 움직이며 순서대로 하나씩 맞춰 가는 사람',
      persona: '생각이 복잡할수록 손에 잡히는 일을 찾는 사람입니다. 정해진 순서를 믿고 1번부터 차근차근 해 나가며, 딱 맞아 들어가는 순간에 조용히 뿌듯해해요. 말은 적어도 맡은 것은 모양이 나오게 해 둡니다.',
      shine: '손이 많이 가고 순서가 중요한 일. 남들이 지치는 반복 구간도 흔들림 없이 채워 갑니다.',
      tired: '기준이 수시로 바뀌고 “적당히 알아서”를 요구받을 때. 끝 모양이 무엇인지 먼저 물어보세요.',
      why: '그림대로 한 조각씩 끼우면 어느새 형태가 서는 블록 조립처럼 착실해요.'
    },
    course: {
      sign: [-1, 1, 1], emoji: '🗺️', item: '내가 짠 코스로 친구와 동네 나들이', type: '안내형',
      tag: '미리 알아본 뒤 함께할 사람에게 맞춰 내 식으로 짜는 사람',
      persona: '누가 무엇을 좋아하는지 기억해 두는 사람입니다. 후기와 지도를 살펴보되 남의 추천 목록을 그대로 쓰지는 않고, 같이 갈 사람 얼굴을 떠올리며 순서를 다시 짭니다. “네가 정하면 실패가 없어”라는 말을 듣곤 해요.',
      shine: '여러 사람의 취향이 엇갈릴 때. 각자 하나씩은 좋아할 길을 찾아냅니다.',
      tired: '애써 준비한 것이 당일 기분으로 흩어질 때. 비워 두는 칸 하나를 처음부터 넣어 두면 덜 서운해요.',
      why: '충분히 살핀 뒤 한 사람 한 사람에게 맞춰 잇는 나만의 나들이 코스처럼 세심해요.'
    },
    dig: {
      sign: [-1, 1, -1], emoji: '🔭', item: '궁금한 것 하나 끝까지 파고들기', type: '탐구형',
      tag: '충분히 알아본 다음 나만의 방법을 세우는 사람',
      persona: '“원래 그런 거야”라는 답에 잘 만족하지 않는 사람입니다. 원리를 찾아 읽고, 여러 설명을 견줘 본 뒤, 자기만의 정리법이나 요령을 만들어 냅니다. 관심이 붙은 주제라면 시간이 어떻게 가는지 모릅니다.',
      shine: '아무도 답을 모르는 문제 앞. 끈기 있게 근거를 모아 남다른 해법을 내놓습니다.',
      tired: '흥미 없는 이야기에 맞장구를 오래 쳐야 할 때, 이유 없이 따르라는 말을 들을 때. 혼자 생각할 틈을 챙겨 두세요.',
      why: '검색 한 번이 문서 열 개로 이어지고, 끝에는 나만의 노트가 남는 파고들기처럼 깊어요.'
    },
    lunch: {
      sign: [-1, -1, 1], emoji: '🍲', item: '예약해 둔 식당에서 가족과 긴 점심', type: '배려형',
      tag: '미리 살피고, 검증된 방법을 골라, 곁의 사람을 챙기는 사람',
      persona: '누군가 불편하지 않을지를 먼저 떠올리는 사람입니다. 영업시간과 자리, 못 먹는 음식까지 확인해 두고, 모험보다 믿을 만한 선택을 해요. 덕분에 함께하는 사람은 아무 걱정 없이 이야기에만 집중할 수 있습니다.',
      shine: '빠뜨리면 여러 사람이 곤란해지는 일을 맡았을 때. 조용히 챙겨 두어 모두를 편하게 합니다.',
      tired: '준비할 틈 없이 갑자기 바뀌는 일정, 챙긴 것이 당연하게 여겨질 때. 이번엔 다른 사람에게 맡겨 봐도 좋아요.',
      why: '미리 잡아 둔 자리에서 천천히 안부를 나누는 긴 점심처럼 따뜻하고 믿음직해요.'
    },
    library: {
      sign: [-1, -1, -1], emoji: '📚', item: '도서관에서 보내는 하루', type: '정독형',
      tag: '차분히 읽고 확인하며, 정석대로 쌓아 가는 사람',
      persona: '급하게 아는 척하지 않는 사람입니다. 믿을 만한 자료를 찾아 처음부터 읽고, 기본을 제대로 익힌 다음에 움직여요. 주변이 시끄러워도 자기 속도를 지키고, 한 번 이해한 것은 오래갑니다.',
      shine: '정확해야 하는 일. 조건과 예외를 꼼꼼히 읽어 남들이 놓친 한 줄을 찾아냅니다.',
      tired: '생각할 틈도 없이 바로 말하고 바로 해 보라는 분위기. “확인하고 알려 줄게”라고 시간을 벌어 두세요.',
      why: '조용한 자리에서 한 장씩 넘기다 보면 해가 기우는 도서관의 하루처럼 단단해요.'
    }
  };
  var ORDER = ['kitchen', 'room', 'oneday', 'kit', 'course', 'dig', 'lunch', 'library'];

  // 질문마다 한 축만 잰다. 네 답의 점수는 +2, +1, -1, -2이고, 보기 순서는 섞어서 보여 준다.
  var QUESTIONS = [
    { ax: 0, q: '새로 산 작은 가전이 도착했다.', a: [
      ['상자를 열자마자 전원을 꽂고 버튼을 눌러 본다', 2],
      ['그림 안내만 훑고 켜 본다', 1],
      ['필요한 기능이 적힌 쪽을 먼저 읽는다', -1],
      ['주의 사항부터 설명서를 읽고 나서 켠다', -2]] },
    { ax: 1, q: '라면을 끓일 때 나는?', a: [
      ['물도 순서도 넣는 것도 내 비법이 있다', 2],
      ['그날 먹고 싶은 걸 하나쯤 더한다', 1],
      ['거의 봉지대로, 계란 정도만 넣는다', -1],
      ['물 양과 시간은 봉지에 적힌 대로 맞춘다', -2]] },
    { ax: 2, q: '길에서 새로 문 연 가게를 지나친다. 먼저 눈에 들어오는 건?', a: [
      ['일하는 사람의 표정과 안에서 웃는 손님들', 2],
      ['누가 어떤 마음으로 열었을까 하는 생각', 1],
      ['간판과 가게 안 꾸밈새', -1],
      ['무엇을 파는지, 가격표와 영업시간', -2]] },
    { ax: 0, q: '처음 보는 무인 주문기 앞에 섰다.', a: [
      ['이것저것 눌러 보며 길을 찾는다', 2],
      ['큰 버튼부터 눌러 보고 막히면 살핀다', 1],
      ['화면 전체를 한 번 훑고 누른다', -1],
      ['앞사람이 하는 것을 보거나 안내문을 먼저 읽는다', -2]] },
    { ax: 1, q: '늘 해 오던 방식이 있는 일을 새로 맡았다.', a: [
      ['시작부터 내게 편한 방식으로 바꾼다', 2],
      ['해 보면서 번거로운 부분은 고친다', 1],
      ['한동안은 그대로 하고 정말 불편하면 말을 꺼낸다', -1],
      ['이유가 있어 굳은 방식이라 보고 그대로 따른다', -2]] },
    { ax: 2, q: '친구가 요즘 푹 빠진 것이 있다고 말한다.', a: [
      ['누구랑 하는지, 거기 사람들은 어떤지 묻는다', 2],
      ['어쩌다 빠졌고 기분이 어떤지 묻는다', 1],
      ['그게 뭐가 재미있는 구조인지 묻는다', -1],
      ['이름을 적어 두고 어떤 것인지 직접 찾아본다', -2]] },
    { ax: 0, q: '쓰던 앱이 업데이트되어 화면이 확 바뀌었다.', a: [
      ['아무 데나 눌러 보며 금방 익힌다', 2],
      ['자주 쓰는 기능부터 찾아 눌러 본다', 1],
      ['바뀐 점 안내를 넘기지 않고 본다', -1],
      ['정리된 설명 글을 찾아 읽고 써 본다', -2]] },
    { ax: 1, q: '빈 노트 첫 장을 펼쳤다.', a: [
      ['내가 만든 기호와 배치로 마음대로 쓴다', 2],
      ['날짜만 적고 나머지는 그때그때 다르게', 1],
      ['제목과 번호를 달아 깔끔하게 쓴다', -1],
      ['잘 알려진 정리법을 골라 그대로 지킨다', -2]] },
    { ax: 2, q: '오늘 하루를 떠올리면 주로 남는 장면은?', a: [
      ['누군가 한 말이나 지은 표정', 2],
      ['누구와 함께였는지', 1],
      ['처리한 일이나 새로 알게 된 것', -1],
      ['본 풍경, 들은 소리, 만진 물건', -2]] },
    { ax: 0, q: '화분을 하나 선물받았다.', a: [
      ['일단 물을 주고 자리를 옮겨 가며 지켜본다', 2],
      ['흙을 만져 보고 감으로 돌본다', 1],
      ['이름 정도는 확인하고 돌본다', -1],
      ['물 주기와 햇빛 조건을 먼저 알아본다', -2]] },
    { ax: 1, q: '친구에게 줄 선물을 포장한다.', a: [
      ['집에 있는 것으로 세상에 하나뿐인 모양을 낸다', 2],
      ['기본 포장에 그림이나 장식을 더한다', 1],
      ['무난한 포장지로 반듯하게 싼다', -1],
      ['가게 포장이나 알려진 접는 법 그대로 한다', -2]] },
    { ax: 2, q: '신기한 사실을 하나 알게 됐다.', a: [
      ['당장 누군가에게 말하고 싶다', 2],
      ['좋아할 만한 사람이 떠올라 보내 준다', 1],
      ['저장해 뒀다가 말 나오면 꺼낸다', -1],
      ['혼자 더 찾아보느라 말할 생각을 잊는다', -2]] }
  ];

  var AXES = [
    { plus: '손부터 댐', minus: '알고 나서' },
    { plus: '내 식으로', minus: '정해진 대로' },
    { plus: '사람에게 눈길', minus: '대상에게 눈길' }
  ];

  function find(sign) {
    return ORDER.filter(function (k) {
      var t = TYPES[k].sign;
      return t[0] === sign[0] && t[1] === sign[1] && t[2] === sign[2];
    })[0];
  }
  // 균형이 맞는 휴일: 익히는 법만 반대 / 정반대인 휴일: 세 축 모두 반대
  function partner(key) { var s = TYPES[key].sign; return find([-s[0], s[1], s[2]]); }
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
        '<div class="sub">이 성향과 닮은 휴일은</div>' +
        '<div class="result-emoji" aria-hidden="true">' + t.emoji + '</div>' +
        '<div class="result-name" style="font-size:24px">' + t.item + '</div>' +
        '<p style="margin-bottom:0">' + t.why + '</p>' +
      '</div>' +
      '<div class="result"><ul style="margin:0">' +
        '<li>같이 있으면 균형이 맞는 휴일: <strong>' + good.emoji + ' ' + good.item + '</strong> (' + good.type + ')</li>' +
        '<li>방식이 정반대인 휴일: <strong>' + bad.emoji + ' ' + bad.item + '</strong> (' + bad.type + ')</li>' +
      '</ul></div>' +
      '<div class="btn-row">' +
        '<button class="btn btn-primary" id="shareBtn">결과 공유하기</button>' +
        '<button class="btn" id="retryBtn">' + (mine ? '다시 하기' : '나도 테스트하기') + '</button>' +
      '</div>' +
      '<div class="sub" id="shareMsg" style="margin-top:8px"></div>';
    show('result');
    $('bar').style.width = '100%';

    $('shareBtn').addEventListener('click', function () {
      var text = '나는 ' + t.type + ', 닮은 휴일은 ' + t.emoji + ' ' + t.item + '! 너는 뭐야?';
      if (navigator.share) {
        navigator.share({ title: '나와 닮은 휴일 보내기 테스트', text: text, url: shareUrl }).catch(function () {});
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
  if (shared && Object.prototype.hasOwnProperty.call(TYPES, shared)) renderResult(shared, null);
})();
