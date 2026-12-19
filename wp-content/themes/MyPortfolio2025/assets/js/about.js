// History のタイムラインを、スクロールに合わせてフェードインさせる
(function () {
  const items = document.querySelectorAll('.timeline-item');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!items.length || reduceMotion || !('IntersectionObserver' in window)) {
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.remove('is-hidden');
        observer.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -10% 0px' });

  items.forEach((item) => {
    item.classList.add('is-hidden');
    observer.observe(item);
  });
})();
