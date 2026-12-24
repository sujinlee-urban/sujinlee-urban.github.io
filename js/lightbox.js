/* 그림 크게 보기(라이트박스) + 여러 장 넘기기.
   .thumb / .pub-thumb 안의 이미지를 클릭하면 화면 가득 띄우고,
   data-images="a.jpg|b.jpg" 가 있으면 ‹ › 또는 클릭으로 넘길 수 있음. */
(function () {
  var overlay = document.createElement('div');
  overlay.className = 'lb';
  overlay.innerHTML =
    '<span class="lb-close">&times;</span>' +
    '<span class="lb-prev">&#8249;</span>' +
    '<img alt="">' +
    '<span class="lb-next">&#8250;</span>' +
    '<span class="lb-count"></span>';
  document.body.appendChild(overlay);

  var img = overlay.querySelector('img');
  var count = overlay.querySelector('.lb-count');
  var prev = overlay.querySelector('.lb-prev');
  var next = overlay.querySelector('.lb-next');
  var imgs = [], i = 0;

  function show() {
    img.src = imgs[i];
    var multi = imgs.length > 1;
    count.textContent = multi ? (i + 1) + ' / ' + imgs.length : '';
    prev.style.display = multi ? '' : 'none';
    next.style.display = multi ? '' : 'none';
  }
  function open(list, start) { imgs = list; i = start || 0; overlay.classList.add('on'); show(); }
  function close() { overlay.classList.remove('on'); }
  function step(d) { i = (i + d + imgs.length) % imgs.length; show(); }

  prev.addEventListener('click', function (e) { e.stopPropagation(); step(-1); });
  next.addEventListener('click', function (e) { e.stopPropagation(); step(1); });
  img.addEventListener('click', function (e) { e.stopPropagation(); if (imgs.length > 1) step(1); });
  overlay.addEventListener('click', close);
  document.addEventListener('keydown', function (e) {
    if (!overlay.classList.contains('on')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
  });

  document.querySelectorAll('.thumb, .pub-thumb').forEach(function (t) {
    var first = t.querySelector('img');
    if (!first) return; // placeholder 박스는 제외
    var list = t.dataset.images ? t.dataset.images.split('|') : [first.getAttribute('src')];
    t.style.cursor = 'zoom-in';
    if (list.length > 1) {
      var badge = document.createElement('span');
      badge.className = 'thumb-count';
      badge.textContent = list.length + ' images';
      t.appendChild(badge);
    }
    t.addEventListener('click', function () { open(list, 0); });
  });
})();
