(function () {
  'use strict';

  // need: 0 = 기본 게임, 1 = 증오의 그릇(또는 증오의 군주), 2 = 증오의 군주
  var CLASSES = {
    barbarian: {
      emoji: '🪓', name: '야만용사', need: 0,
      tag: '정면으로 부딪혀 한 방에 끝내는 근접 전사',
      official: '블리자드는 야만용사를 “상황에 맞춰 모든 무기를 능숙하게 다루는” 힘의 직업으로 소개합니다. 전장의 함성과 대지를 뒤흔드는 일격이 특징이에요.',
      why: '복잡한 계산보다 적 한가운데로 뛰어들어 시원하게 두들기는 걸 고르셨어요. 버튼 몇 개로 바로 손맛이 오는 쪽을 좋아한다면 야만용사가 가장 직관적인 출발점입니다.',
      tip: '무기를 여러 개 바꿔 쓰는 직업이라, 장비를 볼 때 “지금 쓰는 기술이 어떤 무기와 맞는지”를 한 번씩 확인해 보세요.'
    },
    druid: {
      emoji: '🐻', name: '드루이드', need: 0,
      tag: '곰과 늑대인간을 오가는 자연의 변신술사',
      official: '공식 소개에 따르면 드루이드는 거대한 곰과 늑대인간 형상을 넘나들고, 야생동물과 함께 싸우며, 대지·바람·폭풍의 힘을 부립니다.',
      why: '변신, 자연, 동물 동료에 끌리는 답이 많았어요. 한 가지 방식에 갇히기보다 상황에 따라 모습과 전투 방식을 바꾸는 재미를 원한다면 드루이드가 잘 맞습니다.',
      tip: '변신 기술과 자연 마법 기술을 섞을 수 있어서 처음엔 헷갈릴 수 있어요. 처음에는 곰이든 늑대인간이든 한 형상 위주로 기술을 모아 보세요.'
    },
    necromancer: {
      emoji: '💀', name: '강령술사', need: 0,
      tag: '언데드 군단을 부리는 뒤쪽의 지휘관',
      official: '블리자드는 강령술사를 언데드 무리를 불러내는 교활한 소환사로 소개합니다. 힘의 갈래는 뼈, 피, 암흑 세 가지예요.',
      why: '내가 직접 맞기보다 부하들이 먼저 달려가고, 나는 뒤에서 판을 보는 쪽을 골랐어요. 소환수가 앞에 서 주는 만큼 초반에 덜 위험하게 느껴지는 직업입니다.',
      tip: '하수인을 쓸지, 뼈·피·암흑 마법으로 직접 싸울지에 따라 플레이가 꽤 달라져요. 첫 캐릭터라면 하수인을 살려 두는 쪽이 편하게 느껴질 거예요.'
    },
    rogue: {
      emoji: '🗡️', name: '도적', need: 0,
      tag: '활과 단검, 독과 그림자를 섞는 기술자',
      official: '공식 소개에서 도적은 원거리와 근접 전투 중 하나를 전문으로 하는 기민한 전사입니다. 연계 공격, 독, 그림자 마법으로 무기를 강화해요.',
      why: '빠르게 움직이면서 기술을 순서대로 이어 쓰는 데 재미를 느끼는 답을 고르셨어요. 손이 바쁜 만큼 잘 맞아떨어졌을 때의 쾌감이 큰 직업입니다.',
      tip: '활로 멀리서 싸울지, 단검으로 붙어서 싸울지를 먼저 정하면 기술 고르기가 훨씬 쉬워져요.'
    },
    sorcerer: {
      emoji: '🔥', name: '원소술사', need: 0,
      tag: '멀리서 불·얼음·번개를 쏟아붓는 마법사',
      official: '블리자드는 원소술사를 번개를 날리고, 얼음 쐐기로 적을 꿰뚫고, 하늘에서 불타는 운석을 떨어뜨리는 직업으로 소개합니다.',
      why: '적이 가까이 오기 전에 화면을 가득 채운 마법으로 끝내는 장면을 골랐어요. 거리를 두고 위치를 잡는 플레이가 편하다면 원소술사가 맞습니다.',
      tip: '멀리서 싸우는 직업이라 가까이 붙은 적에게는 약하게 느껴질 수 있어요. 적과의 거리를 유지하는 습관을 먼저 들이세요.'
    },
    spiritborn: {
      emoji: '🌀', name: '혼령사', need: 1,
      tag: '밀림을 누비는 가장 빠른 사냥꾼',
      official: '증오의 그릇에서 추가된 직업입니다. 공식 소개에 따르면 민첩성과 기동력이 뛰어나고, 글레이브·육척봉·미늘창을 다루며, 네 혼령 수호자의 힘을 빌려 싸워요.',
      why: '맞기 전에 피하고, 빠르게 오가며 적을 베는 쪽을 고르셨어요. 긴 무기와 날렵한 움직임이 잘 어울리는, 속도감을 중시하는 분께 맞는 직업입니다.',
      tip: '혼령 수호자를 어떻게 섞느냐에 따라 전투 방식이 달라져요. 처음에는 마음에 드는 수호자 하나를 중심으로 기술을 모아 보세요.'
    },
    paladin: {
      emoji: '🛡️', name: '성기사', need: 2,
      tag: '빛의 힘으로 동료를 지키는 신성한 전사',
      official: '증오의 군주에서 추가된 직업입니다. 공식 페이지는 성기사의 방향을 중재자(천사 형상 변신), 광신도(돌격), 심판관(하늘에서 신성한 폭격), 거한(방어를 공격으로 바꾸는 버팀목) 네 가지로 소개해요.',
      why: '버티고, 지키고, 그만큼 되갚는 답을 많이 고르셨어요. 앞에 서는 걸 좋아하면서도 무작정 돌격보다 든든하게 버티는 쪽이 좋다면 성기사가 잘 맞습니다.',
      tip: '네 방향 중 하나를 골라 그쪽 기술을 모으면 캐릭터 색깔이 뚜렷해져요. 버티는 게 좋으면 거한, 빠른 게 좋으면 중재자 쪽부터 보세요.'
    },
    warlock: {
      emoji: '😈', name: '악마술사', need: 2,
      tag: '지옥을 무기로 쓰는 어둠의 지배자',
      official: '증오의 군주에서 추가된 직업입니다. 공식 페이지는 악마술사를 지옥에 복종하지 않고 지옥을 무기로 쓰는 직업으로 소개하고, 방향을 군단(악마 소환), 선봉(거대한 괴물로 변신), 전략가(함정과 조종), 의식집행자(강력한 의식 주문) 네 가지로 나눠요.',
      why: '어둠의 힘, 판을 짜서 상황을 조종하기, 악마를 부리기 같은 답에 끌리셨어요. 남들과 다른 분위기의 캐릭터를 원하는 분께 맞는 직업입니다.',
      tip: '소환으로 갈지, 직접 변신해 싸울지, 함정으로 조종할지에 따라 완전히 다른 직업처럼 느껴져요. 공식이 소개한 네 방향 중 끌리는 이름부터 골라 보세요.'
    }
  };
  var ORDER = ['barbarian', 'druid', 'necromancer', 'rogue', 'sorcerer', 'spiritborn', 'paladin', 'warlock'];

  // 확장팩 직업이 나왔는데 기본 게임만 있다면 (사이트가 고른 비슷한 플레이 방식)
  var ALT = { spiritborn: 'rogue', paladin: 'barbarian', warlock: 'necromancer' };

  var NEED_TEXT = [
    '기본 게임만 있으면 바로 고를 수 있어요.',
    '<strong>증오의 그릇</strong> 확장팩이 필요해요. 블리자드 안내에 따르면 <strong>증오의 군주</strong>를 어느 에디션으로든 사면 증오의 그릇도 바로 해제됩니다.',
    '<strong>증오의 군주</strong> 확장팩(2026년 4월 28일 출시)이 있어야 고를 수 있어요.'
  ];

  var QUESTIONS = [
    { q: '악마 무리가 한꺼번에 몰려온다. 가장 끌리는 장면은?', a: [
      ['한가운데로 뛰어들어 한 방에 날려 버린다', { barbarian: 2, paladin: 1 }],
      ['멀리서 하늘의 운석으로 한꺼번에 쓸어 버린다', { sorcerer: 2, druid: 1 }],
      ['내 부하들이 먼저 달려가고 나는 뒤에서 지휘한다', { necromancer: 2, warlock: 1 }],
      ['이리저리 빠르게 오가며 하나씩 베어 넘긴다', { spiritborn: 2, rogue: 1 }]] },
    { q: '하나만 들 수 있다면 어떤 무기?', a: [
      ['커다란 도끼나 양손 망치', { barbarian: 2 }],
      ['검과 방패', { paladin: 2 }],
      ['활과 단검', { rogue: 2 }],
      ['길쭉한 창이나 봉', { spiritborn: 2 }]] },
    { q: '내 캐릭터에게 바라는 분위기는?', a: [
      ['빛나는 갑옷의 성스러운 전사', { paladin: 2 }],
      ['금지된 힘을 다루는 어둠의 술사', { warlock: 2, necromancer: 1 }],
      ['자연과 함께 사는 야생의 존재', { druid: 2, spiritborn: 1 }],
      ['원소를 자유자재로 다루는 마법사', { sorcerer: 2 }]] },
    { q: '전투 중 내 옆에 있었으면 하는 건?', a: [
      ['해골 병사와 골렘', { necromancer: 2 }],
      ['함께 싸우는 야생 동물', { druid: 2 }],
      ['내 명령을 따르는 악마들', { warlock: 2 }],
      ['아무도 필요 없다. 나 혼자면 충분', { rogue: 2, barbarian: 1 }]] },
    { q: '변신 능력이 생긴다면?', a: [
      ['곰이나 늑대인간', { druid: 2 }],
      ['빛나는 천사의 모습', { paladin: 2 }],
      ['지옥불에 휩싸인 거대한 괴물', { warlock: 2 }],
      ['변신은 됐고 지금 모습 그대로', { rogue: 1, spiritborn: 1 }]] },
    { q: '게임할 때 내 손이 가장 편한 방식은?', a: [
      ['버튼 몇 개로 시원하게 두들기기', { barbarian: 2, paladin: 1 }],
      ['기술을 순서대로 이어 쓰는 연계', { rogue: 2, spiritborn: 1 }],
      ['자리를 잡고 멀리서 정확히 맞히기', { sorcerer: 2, rogue: 1 }],
      ['판을 깔아 두고 상황을 조종하기', { warlock: 2, druid: 1 }]] },
    { q: '보스가 큰 공격을 준비한다. 나는?', a: [
      ['방패로 버티고 맞은 만큼 되갚는다', { paladin: 2, barbarian: 1 }],
      ['맞기 전에 피하는 게 실력이다', { spiritborn: 2, rogue: 1 }],
      ['내 소환수가 대신 맞아 준다', { necromancer: 2, warlock: 1 }],
      ['애초에 가까이 오기 전에 끝낸다', { sorcerer: 2 }]] },
    { q: '하나만 고르라면 어떤 힘?', a: [
      ['불과 번개', { sorcerer: 2 }],
      ['대지와 폭풍', { druid: 2 }],
      ['독과 그림자', { rogue: 2 }],
      ['뼈와 피', { necromancer: 2 }]] },
    { q: '팀 프로젝트에서 나는 보통?', a: [
      ['앞장서서 밀어붙이는 돌격대장', { barbarian: 2, warlock: 1 }],
      ['모두를 지키는 든든한 버팀목', { paladin: 2 }],
      ['뒤에서 판을 짜는 전략가', { warlock: 2, necromancer: 1 }],
      ['구멍 난 곳을 재빨리 메우는 해결사', { spiritborn: 2, rogue: 1 }]] },
    { q: '마지막 질문! 디아블로4에서 가장 기대되는 순간은?', a: [
      ['화면을 가득 채우는 마법 폭발', { sorcerer: 2 }],
      ['내 군단이 화면을 뒤덮는 순간', { necromancer: 2 }],
      ['변신해서 적진을 휩쓰는 순간', { druid: 2, spiritborn: 1 }],
      ['무기 하나로 정면 돌파하는 순간', { barbarian: 2 }]] }
  ];

  function score(answers) {
    var s = {};
    ORDER.forEach(function (k) { s[k] = 0; });
    answers.forEach(function (j, i) {
      var w = QUESTIONS[i].a[j][1];
      Object.keys(w).forEach(function (k) { s[k] += w[k]; });
    });
    // 동점이면 뒤쪽 질문에서 받은 점수가 큰 쪽
    var ranked = ORDER.slice().sort(function (a, b) {
      if (s[b] !== s[a]) return s[b] - s[a];
      for (var i = answers.length - 1; i >= 0; i--) {
        var w = QUESTIONS[i].a[answers[i]][1];
        var d = (w[b] || 0) - (w[a] || 0);
        if (d) return d;
      }
      return ORDER.indexOf(a) - ORDER.indexOf(b);
    });
    return { best: ranked[0], second: ranked[1] };
  }

  // 분포 점검용 (node에서 require)
  if (typeof document === 'undefined') {
    if (typeof module !== 'undefined') module.exports = { CLASSES: CLASSES, ORDER: ORDER, QUESTIONS: QUESTIONS, score: score };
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
    else {
      var r = score(answers);
      renderResult(r.best, r.second, true);
    }
  }

  function renderResult(key, secondKey, mine) {
    var c = CLASSES[key];
    var shareUrl = location.origin + location.pathname + '?r=' + key;
    var extra = '';
    if (ALT[key]) {
      var alt = CLASSES[ALT[key]];
      extra = '<li>기본 게임만 있다면: <strong>' + alt.emoji + ' ' + alt.name + '</strong> – ' + alt.tag + '</li>';
    }
    var second = secondKey && CLASSES[secondKey]
      ? '<li>2순위 직업: <strong>' + CLASSES[secondKey].emoji + ' ' + CLASSES[secondKey].name + '</strong> – ' + CLASSES[secondKey].tag + '</li>'
      : '';
    $('result').innerHTML =
      '<div class="sub">' + (mine ? '나에게 맞는 디아블로4 직업은' : '친구가 공유한 결과') + '</div>' +
      '<div class="result-emoji" aria-hidden="true">' + c.emoji + '</div>' +
      '<div class="result-name">' + c.name + '</div>' +
      '<div class="result-tag">' + c.tag + '</div>' +
      (mine ? '<p>' + c.why + '</p>' : '') +
      '<div class="result"><ul style="margin:0">' +
        '<li>필요한 것: ' + NEED_TEXT[c.need] + '</li>' + second + extra +
      '</ul></div>' +
      '<h3>공식 소개로 보는 ' + c.name + '</h3><p>' + c.official + '</p>' +
      '<h3>처음 해 볼 때</h3><p>' + c.tip + '</p>' +
      '<div class="btn-row">' +
        '<button class="btn btn-primary" id="shareBtn">결과 공유하기</button>' +
        '<button class="btn" id="retryBtn">' + (mine ? '다시 하기' : '나도 테스트하기') + '</button>' +
      '</div>' +
      '<div class="sub" id="shareMsg" style="margin-top:8px"></div>';
    show('result');
    $('bar').style.width = '100%';

    $('shareBtn').addEventListener('click', function () {
      var text = '나에게 맞는 디아블로4 직업은 ' + c.emoji + ' ' + c.name + '! 너는 무슨 직업이야?';
      if (navigator.share) {
        navigator.share({ title: '디아블로4 직업 추천 테스트', text: text, url: shareUrl }).catch(function () {});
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
  if (shared && CLASSES[shared]) renderResult(shared, null, false);
})();
