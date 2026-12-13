/* 한국어/English 전환, 머리글 밑줄, 그림 크게 보기. 내용을 고칠 때는 이 파일을 건드리지 않아도 됩니다. */
(function () {
  var root = document.documentElement;
  var KEY = 'yeri-lang';
  var buttons = Array.prototype.slice.call(document.querySelectorAll('[data-set-lang]'));
  /* 언어마다 다른 주소로 가는 링크: href = 한국어, data-href-en = 영어 */
  var langLinks = Array.prototype.slice.call(document.querySelectorAll('a[data-href-en]'));
  langLinks.forEach(function (a) { a.setAttribute('data-href-ko', a.getAttribute('href')); });

  function apply(lang, remember) {
    root.setAttribute('data-lang', lang);
    root.lang = lang;
    var title = root.getAttribute('data-title-' + lang);
    if (title) document.title = title;
    buttons.forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-set-lang') === lang));
    });
    langLinks.forEach(function (a) {
      a.setAttribute('href', a.getAttribute('data-href-' + lang) || a.getAttribute('data-href-ko'));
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

  /* 논문 원문: papers 폴더에 PDF 가 있으면 읽기·열기·내려받기, 없으면 '원문 준비 중' */
  Array.prototype.slice.call(document.querySelectorAll('.pdf[data-pdf]')).forEach(function (box) {
    var src = box.getAttribute('data-pdf');
    var title = box.getAttribute('data-title') || '';
    function empty() {
      box.innerHTML = '<p class="pdf-empty"><span lang="ko">원문 준비 중입니다.</span><span lang="en">Full text coming soon.</span></p>';
    }
    fetch(src, { method: 'HEAD', cache: 'no-store' }).then(function (r) {
      if (!r.ok) return empty();
      box.innerHTML =
        '<p class="pdf-actions">' +
          '<a class="btn" href="' + src + '" target="_blank" rel="noopener"><span lang="ko">PDF 열기</span><span lang="en">Open PDF</span></a>' +
          '<a class="pdf-download" href="' + src + '" download><span lang="ko">내려받기</span><span lang="en">Download</span></a>' +
        '</p>' +
        '<iframe class="pdf-frame" src="' + src + '#view=FitH" title="' + title.replace(/"/g, '&quot;') + '" loading="lazy"></iframe>';
    }).catch(empty);
  });

  /* 학술지 논문: data-href 에 주소가 있으면 '학술지에서 읽기', 없으면 '게재 후 연결 예정' */
  Array.prototype.slice.call(document.querySelectorAll('.ext[data-href]')).forEach(function (box) {
    var href = (box.getAttribute('data-href') || '').trim();
    box.innerHTML = href
      ? '<p class="pdf-actions"><a class="btn" href="' + href.replace(/"/g, '&quot;') + '" target="_blank" rel="noopener"><span lang="ko">학술지에서 읽기</span><span lang="en">Read in the journal</span></a></p>'
      : '<p class="pdf-empty"><span lang="ko">학술지 게재 후 링크가 연결됩니다.</span><span lang="en">A link will be added after publication.</span></p>';
  });

  /* 작품활동 그림: data-base 뒤에 -1.jpg, -2.jpg … 를 차례로 찾아 붙입니다 */
  Array.prototype.slice.call(document.querySelectorAll('.project-images[data-base]')).forEach(function (box) {
    var base = box.getAttribute('data-base');
    var hasStatic = !!box.querySelector('.frame');
    var titleEl = box.closest('.project') && box.closest('.project').querySelector('.project-title [lang="ko"]');
    var alt = titleEl ? titleEl.textContent : '';
    function frame(src, empty) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'frame frame--thumb' + (empty ? ' is-empty' : '');
      b.setAttribute('aria-label', '크게 보기 / View');
      if (empty) { b.setAttribute('data-file', src); b.disabled = true; }
      else { var im = document.createElement('img'); im.src = src; im.alt = alt; b.appendChild(im); }
      box.appendChild(b);
    }
    (function next(i) {
      if (i > 40) return;
      var src = base + '-' + i + '.jpg';
      var probe = new Image();
      probe.onload = function () { frame(src, false); next(i + 1); };
      probe.onerror = function () { if (i === 1 && !hasStatic) frame(src, true); };
      probe.src = src;
    })(1);
  });

  /* 영상: data-youtube 주소가 있으면 유튜브, 없으면 data-src 파일, 둘 다 없으면 '영상 준비 중' */
  Array.prototype.slice.call(document.querySelectorAll('.video')).forEach(function (box) {
    var yt = (box.getAttribute('data-youtube') || '').trim();
    var src = box.getAttribute('data-src');
    var title = (box.getAttribute('data-title') || '').replace(/"/g, '&quot;');
    function empty() {
      box.innerHTML = '<p class="pdf-empty"><span lang="ko">영상 준비 중입니다.</span><span lang="en">Video coming soon.</span></p>';
    }
    var m = yt.match(/(?:youtu\.be\/|[?&]v=|embed\/|shorts\/)([\w-]{11})/);
    if (m) {
      box.innerHTML = '<div class="video-frame"><iframe src="https://www.youtube-nocookie.com/embed/' + m[1] +
        '" title="' + title + '" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen loading="lazy"></iframe></div>';
      return;
    }
    if (!src) return empty();
    fetch(src, { method: 'HEAD', cache: 'no-store' }).then(function (r) {
      if (!r.ok) return empty();
      box.innerHTML = '<div class="video-frame"><video src="' + src + '" controls playsinline preload="metadata" title="' + title + '"></video></div>';
    }).catch(empty);
  });

  /* 그림을 누르면 크게 보기 (링크로 된 웹툰 표지는 제외) */
  var viewer = document.getElementById('viewer');
  if (!viewer || typeof viewer.showModal !== 'function') return;
  var vImg = viewer.querySelector('img');
  var vCap = viewer.querySelector('.viewer-caption');

  document.addEventListener('click', function (e) {
    var frame = e.target.closest('button.frame');
    if (!frame || frame.classList.contains('is-empty')) return;
    var img = frame.querySelector('img');
    if (!img || !img.complete || !img.naturalWidth) return;
    vImg.src = img.getAttribute('data-full') || img.currentSrc || img.src;
    vImg.alt = img.alt;
    var holder = frame.closest('figure') || frame.closest('.project');
    var cap = holder && holder.querySelector('figcaption, .project-cap');
    vCap.innerHTML = cap ? cap.innerHTML : '';
    viewer.showModal();
  });
  viewer.addEventListener('click', function (e) {
    /* 바깥, 닫기 단추, 크게 본 그림을 누르면 닫힘 */
    if (e.target === viewer || e.target === vImg || e.target.closest('.viewer-close')) viewer.close();
  });
})();
