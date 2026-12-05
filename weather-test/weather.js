(function () {
  'use strict';

  // 세 가지 축: e(+ 밖에서 충전 / - 혼자 충전), s(+ 즉흥 / - 계획), x(+ 드러냄 / - 담담)
  var TYPES = {
    sun: {
      sign: [1, -1, 1], emoji: '☀️', weather: '한여름 햇볕', type: '추진형',
      tag: '판을 벌이고 끝까지 끌고 가는 사람',
      persona: '모임 날짜가 안 잡히면 결국 먼저 “그럼 토요일 7시, 장소는 내가 예약할게” 하고 정리하는 사람입니다. 사람들 사이에 있을 때 힘이 나고, 하고 싶은 게 생기면 계획을 세워 실제로 해냅니다. 좋고 싫음이 표정과 말에 그대로 드러나서, 같이 있는 사람은 당신이 무슨 생각인지 헷갈릴 일이 없어요.',
      shine: '여럿이 움직여야 하는데 아무도 먼저 나서지 않을 때. 여행, 동아리 행사, 조별 과제처럼 누군가 일정을 쥐어야 굴러가는 일에서 가장 빛나요.',
      tired: '내가 짠 계획에 사람들이 시큰둥할 때, 혹은 혼자 다 챙기다 보니 “왜 나만 이렇게 열심이지?” 싶을 때. 가끔은 다른 사람이 정한 일정에 그냥 따라가 보는 것도 쉬는 방법이에요.',
      why: '쨍한 여름 햇볕처럼 존재감이 확실하고, 주변을 환하게 데우면서도 아무 데나 흩어지지 않고 한쪽으로 곧게 내리쬡니다.',
      good: 'shower', bad: 'fog'
    },
    shower: {
      sign: [1, 1, 1], emoji: '⛈️', weather: '한여름 소나기', type: '직진형',
      tag: '생각나면 바로, 느끼면 바로',
      persona: '“지금 나올래?”라는 연락을 보내는 쪽도, 받으면 바로 신발 신는 쪽도 당신입니다. 재미있어 보이면 일단 해 보고, 기쁘면 소리 지르고, 서운하면 그 자리에서 말해요. 감정이 크게 쏟아지지만 금방 개서, 어제 투닥거린 친구와 오늘 아무렇지 않게 밥을 먹습니다. 뒤끝이 없다는 말을 자주 듣죠.',
      shine: '분위기가 처진 모임, 결정을 못 내리고 맴도는 단톡방. 당신이 “그냥 가자!” 한마디 던지면 일이 움직이기 시작해요.',
      tired: '하루 종일 같은 자리에서 차분히 해야 하는 일, 말을 골라 써야 하는 자리. 마감은 늘 막판에 몰아서 해내지만, 그 막판이 겹치면 한꺼번에 지칠 수 있어요.',
      why: '맑다가 갑자기 쏟아지고, 다 쏟고 나면 언제 그랬냐는 듯 해가 나는 여름 소나기와 꼭 닮았어요.',
      good: 'sun', bad: 'snow'
    },
    breeze: {
      sign: [1, 1, -1], emoji: '🌬️', weather: '봄바람', type: '자유형',
      tag: '어디든 가볍게, 누구와도 편하게',
      persona: '처음 가는 동네에서도 길을 잃는 걸 오히려 즐기는 사람입니다. 사람 만나는 걸 좋아하지만 감정을 무겁게 드러내진 않아서, 누구와 있어도 공기가 편해져요. 계획보다는 그날 기분과 눈앞의 재미를 따라가고, 일이 틀어져도 “그럼 이쪽으로 가 보지 뭐” 하고 넘깁니다.',
      shine: '예상 못 한 일이 생겼을 때. 예약한 식당이 문을 닫았거나 일정이 통째로 바뀌어도 당신은 당황하기보다 새 길을 찾아내요.',
      tired: '매일 똑같은 시간표, 정해진 틀을 꼭 지켜야 하는 환경. 그리고 진지한 속마음을 꺼내 놓아야 하는 대화에서 은근히 숨이 막힐 수 있어요.',
      why: '어디서 불어와 어디로 갈지 모르지만, 지나가는 자리마다 가볍고 기분 좋은 공기를 남기는 봄바람이에요.',
      good: 'autumn', bad: 'rainbow'
    },
    autumn: {
      sign: [1, -1, -1], emoji: '🌤️', weather: '맑은 가을 하늘', type: '조율형',
      tag: '사람들 사이에서 흔들리지 않는 기준점',
      persona: '모임에서 의견이 갈리면 조용히 정리해서 “그럼 이렇게 하자”를 내놓는 사람입니다. 사람들과 어울리는 걸 좋아하지만 감정에 휩쓸리기보다 차분하게 상황을 보고, 약속 시간과 할 일은 미리 챙겨 둬요. 겉으로 요란하지 않아도 주변 사람들은 당신이 있으면 일이 제대로 굴러간다는 걸 압니다.',
      shine: '여럿이 같이 하는 일에서 일정과 역할을 나눠야 할 때. 단체 여행 총무, 팀 프로젝트 정리 담당처럼 믿고 맡기는 자리에 잘 어울려요.',
      tired: '분위기만 보고 대충 정하자는 말이 계속될 때, 감정 섞인 말다툼 한가운데 서 있어야 할 때. 내 기분은 뒤로 미뤄 두는 편이라 쌓인 피로를 늦게 알아차리기도 해요.',
      why: '높고 맑고 구름 한 점 없어서 멀리까지 내다보이는 가을 하늘처럼, 당신 곁에 있으면 앞이 또렷하게 보여요.',
      good: 'breeze', bad: 'spring'
    },
    spring: {
      sign: [-1, 1, 1], emoji: '🌧️', weather: '잔잔한 봄비', type: '감성형',
      tag: '조용하지만 마음은 누구보다 촉촉한',
      persona: '사람 많은 곳보다 좋아하는 노래 한 곡과 창가 자리가 더 반가운 사람입니다. 하지만 감정이 메마른 건 전혀 아니에요. 영화 한 장면에 눈물이 핑 돌고, 친구의 작은 말 한마디를 오래 기억합니다. 계획보다는 그날의 기분을 따라가는 편이라, 마음이 동하면 갑자기 혼자 여행을 떠나기도 해요.',
      shine: '누군가 힘들다고 털어놓을 때. 해결책보다 “그랬구나”가 먼저 필요한 순간을 정확히 알아요. 글이나 그림, 음악처럼 감정을 담는 일에서도 강해요.',
      tired: '사람이 많고 시끄러운 자리가 길어질 때, 감정을 숨기고 웃어야 할 때. 혼자 정리할 시간이 없으면 쉽게 가라앉아요.',
      why: '요란하지 않게 내리지만 땅속까지 스며들어 다음 계절을 준비시키는 봄비처럼, 조용히 깊게 닿는 사람이에요.',
      good: 'rainbow', bad: 'autumn'
    },
    fog: {
      sign: [-1, 1, -1], emoji: '🌫️', weather: '새벽 안개', type: '마이웨이형',
      tag: '내 속도, 내 방식, 내 세계',
      persona: '남들이 뭐라든 내가 재미있는 걸 하는 사람입니다. 혼자 있는 시간이 전혀 지루하지 않고, 관심 가는 주제가 생기면 밤새 파고들어요. 감정을 크게 드러내지 않아 처음엔 속을 알기 어렵다는 말을 듣지만, 가까워지면 엉뚱하고 깊은 이야기가 끝도 없이 나옵니다. 계획표보다는 그때그때 끌리는 대로 움직여요.',
      shine: '정답이 정해지지 않은 일. 남들이 생각 못 한 아이디어, 혼자 끝까지 파고들어야 하는 취미나 공부에서 진가가 드러나요.',
      tired: '매일 사람들과 부대끼며 맞춰야 하는 일정, 내 생각을 바로바로 말로 설명해야 하는 자리. 혼자만의 시간이 끊기면 금방 방전돼요.',
      why: '이른 새벽 조용히 내려앉아 익숙한 풍경을 낯설고 신비롭게 바꿔 놓는 안개처럼, 당신만의 분위기가 있어요.',
      good: 'snow', bad: 'sun'
    },
    snow: {
      sign: [-1, -1, -1], emoji: '❄️', weather: '첫눈 오는 밤', type: '차분형',
      tag: '조용하게, 꼼꼼하게, 흔들림 없이',
      persona: '마감 사흘 전에 이미 거의 끝내 놓고, 나머지 시간은 다듬는 데 쓰는 사람입니다. 혼자 집중할 때 실력이 가장 잘 나오고, 감정은 크게 드러내지 않지만 할 일과 약속은 정확하게 지켜요. 말수는 적어도 한번 한 말은 지키기 때문에 주변의 신뢰가 두텁습니다.',
      shine: '꼼꼼함이 필요한 일. 실수 하나가 큰일이 되는 서류, 정리, 준비물 챙기기에서 “이건 너한테 맡기면 돼”라는 말을 들어요.',
      tired: '갑자기 바뀌는 계획, 즉석에서 분위기를 띄워야 하는 자리. 그리고 다들 감정을 쏟아 내는 시끌벅적한 상황이 길어질 때예요.',
      why: '소리 없이 내려서 아침이면 세상을 깨끗하고 고르게 덮어 놓는 첫눈처럼, 조용하지만 결과로 말하는 사람이에요.',
      good: 'fog', bad: 'shower'
    },
    rainbow: {
      sign: [-1, -1, 1], emoji: '🌈', weather: '비 갠 뒤 무지개', type: '다정형',
      tag: '미리 챙기고, 마음은 아끼지 않는',
      persona: '친구 생일을 달력에 적어 두고 작은 선물까지 미리 준비하는 사람입니다. 여럿이 어울리는 것보다 가까운 몇 명과 깊게 지내는 쪽이 편하고, 그 사람들에게는 고맙다, 좋아한다는 말을 아끼지 않아요. 계획을 세워 두면 마음이 놓이는 편이라, 약속 장소나 메뉴도 미리 알아봐 둡니다.',
      shine: '힘든 일을 겪은 친구 곁에 있을 때. 필요한 걸 미리 알아채고 챙겨서, 상대가 부탁하기 전에 손을 내밀어요.',
      tired: '내 정성이 당연하게 여겨질 때, 계획 없이 휩쓸려 다녀야 하는 날. 남을 챙기느라 정작 내 일정이 밀려 있을 때도 많아요.',
      why: '비가 그친 뒤 하늘에 조용히 떠서 보는 사람을 기분 좋게 만드는 무지개처럼, 힘든 시간 끝에 곁에 있어 주는 사람이에요.',
      good: 'spring', bad: 'breeze'
    }
  };
  var ORDER = ['sun', 'shower', 'breeze', 'autumn', 'spring', 'fog', 'snow', 'rainbow'];

  // 질문마다 한 축만 잰다. 네 답의 점수는 +2, +1, -1, -2이고, 보기 순서는 섞어 두었다.
  var QUESTIONS = [
    { ax: 0, q: '약속 없는 쉬는 날 아침, 눈을 뜨자마자 드는 생각은?', a: [
      ['밀린 드라마나 게임을 몰아서 봐야지', -1],
      ['누구 불러낼 사람 없나? 단톡방부터 연다', 2],
      ['휴대폰 무음으로 해 두고 하루 종일 뒹굴어야지', -2],
      ['날씨 좋으면 일단 나가서 동네라도 걸어야지', 1]] },
    { ax: 1, q: '친구와 다음 주에 만나기로 했다. 약속을 잡는 방식은?', a: [
      ['날짜만 정하고 뭘 할지는 만나서 정한다', 1],
      ['식당 예약에 동선, 웨이팅 길면 갈 2순위까지 정해 둔다', -2],
      ['다음 주는 무슨, 당일에 “지금 나올래?”가 제일 좋다', 2],
      ['장소와 시간은 미리 확실히 정해 둔다', -1]] },
    { ax: 2, q: '친한 친구가 내 생일을 깜빡했다. 나는?', a: [
      ['티 안 내고 넘어간다. 바쁜가 보지', -1],
      ['“나 오늘 생일인데~” 농담처럼 슬쩍 흘린다', 1],
      ['원래 생일을 크게 신경 쓰는 편이 아니다', -2],
      ['“너무해, 진짜 서운하다” 바로 말한다', 2]] },
    { ax: 0, q: '모임이 끝나 갈 무렵, 누가 “2차 갈 사람?” 하고 묻는다.', a: [
      ['1차 끝나기 전부터 이미 집 갈 생각 중이었다', -2],
      ['분위기 봐서 한 시간 정도만 더 있는다', 1],
      ['당연히 간다. 오늘 끝까지 간다', 2],
      ['조용히 빠질 타이밍을 본다', -1]] },
    { ax: 1, q: '마감까지 사흘 남은 과제(또는 업무)가 있다.', a: [
      ['하루 분량을 나눠서 조금씩 해 둔다', -1],
      ['마지막 날 밤에 몰아서 끝낸다. 그게 제일 잘 된다', 2],
      ['사실 이미 거의 끝내 놨다', -2],
      ['손이 갈 때 조금씩 하는데, 결국 막판에 몰린다', 1]] },
    { ax: 2, q: '오래 기다린 좋은 소식을 방금 들었다.', a: [
      ['가장 가까운 한두 명에게만 바로 연락한다', 1],
      ['확실히 정해질 때까지 아무한테도 말 안 한다', -2],
      ['소리부터 지르고 주변에 다 알린다', 2],
      ['혼자 조용히 실실 웃는다', -1]] },
    { ax: 0, q: '정말 힘들었던 한 주가 끝난 금요일 밤.', a: [
      ['친구에게 전화해서 한참 수다를 떤다', 1],
      ['혼자 좋아하는 음식 시켜 놓고 영상 본다', -1],
      ['친구들 불러서 맛있는 거 먹으며 다 털어놓는다', 2],
      ['아무하고도 연락 안 하고 일찍 잔다', -2]] },
    { ax: 1, q: '여행 첫날, 가려던 식당이 갑자기 문을 닫았다.', a: [
      ['이럴 줄 알고 2순위 식당을 적어 왔다', -2],
      ['근처를 걸어 보면서 괜찮아 보이는 곳을 찾는다', 1],
      ['리뷰를 검색해서 비슷한 곳을 다시 고른다', -1],
      ['오히려 좋아. 눈앞에 보이는 아무 데나 들어간다', 2]] },
    { ax: 2, q: '같이 보던 영화에서 슬픈 장면이 나온다.', a: [
      ['슬프긴 한데 눈물까지는 안 난다', -1],
      ['옆 사람이 놀랄 만큼 펑펑 운다', 2],
      ['왜 이 장면이 슬프게 만들어졌는지 생각하게 된다', -2],
      ['눈물이 핑 돌아서 몰래 닦는다', 1]] },
    { ax: 0, q: '처음 가는 모임, 아는 사람이 거의 없다.', a: [
      ['누가 말 걸어 주면 그때부터 신나게 떠든다', 1],
      ['구석에서 분위기 파악부터 한다', -2],
      ['그나마 아는 한 사람 옆에 꼭 붙어 있는다', -1],
      ['내가 먼저 옆 사람에게 말을 건다', 2]] },
    { ax: 1, q: '장 보러 마트에 갔다. 계산대에 선 내 장바구니는?', a: [
      ['메모해 온 것만 딱 사서 나온다', -2],
      ['구경하다 보니 처음 생각보다 두 배가 됐다', 2],
      ['메모한 것 위주에 한두 개 추가', -1],
      ['대충 생각한 것 반, 그 자리에서 끌린 것 반', 1]] },
    { ax: 2, q: '회의나 조별 과제에서 마음에 안 드는 의견이 나왔다.', a: [
      ['큰 문제 아니면 그냥 따라간다', -2],
      ['말은 안 해도 표정에 다 드러난다', 1],
      ['나중에 따로 조용히 이야기한다', -1],
      ['그 자리에서 바로 “저는 좀 다르게 생각해요” 한다', 2]] }
  ];

  var AXES = [
    { plus: '사람들 속에서 충전', minus: '혼자 있으며 충전' },
    { plus: '그때그때 즉흥', minus: '미리 계획' },
    { plus: '감정을 드러냄', minus: '담담하게 간직' }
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
    return '<div class="wt-meters">' + AXES.map(function (ax, k) {
      var pct = Math.round((sum[k] + 8) / 16 * 100);
      return '<div class="wt-axis">' +
        '<div class="wt-labels"><span>' + ax.minus + '</span><span>' + ax.plus + '</span></div>' +
        '<div class="wt-track"><i style="left:' + pct + '%"></i></div>' +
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
      '<div class="wt-weather">' +
        '<div class="sub">이 성향과 닮은 날씨는</div>' +
        '<div class="result-emoji" aria-hidden="true">' + t.emoji + '</div>' +
        '<div class="result-name" style="font-size:24px">' + t.weather + '</div>' +
        '<p style="margin-bottom:0">' + t.why + '</p>' +
      '</div>' +
      '<div class="result"><ul style="margin:0">' +
        '<li>잘 맞는 날씨: <strong>' + good.emoji + ' ' + good.weather + '</strong> (' + good.type + ')</li>' +
        '<li>부딪히기 쉬운 날씨: <strong>' + bad.emoji + ' ' + bad.weather + '</strong> (' + bad.type + ')</li>' +
      '</ul></div>' +
      '<div class="btn-row">' +
        '<button class="btn btn-primary" id="shareBtn">결과 공유하기</button>' +
        '<button class="btn" id="retryBtn">' + (mine ? '다시 하기' : '나도 테스트하기') + '</button>' +
      '</div>' +
      '<div class="sub" id="shareMsg" style="margin-top:8px"></div>';
    show('result');
    $('bar').style.width = '100%';

    $('shareBtn').addEventListener('click', function () {
      var text = '나는 ' + t.type + ', 닮은 날씨는 ' + t.emoji + ' ' + t.weather + '! 너는 무슨 날씨야?';
      if (navigator.share) {
        navigator.share({ title: '나와 닮은 날씨 테스트', text: text, url: shareUrl }).catch(function () {});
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
