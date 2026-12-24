/* 로고 펜 드로잉 애니메이션: 로드 시 1회 재생, 로고에 마우스를 올리면 다시 재생 */
(function () {
  var logo = document.querySelector('.site-name');
  if (!logo || !logo.querySelector('.logo-mark')) return;
  var replay = function () {
    logo.classList.remove('draw');
    void logo.offsetWidth; /* 리플로우 강제: 애니메이션 재시작 */
    logo.classList.add('draw');
  };
  replay();
  logo.addEventListener('mouseenter', replay);
})();
