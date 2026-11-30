/* 한국어/English 전환과 머리글 밑줄. 내용을 고칠 때는 이 파일을 건드리지 않아도 됩니다. */
(function () {
  var root = document.documentElement;
  var KEY = 'yeri-lang';
  var TITLES = {
    ko: '안예리 | 웹툰 연구와 만화 창작',
    en: 'Yeri Ahn | Webtoon research and comics'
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
})();
