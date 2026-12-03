(function () {
  'use strict';

  // need: 0 = 기본 게임, 1 = 증오의 그릇(또는 증오의 군주), 2 = 증오의 군주
  var CLASSES = {
    barbarian: {
      emoji: '🪓', name: '야만용사', need: 0, type: '직진형',
      tag: '정면으로 부딪혀 한 방에 끝내는 근접 전사',
      persona: '생각보다 몸이 먼저 움직이는 사람이에요. 고민이 길어지면 “일단 해 보자”가 입에 붙어 있고, 막상 시작하면 결국 해냅니다. 돌려 말하지 않아서 시원하다는 말을 듣지만, 가끔은 한 템포 쉬어 가도 괜찮아요.',
      link: '적 한가운데로 뛰어들어 정면으로 부딪히는 야만용사가 이 성향과 가장 닮았어요.',
      official: '블리자드는 야만용사를 “상황에 맞춰 모든 무기를 능숙하게 다루는” 힘의 직업으로 소개합니다. 전장의 함성과 대지를 뒤흔드는 일격이 특징이에요.',
      tip: '무기를 여러 개 바꿔 쓰는 직업이라, 장비를 볼 때 “지금 쓰는 기술이 어떤 무기와 맞는지”를 한 번씩 확인해 보세요.'
    },
    druid: {
      emoji: '🐻', name: '드루이드', need: 0, type: '변신형',
      tag: '곰과 늑대인간을 오가는 자연의 변신술사',
      persona: '상황에 따라 모드가 바뀌는 사람이에요. 계획이 틀어져도 금방 다른 방법을 찾고, 사람들 앞에서와 혼자일 때 모습이 꽤 달라요. 바깥 공기나 자연 속에서 힘을 얻는 편이고, 속을 다 보여 주지 않아 알수록 새로운 사람이라는 말을 듣습니다.',
      link: '곰과 늑대인간을 오가며 싸우는 방식을 바꾸는 드루이드가 이 성향과 가장 닮았어요.',
      official: '공식 소개에 따르면 드루이드는 거대한 곰과 늑대인간 형상을 넘나들고, 야생동물과 함께 싸우며, 대지·바람·폭풍의 힘을 부립니다.',
      tip: '변신 기술과 자연 마법 기술을 섞을 수 있어서 처음엔 헷갈릴 수 있어요. 처음에는 곰이든 늑대인간이든 한 형상 위주로 기술을 모아 보세요.'
    },
    necromancer: {
      emoji: '💀', name: '강령술사', need: 0, type: '지휘관형',
      tag: '언데드 군단을 부리는 뒤쪽의 지휘관',
      persona: '조용하지만 사람을 모으는 사람이에요. 직접 앞에 나서기보다 각자 잘하는 일을 맡기고 전체를 보는 쪽이 편합니다. 첫인상은 속을 알기 어렵다는 말을 듣지만, 한번 내 사람이 되면 끝까지 챙겨요. 어둡고 미스터리한 이야기에 은근히 끌리기도 하죠.',
      link: '하수인을 부리며 뒤에서 판을 지휘하는 강령술사가 이 성향과 가장 닮았어요.',
      official: '블리자드는 강령술사를 언데드 무리를 불러내는 교활한 소환사로 소개합니다. 힘의 갈래는 뼈, 피, 암흑 세 가지예요.',
      tip: '하수인을 쓸지, 뼈·피·암흑 마법으로 직접 싸울지에 따라 플레이가 꽤 달라져요. 첫 캐릭터라면 하수인을 살려 두는 쪽이 편하게 느껴질 거예요.'
    },
    rogue: {
      emoji: '🗡️', name: '도적', need: 0, type: '손재주형',
      tag: '활과 단검, 독과 그림자를 섞는 기술자',
      persona: '남들이 놓친 지름길을 잘 찾아내는 사람이에요. 혼자서도 이것저것 척척 해내고, 반복해서 익힐수록 실력이 느는 과정을 즐깁니다. 요란하지 않게 조용히 이기는 쪽을 좋아해서, 끝나고 보면 “언제 그걸 다 했어?”라는 말을 듣곤 해요.',
      link: '활과 단검을 오가며 기술을 이어 쓰는 도적이 이 성향과 가장 닮았어요.',
      official: '공식 소개에서 도적은 원거리와 근접 전투 중 하나를 전문으로 하는 기민한 전사입니다. 연계 공격, 독, 그림자 마법으로 무기를 강화해요.',
      tip: '활로 멀리서 싸울지, 단검으로 붙어서 싸울지를 먼저 정하면 기술 고르기가 훨씬 쉬워져요.'
    },
    sorcerer: {
      emoji: '🔥', name: '원소술사', need: 0, type: '설계형',
      tag: '멀리서 불·얼음·번개를 쏟아붓는 마법사',
      persona: '머릿속으로 먼저 그려 보는 사람이에요. 준비를 탄탄히 해 두고, 결정적인 순간에 한 번에 보여 주는 걸 좋아합니다. 감정보다 논리, 한가운데보다 한 발 떨어진 자리에서 전체를 보는 편이라 똑똑해 보인다는 말을 자주 들어요.',
      link: '거리를 두고 화려한 마법을 쏟아붓는 원소술사가 이 성향과 가장 닮았어요.',
      official: '블리자드는 원소술사를 번개를 날리고, 얼음 쐐기로 적을 꿰뚫고, 하늘에서 불타는 운석을 떨어뜨리는 직업으로 소개합니다.',
      tip: '멀리서 싸우는 직업이라 가까이 붙은 적에게는 약하게 느껴질 수 있어요. 적과의 거리를 유지하는 습관을 먼저 들이세요.'
    },
    spiritborn: {
      emoji: '🌀', name: '혼령사', need: 1, type: '활동형',
      tag: '밀림을 누비는 가장 빠른 사냥꾼',
      persona: '가만히 있으면 근질근질한 사람이에요. 움직이면서 생각하고, 기분 전환도 몸으로 합니다. 같이 있으면 덩달아 기운이 난다는 말을 듣고, 지루한 순간을 못 참아서 늘 다음 할 일을 찾아 나서요.',
      link: '빼어난 기동력으로 적 사이를 누비는 혼령사가 이 성향과 가장 닮았어요.',
      official: '증오의 그릇에서 추가된 직업입니다. 공식 소개에 따르면 민첩성과 기동력이 뛰어나고, 글레이브·육척봉·미늘창을 다루며, 네 혼령 수호자의 힘을 빌려 싸워요.',
      tip: '혼령 수호자를 어떻게 섞느냐에 따라 전투 방식이 달라져요. 처음에는 마음에 드는 수호자 하나를 중심으로 기술을 모아 보세요.'
    },
    paladin: {
      emoji: '🛡️', name: '성기사', need: 2, type: '버팀목형',
      tag: '빛의 힘으로 동료를 지키는 신성한 전사',
      persona: '책임감이 강한 사람이에요. 억울한 일을 보면 내 일처럼 나서고, 팀이 흔들릴 때 “내가 할게”라고 먼저 말합니다. 원칙을 지키는 만큼 스스로에게 엄격해지기 쉬우니, 가끔은 남에게 기대도 괜찮아요.',
      link: '버티고 지키며 맞은 만큼 되갚는 성기사가 이 성향과 가장 닮았어요.',
      official: '증오의 군주에서 추가된 직업입니다. 공식 페이지는 성기사의 방향을 중재자(천사 형상 변신), 광신도(돌격), 심판관(하늘에서 신성한 폭격), 거한(방어를 공격으로 바꾸는 버팀목) 네 가지로 소개해요.',
      tip: '네 방향 중 하나를 골라 그쪽 기술을 모으면 캐릭터 색깔이 뚜렷해져요. 버티는 게 좋으면 거한, 빠른 게 좋으면 중재자 쪽부터 보세요.'
    },
    warlock: {
      emoji: '😈', name: '악마술사', need: 2, type: '전략형',
      tag: '지옥을 무기로 쓰는 어둠의 지배자',
      persona: '판을 짜는 사람이에요. 겉으로는 조용해도 머릿속에서는 이미 몇 수 앞을 보고 있습니다. 상황이 내 계획대로 흘러갈 때 가장 짜릿하고, 남들이 위험하다고 피하는 것에 오히려 호기심이 생기는 편이에요.',
      link: '악마의 힘을 부려 전장을 조종하는 악마술사가 이 성향과 가장 닮았어요.',
      official: '증오의 군주에서 추가된 직업입니다. 공식 페이지는 악마술사를 지옥에 복종하지 않고 지옥을 무기로 쓰는 직업으로 소개하고, 방향을 군단(악마 소환), 선봉(거대한 괴물로 변신), 전략가(함정과 조종), 의식집행자(강력한 의식 주문) 네 가지로 나눠요.',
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

  // 게임 지식 없이 답할 수 있는 일상 성향 질문. 점수 배분은 가능한 모든 응답 조합에서
  // 각 직업이 대략 고르게(11.7~13.0%) 나오도록 맞췄다.
  var QUESTIONS = [
    { q: '단톡방에서 약속 장소를 정하는데 아무도 말을 안 한다. 나는?', a: [
      ['“여기 가자!” 하고 바로 정해 버린다', { barbarian: 2, paladin: 1 }],
      ['후보를 몇 개 추려서 투표를 올린다', { warlock: 2 }],
      ['가장 효율적인 동선을 찾아서 툭 던진다', { rogue: 2 }],
      ['“일단 나와, 걸으면서 정하자”', { spiritborn: 2, druid: 1 }]] },
    { q: '시험이나 마감 일주일 전, 나는?', a: [
      ['계획표를 짜고 그대로 간다', { sorcerer: 2 }],
      ['마지막 이틀에 몰아서 폭발적으로 끝낸다', { barbarian: 2 }],
      ['그날 컨디션 따라 방법을 바꾼다', { druid: 2 }],
      ['사람들을 모아서 같이 한다', { necromancer: 2, paladin: 1 }]] },
    { q: '처음 해 보는 게임, 튜토리얼은?', a: [
      ['설명을 꼼꼼히 다 읽는다', { sorcerer: 2 }],
      ['건너뛰고 일단 부딪혀 본다', { barbarian: 2 }],
      ['조작이 손에 익을 때까지 연습한다', { rogue: 2 }],
      ['공략부터 찾아보고 계획을 세운다', { warlock: 2 }]] },
    { q: '친구가 억울한 일을 당했다. 나는?', a: [
      ['대신 나서서 따진다', { paladin: 2, barbarian: 1 }],
      ['증거부터 조용히 모은다', { warlock: 2 }],
      ['일단 데리고 나가서 기분 전환을 시킨다', { spiritborn: 2 }],
      ['말없이 곁에 있어 준다', { druid: 2, necromancer: 1 }]] },
    { q: '쉬는 날 가장 끌리는 건?', a: [
      ['등산이나 캠핑, 자연 속에서 쉬기', { druid: 2 }],
      ['운동이나 클라이밍처럼 몸 쓰는 것', { spiritborn: 2, barbarian: 1 }],
      ['방에서 혼자 취미에 푹 빠지기', { rogue: 2 }],
      ['공포 영화나 미스터리 소설', { necromancer: 2 }]] },
    { q: '보드게임이나 마피아 게임을 하면 나는?', a: [
      ['판을 읽고 사람들을 움직이는 쪽', { warlock: 2 }],
      ['규칙을 지키고 다 같이 즐겁게 챙기는 쪽', { paladin: 2 }],
      ['조용히 혼자 이길 길을 찾는 쪽', { rogue: 2 }],
      ['한 방 크게 노리는 쪽', { sorcerer: 2 }]] },
    { q: '사람들이 나를 처음 보고 자주 하는 말은?', a: [
      ['“듬직하다”', { barbarian: 2, paladin: 1 }],
      ['“무슨 생각하는지 모르겠다”', { necromancer: 2, druid: 1 }],
      ['“똑똑해 보인다”', { sorcerer: 2 }],
      ['“에너지가 넘친다”', { spiritborn: 2 }]] },
    { q: '하나만 가질 수 있다면 어떤 초능력?', a: [
      ['어디든 순간이동', { rogue: 2, spiritborn: 1 }],
      ['다른 모습으로 변신', { druid: 2 }],
      ['손대지 않고 물건 움직이기', { sorcerer: 2 }],
      ['나를 대신할 분신 만들기', { necromancer: 2 }]] },
    { q: '일이 꼬였을 때 나의 말버릇은?', a: [
      ['“괜찮아, 내가 책임질게”', { paladin: 2 }],
      ['“걱정 마, 다 계획이 있어”', { warlock: 2 }],
      ['“일단 해 보고 생각하자”', { barbarian: 2 }],
      ['“방법을 바꿔 보자”', { druid: 2, rogue: 1 }]] },
    { q: '마지막 질문! 영화 주인공이 된다면 가장 해 보고 싶은 장면은?', a: [
      ['무너지는 다리 위에서 동료의 손을 붙잡는 장면', { paladin: 2 }],
      ['지붕 위를 달리는 추격전', { spiritborn: 2, rogue: 1 }],
      ['모든 걸 꿰뚫어 보고 반전을 터뜨리는 장면', { sorcerer: 1, warlock: 1 }],
      ['수많은 사람을 이끌고 앞으로 나아가는 장면', { necromancer: 2 }]] }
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
    var second = '';
    if (secondKey && CLASSES[secondKey]) {
      var sc = CLASSES[secondKey];
      second = '<li>2순위: <strong>' + sc.emoji + ' ' + sc.name + '</strong> (' + sc.type + ')' +
        (ALT[key] === secondKey ? ' – 기본 게임만 있다면 이 직업부터 시작해 보세요.' : '') + '</li>';
    }
    if (ALT[key] && ALT[key] !== secondKey) {
      var alt = CLASSES[ALT[key]];
      extra = '<li>기본 게임만 있다면: <strong>' + alt.emoji + ' ' + alt.name + '</strong> – ' + alt.tag + '</li>';
    }
    $('result').innerHTML =
      '<div class="sub">' + (mine ? '나는' : '친구는') + ' <strong>' + c.type + '</strong>, 어울리는 디아블로4 직업은</div>' +
      '<div class="result-emoji" aria-hidden="true">' + c.emoji + '</div>' +
      '<div class="result-name">' + c.name + '</div>' +
      '<div class="result-tag">' + c.tag + '</div>' +
      '<h3>' + c.type + ', 이런 사람이에요</h3><p>' + c.persona + ' ' + c.link + '</p>' +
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
      var text = '나는 ' + c.type + ', 어울리는 디아블로4 직업은 ' + c.emoji + ' ' + c.name + '! 너는 무슨 직업이야?';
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
