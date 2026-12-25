(function () {
  'use strict';

  // 세 가지 축: o(+ 제자리를 정해 둠 / - 손 닿는 곳에), h(+ 바로 손씀 / - 일단 지켜봄), k(+ 남겨 둠 / - 비워 냄)
  var TYPES = {
    passport: {
      sign: [1, 1, 1], emoji: '🛂', item: '여권 지갑', type: '관리형',
      tag: '제자리를 만들고, 일이 생기면 먼저 움직이고, 기록까지 남기는 사람',
      persona: '흐트러진 것을 보면 손이 먼저 가는 사람입니다. 영수증, 예약 문자, 보증서처럼 남들이 흘려보내는 것도 어디에 두었는지 알고 있고, 문제가 생기면 그 자료를 꺼내 바로 해결하죠. 함께 있는 사람들은 “그거 네가 갖고 있지?”라는 말을 자주 합니다.',
      shine: '확인할 것이 많고 실수하면 번거로워지는 일. 신청, 접수, 정산처럼 순서와 증빙이 필요한 일을 빠짐없이 끌고 갑니다.',
      tired: '모두가 “알아서 되겠지” 하고 있고 나만 챙기고 있을 때. 맡을 몫을 나눠 달라고 먼저 말해도 괜찮아요.',
      why: '꼭 필요한 것을 한곳에 모아 두고, 달라고 할 때 바로 꺼낼 수 있는 여권 지갑처럼 빈틈이 적고 든든해요.'
    },
    adapter: {
      sign: [1, 1, -1], emoji: '🔌', item: '멀티 어댑터', type: '해결형',
      tag: '정돈된 상태에서 빠르게 풀고, 끝난 일은 털어 버리는 사람',
      persona: '막힌 것을 뚫는 데서 재미를 느끼는 사람입니다. 도구와 방법을 쓰기 좋게 정리해 두었다가 일이 생기면 곧장 꺼내 쓰죠. 해결이 끝나면 오래 곱씹지 않고 다음으로 넘어갑니다. 말보다 “잠깐만, 내가 해 볼게”가 빠른 편이에요.',
      shine: '당장 답이 필요한 상황. 고장, 오류, 꼬인 일정 앞에서 침착하게 하나씩 시도해 길을 만듭니다.',
      tired: '해결보다 이야기가 길어지는 자리, 이미 끝난 일을 다시 따지는 시간. 상대는 답보다 공감을 원할 수도 있다는 것만 기억해 주세요.',
      why: '어느 나라 콘센트를 만나도 바로 맞춰 주고, 쓰고 나면 깔끔하게 접어 넣는 멀티 어댑터처럼 실용적이에요.'
    },
    note: {
      sign: [1, -1, 1], emoji: '📓', item: '여행 수첩', type: '차곡형',
      tag: '가지런히 두고, 천천히 살피며, 오래 간직하는 사람',
      persona: '서두르지 않고 차곡차곡 쌓는 사람입니다. 일이 생겨도 바로 뛰어들기보다 상황을 지켜보고 정리한 뒤 움직여요. 사진첩, 메모, 편지에는 지나온 시간이 잘 남아 있고, 친구가 잊은 일을 정확히 떠올려 놀라게 하기도 합니다.',
      shine: '긴 호흡이 필요한 일. 꾸준한 기록과 비교가 쌓여야 보이는 문제를 가장 먼저 알아챕니다.',
      tired: '당장 정하라고 재촉받을 때. “하루만 보고 말할게”처럼 시간을 미리 말해 두면 훨씬 편해져요.',
      why: '빈 페이지를 하루씩 채워 가고, 다시 펼치면 그날이 살아나는 여행 수첩처럼 차분하고 깊어요.'
    },
    pouch: {
      sign: [1, -1, -1], emoji: '👝', item: '압축 파우치', type: '정갈형',
      tag: '필요한 것만 가지런히 남기고 느긋하게 지켜보는 사람',
      persona: '많이 갖는 것보다 잘 정돈된 것을 좋아하는 사람입니다. 안 쓰는 것은 미련 없이 덜어 내고, 남은 것은 제자리에 둡니다. 소란스러운 일이 생겨도 일단 지켜보면 저절로 풀리는 것이 많다는 걸 알고 있어요. 곁에 있으면 머릿속이 정리되는 느낌을 줍니다.',
      shine: '복잡하게 불어난 일을 간단하게 만들 때. 무엇을 하지 않을지 고르는 감각이 좋습니다.',
      tired: '물건과 약속과 알림이 한꺼번에 늘어나는 시기. 덜어 낼 틈이 없으면 쉽게 피곤해져요.',
      why: '부피를 줄여 필요한 것만 반듯하게 담는 압축 파우치처럼 군더더기가 없어요.'
    },
    camera: {
      sign: [-1, 1, 1], emoji: '📸', item: '즉석카메라', type: '포착형',
      tag: '자유롭게 두고, 바로 움직이며, 순간을 붙잡는 사람',
      persona: '지금 이 순간에 반응이 빠른 사람입니다. 책상은 조금 어수선해도 재미있는 일이 보이면 누구보다 먼저 일어나고, 그 장면을 사진이든 말이든 남겨 두죠. 정리표보다 기억 속 장면으로 시간을 떠올리는 편이라, 이야깃거리가 많습니다.',
      shine: '분위기가 막 달아오르는 때. 떠오른 생각을 바로 해 보고, 지나치면 사라질 순간을 모두의 추억으로 만듭니다.',
      tired: '정해진 양식에 맞춰 같은 일을 반복할 때, 서류를 제자리에 챙겨야 할 때. 자주 잃어버리는 것 하나만큼은 자리를 정해 보세요.',
      why: '보이는 순간 바로 눌러서 한 장 남기고, 가방 어디에 넣어도 금방 꺼내 드는 즉석카메라처럼 생생해요.'
    },
    jacket: {
      sign: [-1, 1, -1], emoji: '🧥', item: '바람막이', type: '기동형',
      tag: '가볍게 걸치고 바로 나서는 사람',
      persona: '준비가 완벽해지기를 기다리지 않는 사람입니다. 일단 움직이면서 맞춰 가고, 필요 없어진 것은 바로 내려놓아요. 물건 자리는 그때그때 달라도 몸이 가볍고 판단이 빨라서, 갑작스러운 변화에 오히려 신이 납니다.',
      shine: '계획이 틀어진 순간. 다들 멈춰 있을 때 “이쪽으로 가 보자” 하고 첫발을 뗍니다.',
      tired: '회의만 길고 시작은 안 되는 상황, 지난 일을 꼼꼼히 정리해 내야 하는 작업. 끝낸 뒤 한 줄 메모만 남겨도 다음이 편해져요.',
      why: '날씨가 바뀌면 훌쩍 걸치고, 더워지면 돌돌 말아 치우는 바람막이처럼 가볍고 빨라요.'
    },
    ecobag: {
      sign: [-1, -1, 1], emoji: '🛍️', item: '접이식 에코백', type: '간직형',
      tag: '넉넉하게 품고, 흘러가는 대로 두며, 추억을 모으는 사람',
      persona: '마음이 가는 것은 일단 챙겨 두는 사람입니다. 영화표, 예쁜 포장지, 친구가 준 쪽지까지 어딘가에 남아 있어요. 급하게 손대기보다 흐름을 보며 기다리고, 분류는 느슨해도 무엇이 소중한지는 분명합니다. 사람을 있는 그대로 받아 주는 편이에요.',
      shine: '누군가 이야기를 들어 줄 사람이 필요할 때. 서두르지 않고 다 담아 주는 여유가 큰 힘이 됩니다.',
      tired: '빨리 정리하고 빨리 결정하라는 압박. 가끔은 “이건 보관, 이건 안녕” 하는 날을 정해 두면 가벼워져요.',
      why: '작게 접혀 있다가 무언가 생기면 넉넉히 품어 주는 접이식 에코백처럼 포용력이 있어요.'
    },
    slipper: {
      sign: [-1, -1, -1], emoji: '🩴', item: '슬리퍼', type: '유유형',
      tag: '편하게 두고, 느긋이 지켜보고, 가볍게 흘려보내는 사람',
      persona: '힘을 빼는 법을 아는 사람입니다. 정리는 불편해지면 하고, 작은 문제는 “두고 보자” 하며, 지나간 일은 오래 붙들지 않아요. 그래서 같이 있는 사람까지 긴장이 풀립니다. 정말 중요한 순간에는 의외로 덤덤하게 할 일을 해내죠.',
      shine: '모두가 예민해진 때. 별일 아니라는 듯한 태도가 분위기를 식히고, 차분히 다시 보게 만듭니다.',
      tired: '사소한 것까지 확인받아야 하는 환경, 계속 뭔가를 남기고 증명해야 하는 일. 미루면 커지는 일 한두 가지만 골라 먼저 해 두세요.',
      why: '아무 데나 벗어 두었다가 발만 넣으면 끝인 슬리퍼처럼 편안하고 부담이 없어요.'
    }
  };
  var ORDER = ['passport', 'adapter', 'note', 'pouch', 'camera', 'jacket', 'ecobag', 'slipper'];

  // 질문마다 한 축만 잰다. 네 답의 점수는 +2, +1, -1, -2이고, 보기 순서는 섞어서 보여 준다.
  var QUESTIONS = [
    { ax: 0, q: '집에 들어왔다. 손에 든 열쇠나 카드지갑은?', a: [
      ['늘 두는 접시나 고리에 올린다', 2],
      ['정해 둔 곳이 있지만 바쁘면 아무 데나 둔다', 1],
      ['식탁이나 책상 중 그날 가까운 곳에 둔다', -1],
      ['입은 옷 주머니에 그대로. 나갈 때 찾는다', -2]] },
    { ax: 1, q: '집 인터넷이 갑자기 끊겼다.', a: [
      ['곧바로 공유기를 껐다 켜고 선을 확인한다', 2],
      ['휴대폰으로 장애 공지가 있는지부터 찾아본다', 1],
      ['몇 분 기다려 보고 안 되면 그때 손댄다', -1],
      ['돌아오겠지 하고 오프라인으로 할 일을 한다', -2]] },
    { ax: 2, q: '휴대폰에 “저장 공간이 부족해요” 알림이 떴다.', a: [
      ['사진과 파일을 다른 곳에 옮겨서 전부 남긴다', 2],
      ['아끼는 것은 옮기고 나머지만 지운다', 1],
      ['겹치거나 흐린 것부터 골라 지운다', -1],
      ['오래된 것은 통째로 지운다. 없어도 괜찮다', -2]] },
    { ax: 0, q: '휴대폰 홈 화면의 앱들은 지금?', a: [
      ['종류별 폴더와 순서가 정해져 있다', 2],
      ['자주 쓰는 첫 화면만큼은 정리해 둔다', 1],
      ['가끔 마음먹고 치우지만 금방 다시 섞인다', -1],
      ['깔리는 대로 둔다. 필요하면 검색한다', -2]] },
    { ax: 1, q: '시킨 음식이 주문과 다르게 나왔다.', a: [
      ['바로 직원이나 가게에 알려 바꿔 달라고 한다', 2],
      ['부드럽게 확인하고 가능하면 바꾼다', 1],
      ['잠깐 보고 먹을 만하면 그냥 먹는다', -1],
      ['이것도 인연이라 생각하고 맛본다', -2]] },
    { ax: 2, q: '재미있게 본 영화가 끝났다.', a: [
      ['감상이나 별점을 어딘가에 꼭 적어 둔다', 2],
      ['좋았던 장면이나 대사 하나는 저장한다', 1],
      ['같이 본 사람과 잠깐 얘기하고 끝낸다', -1],
      ['여운만 즐기고 금방 다음 일로 넘어간다', -2]] },
    { ax: 0, q: '장을 보고 와서 냉장고를 채울 때?', a: [
      ['칸마다 자리가 있어 거기에 맞춰 넣는다', 2],
      ['유통기한 짧은 것만 앞쪽에 둔다', 1],
      ['비슷한 것끼리 대충 모아 둔다', -1],
      ['빈 곳이 보이면 거기가 자리다', -2]] },
    { ax: 1, q: '단톡방에서 약속 날짜가 며칠째 안 정해진다.', a: [
      ['내가 날짜 두세 개를 올려 투표를 연다', 2],
      ['한두 사람에게 따로 물어 슬쩍 진행시킨다', 1],
      ['누가 정리하면 그때 답한다', -1],
      ['정해지면 가고 아니면 마는 거라 그냥 둔다', -2]] },
    { ax: 2, q: '친구에게 받은 선물의 손편지는?', a: [
      ['편지만 모아 두는 상자가 있다', 2],
      ['서랍 어딘가에 넣어 버리지는 않는다', 1],
      ['사진을 찍어 두고 종이는 정리한다', -1],
      ['마음은 받았으니 때가 되면 버린다', -2]] },
    { ax: 0, q: '한창 무언가에 몰두한 책상 위 모습은?', a: [
      ['컵, 펜, 충전선이 늘 있던 자리에 있다', 2],
      ['조금 벌여 놓지만 끝나면 제자리에 돌려놓는다', 1],
      ['쌓이다가 거슬리면 한 번에 치운다', -1],
      ['어수선해도 내 손은 어디 뭐가 있는지 안다', -2]] },
    { ax: 1, q: '자주 입는 옷의 단추가 달랑거린다.', a: [
      ['발견한 김에 바로 꿰맨다', 2],
      ['그날 저녁에 손볼 것으로 정해 둔다', 1],
      ['떨어지기 전까지는 조심해서 입는다', -1],
      ['떨어지면 그때 생각한다', -2]] },
    { ax: 2, q: '지난 메신저 대화방이 잔뜩 쌓여 있다.', a: [
      ['나중에 찾아볼 수 있어 그대로 보관한다', 2],
      ['의미 있는 방은 남기고 나머지만 나간다', 1],
      ['가끔 몰아서 읽음 처리하고 정리한다', -1],
      ['끝난 방은 바로 나가야 속이 시원하다', -2]] }
  ];

  var AXES = [
    { plus: '제자리를 정해 둠', minus: '손 닿는 곳에' },
    { plus: '바로 손씀', minus: '일단 지켜봄' },
    { plus: '남겨 둠', minus: '비워 냄' }
  ];

  function find(sign) {
    return ORDER.filter(function (k) {
      var t = TYPES[k].sign;
      return t[0] === sign[0] && t[1] === sign[1] && t[2] === sign[2];
    })[0];
  }
  // 균형이 맞는 짐: 대처 축만 반대 / 정반대인 짐: 세 축 모두 반대
  function partner(key) { var s = TYPES[key].sign; return find([s[0], -s[1], s[2]]); }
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
        '<div class="sub">이 성향과 닮은 여행 짐은</div>' +
        '<div class="result-emoji" aria-hidden="true">' + t.emoji + '</div>' +
        '<div class="result-name" style="font-size:24px">' + t.item + '</div>' +
        '<p style="margin-bottom:0">' + t.why + '</p>' +
      '</div>' +
      '<div class="result"><ul style="margin:0">' +
        '<li>같이 있으면 균형이 맞는 짐: <strong>' + good.emoji + ' ' + good.item + '</strong> (' + good.type + ')</li>' +
        '<li>방식이 정반대인 짐: <strong>' + bad.emoji + ' ' + bad.item + '</strong> (' + bad.type + ')</li>' +
      '</ul></div>' +
      '<div class="btn-row">' +
        '<button class="btn btn-primary" id="shareBtn">결과 공유하기</button>' +
        '<button class="btn" id="retryBtn">' + (mine ? '다시 하기' : '나도 테스트하기') + '</button>' +
      '</div>' +
      '<div class="sub" id="shareMsg" style="margin-top:8px"></div>';
    show('result');
    $('bar').style.width = '100%';

    $('shareBtn').addEventListener('click', function () {
      var text = '나는 ' + t.type + ', 닮은 여행 짐은 ' + t.emoji + ' ' + t.item + '! 너는 뭐야?';
      if (navigator.share) {
        navigator.share({ title: '나와 닮은 여행 짐 테스트', text: text, url: shareUrl }).catch(function () {});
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
