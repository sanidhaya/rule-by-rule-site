// Everything here is movement only. The styles that hide or animate anything
// need the "motion" class set below, so without this file the page is complete.
(function () {
  var root = document.documentElement;
  if (!('IntersectionObserver' in window)) return;

  // Show each item the first time it enters the window.
  var observer = new IntersectionObserver(function (entries) {
    var perRow = {};
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      // Items that share a top edge sit side by side: start them in turn.
      var row = Math.round(entry.boundingClientRect.top);
      var place = perRow[row] || 0;
      perRow[row] = place + 1;
      entry.target.style.setProperty('--wait', place * 0.12 + 's');
      entry.target.classList.add('in');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.2 });

  document.querySelectorAll('.reveal').forEach(function (item) {
    observer.observe(item);
  });

  // Fill the line under the header and the line beside the steps.
  var steps = document.querySelector('.steps');
  var queued = false;

  function share(value, start, end) {
    if (end <= start) return 1;
    return Math.min(1, Math.max(0, (value - start) / (end - start)));
  }

  function draw() {
    queued = false;
    var y = window.scrollY;
    var last = root.scrollHeight - window.innerHeight;
    root.style.setProperty('--read', share(y, 0, last));

    if (!steps) return;
    var box = steps.getBoundingClientRect();
    var start = y + box.top - window.innerHeight * 0.6;
    // On a tall window the page can end before the steps pass the 60% mark.
    var end = Math.min(start + box.height, last);
    steps.style.setProperty('--fill', share(y, start, end));
  }

  function queue() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(draw);
  }

  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue);
  window.addEventListener('load', queue);

  draw();
  root.classList.add('motion');
})();
