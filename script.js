(function () {
  'use strict';

  var toggle = document.getElementById('navToggle');
  var nav = document.getElementById('nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.innerHTML = '<svg><use href="#' + (open ? 'i-close' : 'i-menu') + '"></use></svg>';
    });
    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.innerHTML = '<svg><use href="#i-menu"></use></svg>';
      });
    });
  }

  var archTabs = document.querySelectorAll('.arch-tab');
  var archImg = document.getElementById('archImg');
  archTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      archTabs.forEach(function (t) { t.classList.remove('active'); });
      tab.classList.add('active');
      if (!archImg) return;
      archImg.style.opacity = '0';
      archImg.style.transition = 'opacity .18s ease';
      window.setTimeout(function () {
        archImg.src = tab.getAttribute('data-img');
        archImg.alt = tab.getAttribute('data-alt') || tab.textContent.trim();
        archImg.style.opacity = '1';
      }, 180);
    });
  });

  var revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.07, rootMargin: '0px 0px -40px 0px' });
    revealItems.forEach(function (item) {
      item.style.transitionDelay = (Math.random() * 70).toFixed(0) + 'ms';
      observer.observe(item);
    });
  } else {
    revealItems.forEach(function (item) { item.classList.add('visible'); });
  }

  var header = document.querySelector('.header');
  window.addEventListener('scroll', function () {
    if (!header) return;
    header.style.boxShadow = window.scrollY > 16 ? '0 8px 26px rgba(9,35,70,.08)' : 'none';
  }, { passive: true });

  // 首屏产品卡片轻微跟随鼠标，增加空间感
  var visual = document.querySelector('.hero-visual');
  var card = document.querySelector('.hero-card');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (visual && card && !reduce && window.matchMedia('(pointer:fine)').matches) {
    visual.addEventListener('mousemove', function (e) {
      var r = visual.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5;
      var y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = 'rotateY(' + (x * 4).toFixed(2) + 'deg) rotateX(' + (-y * 3).toFixed(2) + 'deg)';
    });
    visual.addEventListener('mouseleave', function () {
      card.style.transform = '';
    });
  }
  // 首屏 FLAGSHIP 卡片：三张产品图切换（含型号与参数文案联动）
  var slider = document.querySelector('[data-hero-slider]');
  if (slider) {
    var track = slider.querySelector('.hero-track');
    var slides = Array.prototype.slice.call(slider.querySelectorAll('.hero-slide'));
    var dots = Array.prototype.slice.call(slider.querySelectorAll('.hero-dots button'));
    var modelEl = document.querySelector('[data-slide-model]');
    var footEl = document.querySelector('[data-slide-foot]');
    var badgeEl = document.querySelector('[data-slide-badge]');
    var current = 0;
    var timer = null;

    var goTo = function (index) {
      if (!slides.length) return;
      current = (index + slides.length) % slides.length;
      track.style.transform = 'translateX(' + (-current * 100) + '%)';
      slides.forEach(function (slide, i) {
        slide.classList.toggle('is-active', i === current);
        slide.setAttribute('aria-hidden', i === current ? 'false' : 'true');
      });
      dots.forEach(function (dot, i) {
        dot.classList.toggle('is-active', i === current);
        dot.setAttribute('aria-selected', String(i === current));
      });
      var active = slides[current];
      if (modelEl && active.getAttribute('data-model')) modelEl.textContent = active.getAttribute('data-model');
      if (footEl && active.getAttribute('data-foot')) footEl.textContent = active.getAttribute('data-foot');
      if (badgeEl && active.getAttribute('data-badge')) badgeEl.textContent = active.getAttribute('data-badge');
      var visual = document.querySelector('.hero-visual');
      // 仅产品白底图（data-tags="on"）显示协议气泡，海报/实景图隐藏以免遮挡图内文字
      if (visual) visual.classList.toggle('is-gallery', active.getAttribute('data-tags') !== 'on');
    };

    var stop = function () {
      if (timer) { window.clearInterval(timer); timer = null; }
    };
    var start = function () {
      stop();
      if (slides.length < 2 || reduce) return;
      timer = window.setInterval(function () { goTo(current + 1); }, 6000);
    };

    dots.forEach(function (dot, i) {
      dot.addEventListener('click', function () { goTo(i); start(); });
    });

    var prevBtn = slider.querySelector('.hs-prev');
    var nextBtn = slider.querySelector('.hs-next');
    if (prevBtn) prevBtn.addEventListener('click', function () { goTo(current - 1); start(); });
    if (nextBtn) nextBtn.addEventListener('click', function () { goTo(current + 1); start(); });

    slider.addEventListener('mouseenter', stop);
    slider.addEventListener('mouseleave', start);
    slider.addEventListener('focusin', stop);

    var startX = null;
    slider.addEventListener('touchstart', function (e) {
      startX = e.touches[0].clientX;
      stop();
    }, { passive: true });
    slider.addEventListener('touchend', function (e) {
      if (startX === null) return;
      var dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 36) goTo(current + (dx < 0 ? 1 : -1));
      startX = null;
      start();
    }, { passive: true });

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stop(); else start();
    });

    goTo(0);
    start();
  }
})();
