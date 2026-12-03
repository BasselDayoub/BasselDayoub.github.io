// Mobile menu
document.addEventListener('DOMContentLoaded', function () {
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  /*
   * Embedded tools.
   * data-fit="content"  (default): the frame grows to the tool's full height, so the
   *                     page scrolls normally with no scroll-inside-a-scroll.
   * data-fit="viewport": the frame fills the screen and the tool scrolls inside it
   *                     (for tools with sticky panels that need their own scroll).
   * Either way, the visible slice of the frame is passed into the tool as CSS
   * variables (--vis-top, --vis-h) so pop-ups and toasts open where the user is looking.
   */
  var frames = Array.prototype.slice.call(document.querySelectorAll('iframe.tool-frame'));

  function docOf(frame) {
    try { return frame.contentDocument; } catch (e) { return null; }
  }

  function contentHeight(doc) {
    var b = doc.body;
    var cs = doc.defaultView.getComputedStyle(b);
    return Math.ceil(b.offsetTop + b.offsetHeight + parseFloat(cs.marginBottom || 0));
  }

  function fit(frame) {
    var doc = docOf(frame);
    if (!doc || !doc.body) return;
    if (frame.dataset.fit === 'viewport') {
      var header = document.querySelector('.site-header');
      var h = window.innerHeight - (header ? header.offsetHeight : 0) - 16;
      frame.style.height = Math.max(560, h) + 'px';
    } else {
      var ch = contentHeight(doc);
      if (ch > 0 && Math.abs(ch - frame.offsetHeight) > 2) frame.style.height = ch + 'px';
    }
  }

  function passVisibleArea(frame) {
    var doc = docOf(frame);
    if (!doc) return;
    var r = frame.getBoundingClientRect();
    var top = Math.max(0, -r.top);
    var visH = Math.max(0, Math.min(window.innerHeight, r.bottom) - Math.max(0, r.top));
    doc.documentElement.style.setProperty('--vis-top', top + 'px');
    doc.documentElement.style.setProperty('--vis-h', (visH || window.innerHeight) + 'px');
  }

  frames.forEach(function (frame) {
    frame.addEventListener('load', function () {
      var doc = docOf(frame);
      if (!doc) return;
      if (frame.dataset.fit !== 'viewport') {
        // Full-screen layouts (100vh) would grow forever inside an auto-height frame.
        var s = doc.createElement('style');
        s.textContent = 'html,body{min-height:0!important;height:auto!important}.min-h-screen{min-height:0!important}';
        doc.head.appendChild(s);
      }
      fit(frame);
      passVisibleArea(frame);
      if (window.ResizeObserver && doc.body) {
        new ResizeObserver(function () { fit(frame); }).observe(doc.body);
      }
      // Late-loading content (CDN styles, fonts) can change the height after load.
      var n = 0, t = setInterval(function () { fit(frame); if (++n > 20) clearInterval(t); }, 500);
    });
  });

  function onView() { frames.forEach(function (f) { passVisibleArea(f); }); }
  window.addEventListener('scroll', onView, { passive: true });
  window.addEventListener('resize', function () { frames.forEach(fit); onView(); });

  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
});
