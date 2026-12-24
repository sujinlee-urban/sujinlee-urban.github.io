/* 카드 그림 여러 장 보기: data-images="a.jpg|b.jpg" 가 있으면
   자동 순환(크로스페이드)하고, 클릭하면 바로 다음 장으로 넘어감.
   확대(라이트박스)는 쓰지 않음. 한 장짜리 그림은 클릭 반응 없음. */
(function () {
  document.querySelectorAll('.thumb, .pub-thumb').forEach(function (t) {
    var first = t.querySelector('img');
    if (!first) return; // placeholder 박스는 제외
    var list = t.dataset.images ? t.dataset.images.split('|') : [];
    if (list.length < 2) return;

    var badge = document.createElement('span');
    badge.className = 'thumb-count';
    badge.textContent = '1/' + list.length;
    t.appendChild(badge);

    // 미리 불러오기
    list.forEach(function (src) { var p = new Image(); p.src = src; });

    // 크로스페이드용 위층 이미지
    var top = first.cloneNode();
    top.className = (first.className ? first.className + ' ' : '') + 'rot-top';
    top.removeAttribute('alt');
    t.insertBefore(top, badge);

    var k = 0, busy = false;
    function swap() {
      if (busy) return;
      busy = true;
      k = (k + 1) % list.length;
      badge.textContent = (k + 1) + '/' + list.length;
      top.src = list[k];
      top.style.opacity = 1;                     // 위층 페이드인
      setTimeout(function () {
        first.src = list[k];                     // 아래층도 같은 그림으로
        top.style.transition = 'none';
        top.style.opacity = 0;                   // 같은 그림이라 안 보이게 즉시 리셋
        void top.offsetWidth;
        top.style.transition = '';
        busy = false;
      }, 600);
    }

    t.style.cursor = 'pointer';
    t.addEventListener('click', swap);           // 클릭 = 다음 장

    // 자동 순환 (호버 중엔 정지)
    setInterval(function () {
      if (t.matches(':hover')) return;
      swap();
    }, 3800 + Math.floor(Math.random() * 1600));
  });
})();
