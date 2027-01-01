(function () {
  'use strict';

  // 세 가지 축: g(+ 남부터 챙김 / - 내 몫부터), r(+ 적어 둠 / - 감으로 기억), f(+ 바로 바로잡음 / - 그대로 둠)
  var TYPES = {
    highlighter: {
      sign: [1, 1, 1], emoji: '🖍️', item: '형광펜', type: '짚어 주는형',
      tag: '남의 일도 눈여겨보고, 적어 두었다가, 중요한 곳을 바로 짚어 주는 사람',
      persona: '“이거 날짜 바뀌었던데?” 하고 먼저 말해 주는 사람입니다. 함께 하는 일의 조건과 약속을 적어 두고, 어긋난 데가 보이면 미루지 않고 알려요. 잔소리가 되지 않게 꼭 필요한 한 줄만 골라 말하려고 애씁니다.',
      shine: '여럿이 함께 준비하는 일. 놓치기 쉬운 한 줄을 미리 밝혀 두어 다 같이 헛걸음하지 않게 합니다.',
      tired: '짚어 준 것이 간섭처럼 받아들여질 때. “알려 줄까?” 하고 먼저 물으면 서로 편해져요.',
      why: '긴 글에서 꼭 봐야 할 곳에 색을 입혀 남의 눈까지 도와주는 형광펜처럼 또렷해요.'
    },
    memo: {
      sign: [1, 1, -1], emoji: '🗒️', item: '포스트잇', type: '쪽지형',
      tag: '사람들의 사정을 기억하려 적어 두되, 어긋난 것은 너그럽게 넘기는 사람',
      persona: '친구가 지나가듯 한 말을 어딘가에 남겨 두는 사람입니다. 생일, 못 먹는 음식, 요즘 걱정거리를 챙기지만, 상대가 약속을 조금 틀려도 굳이 따지지 않아요. 고치라고 하기보다 조용히 덧붙여 두는 편입니다.',
      shine: '누군가 돌봄이 필요할 때. 말하지 않아도 지난번 이야기를 기억해 안부를 건넵니다.',
      tired: '챙긴 것이 쌓이는데 돌아오는 것이 없을 때. 내 이름 앞으로도 쪽지 한 장을 남겨 보세요.',
      why: '가볍게 붙였다가 필요할 때 다시 보는 포스트잇처럼 부담 없이 다정해요.'
    },
    tape: {
      sign: [1, -1, 1], emoji: '🩹', item: '투명 테이프', type: '손 보태는형',
      tag: '눈앞의 사람이 곤란하면 생각보다 손이 먼저 나가는 사람',
      persona: '기록보다 눈치가 빠른 사람입니다. 누가 짐을 놓치거나 말이 엇갈리는 순간을 바로 알아채고, 그 자리에서 붙들어 줘요. 지나고 나면 “내가 뭘 했더라?” 할 만큼 자연스럽게 돕습니다.',
      shine: '갑자기 일이 틀어졌을 때. 따지기 전에 먼저 수습해서 분위기를 이어 붙입니다.',
      tired: '여기저기 붙들다 보니 정작 내 일이 밀릴 때. 한 번은 “오늘은 어려워”라고 말해도 괜찮아요.',
      why: '벌어진 틈을 보면 바로 쭉 뜯어 붙이는 투명 테이프처럼 손이 빨라요.'
    },
    mug: {
      sign: [1, -1, -1], emoji: '☕', item: '머그컵', type: '곁지기형',
      tag: '따지지 않고 곁에 머물며 상대의 속도에 맞추는 사람',
      persona: '해결책을 내놓기 전에 먼저 옆에 앉는 사람입니다. 세세한 날짜나 실수는 잘 남겨 두지 않지만, 그날 상대의 기분은 오래 기억해요. 틀린 말을 해도 “그럴 수 있지” 하고 끝까지 들어 줍니다.',
      shine: '누군가 지쳐 있을 때. 아무것도 고치려 들지 않는 태도가 가장 큰 도움이 됩니다.',
      tired: '다들 내게 털어놓기만 하고 내 얘기는 물어보지 않을 때. 먼저 “나도 들어 줘” 해 보세요.',
      why: '손에 쥐고 있으면 마음이 풀리는 따뜻한 머그컵처럼 편안해요.'
    },
    ruler: {
      sign: [-1, 1, 1], emoji: '📏', item: '자', type: '반듯형',
      tag: '내 일의 기준을 적어 두고, 어긋나면 바로 맞추는 사람',
      persona: '“대충 이쯤”이 조금 불편한 사람입니다. 해야 할 것과 마감, 써 둔 돈을 남겨 두고, 계획에서 벗어나면 그날 안에 다시 맞춰요. 남에게 강요하지는 않지만 맡은 몫의 치수는 정확합니다.',
      shine: '숫자와 조건이 중요한 일. 어림짐작으로 생기는 실수를 줄여 줍니다.',
      tired: '기준 없이 “느낌으로” 가자고 할 때, 내 실수가 하나 나왔을 때. 1밀리쯤은 남겨도 결과는 멀쩡해요.',
      why: '눈금을 대고 곧은 선을 긋는 자처럼 믿을 만해요.'
    },
    calendar: {
      sign: [-1, 1, -1], emoji: '📅', item: '탁상 달력', type: '차곡형',
      tag: '내 속도로 하나씩 남기며, 밀린 날에도 조급해하지 않는 사람',
      persona: '작은 기록이 쌓이는 것을 좋아하는 사람입니다. 오늘 한 것에 표시를 하고 다음 날짜를 적어 두지만, 하루를 건너뛰었다고 처음부터 다시 하지는 않아요. 빈칸은 빈칸대로 두고 다음 장으로 갑니다.',
      shine: '오래 걸리는 일. 꾸준히 이어 가며 어디까지 왔는지 알고 있습니다.',
      tired: '장기 계획 없이 그때그때 급한 일만 떨어질 때. 이번 주에 할 한 가지만 먼저 적어 보세요.',
      why: '한 장씩 넘기며 지나온 날이 보이는 탁상 달력처럼 꾸준해요.'
    },
    eraser: {
      sign: [-1, -1, 1], emoji: '🧽', item: '지우개', type: '다시 쓰기형',
      tag: '적어 두기보다 해 보고, 아니다 싶으면 바로 지우고 다시 하는 사람',
      persona: '실수를 오래 붙들지 않는 사람입니다. 머릿속 감을 믿고 시작한 뒤, 어색한 부분이 보이면 망설임 없이 고쳐요. 남의 눈보다 “내가 보기에 괜찮은가”가 기준입니다.',
      shine: '처음 만드는 것. 틀려도 되는 분위기를 스스로 만들며 빠르게 나아집니다.',
      tired: '한 번 정하면 못 바꾸는 일, 고칠 시간이 없는 마감. 이건 여기까지라고 선을 먼저 정해 두세요.',
      why: '아니다 싶은 선을 슥 지우고 새로 긋게 해 주는 지우개처럼 미련이 없어요.'
    },
    lamp: {
      sign: [-1, -1, -1], emoji: '💡', item: '탁상 스탠드', type: '몰두형',
      tag: '내 일에 조용히 빠져들고, 작은 흠은 신경 쓰지 않고 이어 가는 사람',
      persona: '집중이 붙으면 주변이 흐려지는 사람입니다. 일일이 적거나 중간에 되돌아가 손보기보다 흐름을 타고 끝까지 갑니다. 말수는 적어도 불이 켜져 있는 동안에는 많은 것을 해냅니다.',
      shine: '깊이 파고들어야 하는 일. 자잘한 것에 멈추지 않아 덩어리를 통째로 끝냅니다.',
      tired: '알림과 부탁이 계속 끼어들 때. 방해받지 않는 한 시간을 미리 알려 두세요.',
      why: '책상 한 곳만 환하게 비추며 오래 켜져 있는 스탠드처럼 한 가지에 깊어요.'
    }
  };
  var ORDER = ['highlighter', 'memo', 'tape', 'mug', 'ruler', 'calendar', 'eraser', 'lamp'];

  // 질문마다 한 축만 잰다. 네 답의 점수는 +2, +1, -1, -2이고, 보기 순서는 섞어서 보여 준다.
  var QUESTIONS = [
    { ax: 0, q: '여럿이 밥을 먹으러 왔는데 수저통이 내 앞에 있다.', a: [
      ['사람 수대로 돌리고 물까지 따른다', 2],
      ['옆 사람 것까지는 같이 놓는다', 1],
      ['내 것을 꺼내고 통을 가운데로 밀어 둔다', -1],
      ['내 것을 놓고 메뉴를 마저 본다', -2]] },
    { ax: 1, q: '친구와 “다음에 거기 가자”는 말을 나눴다.', a: [
      ['그 자리에서 장소와 날짜를 남겨 둔다', 2],
      ['집에 가는 길에 메모해 둔다', 1],
      ['또 얘기 나오면 그때 정한다', -1],
      ['가고 싶으면 저절로 생각날 거라 둔다', -2]] },
    { ax: 2, q: '보낸 메시지에서 오타를 발견했다.', a: [
      ['바로 고치거나 다시 보낸다', 2],
      ['뜻이 달라 보이면 고친다', 1],
      ['상대가 알아들었으면 넘어간다', -1],
      ['오타도 말맛이라 생각하고 둔다', -2]] },
    { ax: 0, q: '엘리베이터 문이 닫히려는데 멀리서 발소리가 들린다.', a: [
      ['열림 버튼을 누르고 올 때까지 기다린다', 2],
      ['모습이 보이면 잡아 준다', 1],
      ['가까이 왔을 때만 눌러 준다', -1],
      ['다음 것을 타겠거니 하고 올라간다', -2]] },
    { ax: 1, q: '장을 보러 나가기 전 나는?', a: [
      ['살 것을 목록으로 만든다', 2],
      ['꼭 사야 하는 것만 적는다', 1],
      ['냉장고를 한 번 보고 머리에 담아 간다', -1],
      ['가서 보면서 정한다', -2]] },
    { ax: 2, q: '벽에 건 액자가 살짝 기울어 있다.', a: [
      ['지나가다 바로 맞춘다', 2],
      ['눈에 두 번 걸리면 맞춘다', 1],
      ['누가 말하면 맞춘다', -1],
      ['기운 채로도 잘 지낸다', -2]] },
    { ax: 0, q: '모처럼 생긴 빈 저녁에 가족이 뭔가를 부탁했다.', a: [
      ['지금 바로 같이 해 준다', 2],
      ['내 할 일을 조금 미루고 돕는다', 1],
      ['내 것을 먼저 끝내고 돕겠다고 한다', -1],
      ['오늘은 쉬고 싶다고 말하고 다른 날을 잡는다', -2]] },
    { ax: 1, q: '처음 가 본 곳에서 아주 맛있는 것을 먹었다.', a: [
      ['가게 이름과 메뉴를 바로 저장한다', 2],
      ['사진 한 장은 남긴다', 1],
      ['위치만 대충 기억해 둔다', -1],
      ['맛있었다는 기분만 남는다', -2]] },
    { ax: 2, q: '대화 중에 상대가 지난 일의 날짜를 틀리게 말한다.', a: [
      ['“그거 그다음 주였어” 하고 바로잡는다', 2],
      ['중요한 얘기면 슬쩍 알려 준다', 1],
      ['굳이 말하지 않고 듣는다', -1],
      ['틀린 줄 알아도 전혀 신경 쓰이지 않는다', -2]] },
    { ax: 0, q: '새로 알게 된 할인 정보를 봤다.', a: [
      ['쓸 만한 사람들에게 먼저 보낸다', 2],
      ['떠오르는 한 사람에게 알려 준다', 1],
      ['내가 써 보고 좋으면 말한다', -1],
      ['내 것을 챙기고 끝낸다', -2]] },
    { ax: 1, q: '자주 쓰는 비밀번호 말고, 새 계정의 가입 날짜나 갱신일은?', a: [
      ['달력이나 메모에 적어 둔다', 2],
      ['돈이 나가는 것만 표시한다', 1],
      ['대충 언제쯤인지 기억한다', -1],
      ['안내가 오면 그때 안다', -2]] },
    { ax: 2, q: '요리를 했는데 생각한 맛이 아니다.', a: [
      ['뭐가 빠졌는지 찾아 바로 고친다', 2],
      ['간만 한 번 더 본다', 1],
      ['오늘은 이 맛으로 먹는다', -1],
      ['이것도 나름 괜찮다며 맛있게 먹는다', -2]] }
  ];

  var AXES = [
    { plus: '남부터 챙김', minus: '내 몫부터' },
    { plus: '적어 둠', minus: '감으로 기억' },
    { plus: '바로 고침', minus: '그대로 둠' }
  ];

  function find(sign) {
    return ORDER.filter(function (k) {
      var t = TYPES[k].sign;
      return t[0] === sign[0] && t[1] === sign[1] && t[2] === sign[2];
    })[0];
  }
  // 균형이 맞는 물건: 챙기는 방향만 반대 / 정반대인 물건: 세 축 모두 반대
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
        '<div class="sub">이 성향과 닮은 책상 위 물건은</div>' +
        '<div class="result-emoji" aria-hidden="true">' + t.emoji + '</div>' +
        '<div class="result-name" style="font-size:24px">' + t.item + '</div>' +
        '<p style="margin-bottom:0">' + t.why + '</p>' +
      '</div>' +
      '<div class="result"><ul style="margin:0">' +
        '<li>같이 있으면 균형이 맞는 물건: <strong>' + good.emoji + ' ' + good.item + '</strong> (' + good.type + ')</li>' +
        '<li>방식이 정반대인 물건: <strong>' + bad.emoji + ' ' + bad.item + '</strong> (' + bad.type + ')</li>' +
      '</ul></div>' +
      '<div class="btn-row">' +
        '<button class="btn btn-primary" id="shareBtn">결과 공유하기</button>' +
        '<button class="btn" id="retryBtn">' + (mine ? '다시 하기' : '나도 테스트하기') + '</button>' +
      '</div>' +
      '<div class="sub" id="shareMsg" style="margin-top:8px"></div>';
    show('result');
    $('bar').style.width = '100%';

    $('shareBtn').addEventListener('click', function () {
      var text = '나는 ' + t.type + ', 닮은 책상 위 물건은 ' + t.emoji + ' ' + t.item + '! 너는 뭐야?';
      if (navigator.share) {
        navigator.share({ title: '나와 닮은 책상 위 물건 테스트', text: text, url: shareUrl }).catch(function () {});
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
