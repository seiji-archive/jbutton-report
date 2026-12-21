/* 슬라이드(자동 넘김 · 화살표 · 막대/점 · 손가락으로 넘기기)와 상세 남녀 전환 */
(function () {
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  $$('.car').forEach(function (car) {
    var track = car.querySelector('.track'), n = track.children.length, k = 0, timer;
    var navs = $$('.bars, .dots', car);
    navs.forEach(function (nav) {
      nav.innerHTML = new Array(n + 1).join('<button type="button" aria-label="슬라이드"></button>');
      $$('button', nav).forEach(function (b, i) { b.addEventListener('click', function () { go(i); restart(); }); });
    });
    function go(i) {
      k = (i + n) % n;
      track.style.transform = 'translateX(' + (-100 * k) + '%)';
      navs.forEach(function (nav) { $$('button', nav).forEach(function (b, j) { b.classList.toggle('on', j === k); }); });
    }
    function restart() {
      clearInterval(timer);
      if (+car.dataset.auto) timer = setInterval(function () { go(k + 1); }, +car.dataset.auto);
    }
    $$('[data-step]', car).forEach(function (b) { b.addEventListener('click', function () { go(k + +b.dataset.step); restart(); }); });
    var x0 = null;
    car.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    car.addEventListener('touchend', function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 40) { go(k + (dx < 0 ? 1 : -1)); restart(); }
    });
    go(+(car.dataset.start || 0)); restart();
  });

  /* 홈: ?banner=a · b 로 챌린지 배너 다른 시안 보기 (기본 c, 2026-12-21 채택) */
  var ch = document.getElementById('challenge'), bv = new URLSearchParams(location.search).get('banner');
  if (ch && /^[abc]$/.test(bv || '')) ch.src = 'img/challenge_' + bv + '.jpg';

  /* 상세: ?g=men 이면 남자 반지 */
  var P = document.getElementById('product');
  if (!P) return;
  var G = {
    women: { label: 'For women', en: 'FOR WOMEN', size: '신부님 반지 사이즈', thumb: 'img/thumb_windbell_women.jpg?v=2',
      stone: '천연 0.10ct Round Diamond', mat: '14K Natural Gold , Diamond' },
    men: { label: 'For men', en: 'FOR MEN', size: '신랑님 반지 사이즈', thumb: 'img/thumb_windbell_men.jpg?v=2',
      stone: '천연 Baguette Diamond', mat: '14K Natural Gold , Diamond' }
  };
  var g = new URLSearchParams(location.search).get('g') === 'men' ? 'men' : 'women', d = G[g];
  $$('[data-t]').forEach(function (el) { el.textContent = el.dataset.t.replace('{label}', d.label).replace('{en}', d.en).replace('{size}', d.size).replace('{stone}', d.stone).replace('{mat}', d.mat); });
  $$('.gsw a').forEach(function (a) { a.classList.toggle('on', a.dataset.g === g); });
  var main = document.getElementById('pmain-img');
  $$('.pthumbs button').forEach(function (b, i) {
    var im = b.querySelector('img');
    if (i === 0) im.src = d.thumb;
    b.addEventListener('click', function () {
      main.src = im.src; main.className = im.className;
      $$('.pthumbs button').forEach(function (x) { x.classList.toggle('on', x === b); });
    });
  });
  main.src = d.thumb;
})();
