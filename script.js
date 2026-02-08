(function () {
  'use strict';

  const menuToggle = document.getElementById('menuToggle');
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('overlay');
  const subLinks = document.querySelectorAll('.sub-link[data-filter]');
  const cards = document.querySelectorAll('.portfolio-card');

  function openMenu() {
    sidebar.classList.add('open');
    overlay.classList.add('visible');
    menuToggle.classList.add('open');
    menuToggle.setAttribute('aria-label', '메뉴 닫기');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    sidebar.classList.remove('open');
    overlay.classList.remove('visible');
    menuToggle.classList.remove('open');
    menuToggle.setAttribute('aria-label', '메뉴 열기');
    document.body.style.overflow = '';
  }

  function toggleMenu() {
    if (sidebar.classList.contains('open')) {
      closeMenu();
    } else {
      openMenu();
    }
  }

  if (menuToggle) {
    menuToggle.addEventListener('click', toggleMenu);
  }
  if (overlay) {
    overlay.addEventListener('click', closeMenu);
  }

  // 포트폴리오 필터
  function filterPortfolio(filter) {
    subLinks.forEach(function (link) {
      link.classList.toggle('active', link.getAttribute('data-filter') === filter);
    });
    cards.forEach(function (card) {
      const category = card.getAttribute('data-category');
      const show = filter === 'all' || category === filter;
      card.classList.toggle('hidden', !show);
    });
  }

  subLinks.forEach(function (link) {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      const filter = link.getAttribute('data-filter');
      filterPortfolio(filter);
      if (window.innerWidth <= 768) {
        closeMenu();
      }
    });
  });

  // 창 크기 변경 시 모바일에서 사이드바 열려 있으면 닫기
  window.addEventListener('resize', function () {
    if (window.innerWidth > 768 && sidebar.classList.contains('open')) {
      closeMenu();
    }
  });

  // 이미지 팝업 (썸네일 클릭 시 크게 보기 + 이전/다음)
  const imagePopup = document.getElementById('imagePopup');
  const imagePopupOverlay = document.getElementById('imagePopupOverlay');
  const imagePopupClose = document.getElementById('imagePopupClose');
  const imagePopupPrev = document.getElementById('imagePopupPrev');
  const imagePopupNext = document.getElementById('imagePopupNext');
  const imagePopupImg = document.getElementById('imagePopupImg');

  function getVisibleCards() {
    return Array.prototype.filter.call(cards, function (card) {
      return !card.classList.contains('hidden');
    });
  }

  function getLargeImageUrl(src) {
    if (!src) return src;
    return src
      .replace(/w=\d+/, 'w=1200')
      .replace(/h=\d+/, 'h=840');
  }

  var currentPopupIndex = 0;
  var visibleCardsList = [];

  function showPopupImageAtIndex(index) {
    if (!visibleCardsList.length || !imagePopupImg) return;
    var i = (index + visibleCardsList.length) % visibleCardsList.length;
    currentPopupIndex = i;
    var card = visibleCardsList[i];
    var img = card.querySelector('.card-image img');
    if (img && img.src) {
      imagePopupImg.src = getLargeImageUrl(img.src);
      imagePopupImg.alt = img.alt || '';
    }
  }

  function openImagePopup(clickedCard) {
    if (!imagePopupImg || !imagePopup) return;
    visibleCardsList = getVisibleCards();
    var idx = visibleCardsList.indexOf(clickedCard);
    if (idx < 0) idx = 0;
    currentPopupIndex = idx;
    showPopupImageAtIndex(currentPopupIndex);
    imagePopup.classList.add('open');
    imagePopup.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeImagePopup() {
    if (!imagePopup) return;
    imagePopup.classList.remove('open');
    imagePopup.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function goPrev() {
    showPopupImageAtIndex(currentPopupIndex - 1);
  }

  function goNext() {
    showPopupImageAtIndex(currentPopupIndex + 1);
  }

  cards.forEach(function (card) {
    var wrap = card.querySelector('.card-image');
    if (!wrap) return;
    wrap.addEventListener('click', function () {
      openImagePopup(card);
    });
  });

  if (imagePopupOverlay) imagePopupOverlay.addEventListener('click', closeImagePopup);
  if (imagePopupClose) imagePopupClose.addEventListener('click', closeImagePopup);
  if (imagePopupPrev) imagePopupPrev.addEventListener('click', function (e) { e.stopPropagation(); goPrev(); });
  if (imagePopupNext) imagePopupNext.addEventListener('click', function (e) { e.stopPropagation(); goNext(); });

  document.addEventListener('keydown', function (e) {
    if (!imagePopup || !imagePopup.classList.contains('open')) return;
    if (e.key === 'Escape') {
      closeImagePopup();
    } else if (e.key === 'ArrowLeft') {
      goPrev();
    } else if (e.key === 'ArrowRight') {
      goNext();
    }
  });
})();
