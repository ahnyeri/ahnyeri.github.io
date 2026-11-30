/* 한국어/English 전환, 머리글 밑줄, 그림 크게 보기. 내용을 고칠 때는 이 파일을 건드리지 않아도 됩니다. */
(function () {
  var root = document.documentElement;
  var KEY = 'yeri-lang';
  var TITLES = {
    ko: '안예리 | 웹툰 작가, 연구자',
    en: 'Ahn Yeri | Webtoon artist and researcher'
  };
  var buttons = Array.prototype.slice.call(document.querySelectorAll('[data-set-lang]'));

  function apply(lang, remember) {
    root.setAttribute('data-lang', lang);
    root.lang = lang;
    document.title = TITLES[lang];
    buttons.forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-set-lang') === lang));
    });
    if (remember) {
      try { localStorage.setItem(KEY, lang); } catch (e) { /* 저장이 막힌 브라우저는 무시 */ }
    }
  }
  buttons.forEach(function (b) {
    b.addEventListener('click', function () { apply(b.getAttribute('data-set-lang'), true); });
  });
  apply(root.getAttribute('data-lang') === 'en' ? 'en' : 'ko', false);

  var head = document.querySelector('.masthead');
  function onScroll() { head.classList.toggle('is-scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* 그림을 누르면 크게 보기 */
  var viewer = document.getElementById('viewer');
  if (!viewer || typeof viewer.showModal !== 'function') return;
  var vImg = viewer.querySelector('img');
  var vCap = viewer.querySelector('.viewer-caption');

  document.addEventListener('click', function (e) {
    var frame = e.target.closest('.frame');
    if (!frame || frame.classList.contains('is-empty')) return;
    var img = frame.querySelector('img');
    if (!img || !img.complete || !img.naturalWidth) return;
    vImg.src = img.currentSrc || img.src;
    vImg.alt = img.alt;
    var cap = frame.closest('figure') && frame.closest('figure').querySelector('figcaption');
    vCap.innerHTML = cap ? cap.innerHTML : '';
    viewer.showModal();
  });
  viewer.addEventListener('click', function (e) {
    if (e.target === viewer || e.target.closest('.viewer-close')) viewer.close();
  });
})();
