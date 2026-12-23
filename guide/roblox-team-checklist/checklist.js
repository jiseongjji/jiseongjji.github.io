(function () {
  // 나이대: 기본 설정에서는 같은 구간과 바로 옆 구간끼리만 함께 작업할 수 있다 (Creator Hub Collaboration 표)
  var names = ['9세 미만', '9–12세', '13–15세', '16–17세', '18세 이상'];
  var me = document.getElementById('ageMe');
  var mates = Array.prototype.slice.call(document.querySelectorAll('#ageMates input'));
  var ageResult = document.getElementById('ageResult');

  function renderAge() {
    var mine = Number(me.value);
    var picked = mates.filter(function (c) { return c.checked; }).map(function (c) { return Number(c.value); });
    if (!picked.length) { ageResult.textContent = '팀원 나이대를 선택해 주세요.'; return; }
    var blocked = picked.filter(function (a) { return Math.abs(a - mine) > 1; });
    var html = '';
    if (blocked.length) {
      html += '<div class="big">추가 조건이 필요해요</div><ul>';
      blocked.forEach(function (a) { html += '<li>' + names[a] + ' 팀원: 신뢰 친구를 맺거나 보호자 허용이 필요합니다.</li>'; });
      html += '</ul>';
    } else {
      html += '<div class="big">나와는 기본 설정으로 가능해요</div>';
    }
    // 팀원끼리도 서로 떨어진 나이대가 있는지 확인
    var all = picked.concat(mine);
    if (!blocked.length && Math.max.apply(null, all) - Math.min.apply(null, all) > 1) {
      html += '<p>다만 팀원끼리 나이대가 두 칸 이상 떨어져 있어요. 그 두 사람 사이에도 신뢰 친구나 보호자 허용이 필요합니다.</p>';
    }
    html += '<p class="sub">모두 나이 확인을 마쳤다는 전제입니다.</p>';
    ageResult.innerHTML = html;
  }
  me.addEventListener('change', renderAge);
  mates.forEach(function (c) { c.addEventListener('change', renderAge); });

  var list = document.getElementById('list');
  var transfer = document.getElementById('isTransfer');
  var transferBlock = document.getElementById('transferBlock');
  var progress = document.getElementById('progress');
  var msg = document.getElementById('copyMsg');

  function boxes() {
    return Array.prototype.slice.call(list.querySelectorAll('input[type="checkbox"]')).filter(function (c) {
      return !c.closest('[hidden]');
    });
  }
  function renderProgress() {
    var all = boxes();
    var done = all.filter(function (c) { return c.checked; }).length;
    progress.textContent = done === all.length
      ? all.length + '개 모두 확인했어요. 이제 만들기 시작!'
      : all.length + '개 중 ' + done + '개 확인';
  }
  list.addEventListener('change', renderProgress);
  transfer.addEventListener('change', function () {
    transferBlock.hidden = !transfer.checked;
    renderProgress();
  });

  document.getElementById('copyLeft').addEventListener('click', function () {
    var left = boxes().filter(function (c) { return !c.checked; });
    if (!left.length) { msg.textContent = '남은 항목이 없어요.'; return; }
    var text = '로블록스 팀 게임, 아직 확인 안 한 것\n'
      + left.map(function (c) { return '□ ' + c.parentNode.querySelector('b').textContent; }).join('\n')
      + '\n' + location.origin + location.pathname;
    var fail = function () { msg.textContent = '복사하지 못했어요. 주소를 직접 공유해 주세요.'; };
    if (!navigator.clipboard) { fail(); return; }
    navigator.clipboard.writeText(text).then(function () {
      msg.textContent = '남은 항목 ' + left.length + '개를 복사했어요.';
    }, fail);
  });

  renderAge();
  renderProgress();
})();
