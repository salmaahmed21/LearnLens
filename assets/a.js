/* LearnLens Design A: dialogs (Figma overlays) and the story state that links pages together. */
(function () {
  function g(k) { try { return sessionStorage.getItem('ll_' + k); } catch (e) { return null; } }
  function s(k, v) { try { sessionStorage.setItem('ll_' + k, v); } catch (e) {} }
  function setAll(str) { (str || '').split(';').forEach(function (kv) { if (!kv) return; var p = kv.split('='); s(p[0], p[1]); }); }
  setAll(document.body.getAttribute('data-set'));

  /* [state, value, link target, replacement, only in the side menu] */
  var ROUTES = [["gap", "dismissed", "66_t_publish.html", "106_t_publish_nopractice.html", 0], ["gap", "dismissed", "67_t_published.html", "107_t_published_nopractice.html", 0], ["gap", "dismissed", "68_t_dash_done.html", "108_t_dash_nopractice.html", 0], ["gap", "dismissed", "19_s_dash_post.html", "109_s_dash_nopractice.html", 0], ["gap", "dismissed", "21_s_results.html", "110_s_results_nopractice.html", 0], ["gap", "dismissed", "27_s_practice0.html", "111_s_practice_none.html", 0], ["q1", "soil", "76_t_practice_review.html", "115_t_practice_review_soil.html", 0], ["q1", "soil", "32_s_practice_feedback.html", "116_s_practice_feedback_soil.html", 0], ["q1", "stones", "76_t_practice_review.html", "120_t_practice_review_stones.html", 0], ["q1", "stones", "32_s_practice_feedback.html", "121_s_practice_feedback_stones.html", 0], ["tib", "done", "38_s_tib.html", "101_s_tib_feedback.html", 1], ["voice", "done", "34_s_voice.html", "99_s_voice_feedback.html", 1]];
  document.querySelectorAll('a[href]').forEach(function (a) {
    if (a.hasAttribute('data-noroute')) return;
    var h = a.getAttribute('href');
    ROUTES.forEach(function (r) {
      if (h === r[2] && g(r[0]) === r[1] && (!r[4] || a.closest('.nav'))) a.setAttribute('href', r[3]);
    });
  });
  document.querySelectorAll('[data-ov-unless]').forEach(function (a) {
    var p = a.getAttribute('data-ov-unless').split('=');
    if (g(p[0]) === p[1]) { a.removeAttribute('data-ov'); a.setAttribute('href', a.getAttribute('data-href')); }
  });

  var last = null;
  function closeAll() { document.querySelectorAll('.llov').forEach(function (o) { o.hidden = true; }); }
  function open(id) {
    var o = document.getElementById('ov-' + id);
    if (!o) return false;
    if (!last || !last.closest || !last.closest('.llov')) last = document.activeElement;
    closeAll(); o.hidden = false;
    var f = o.querySelector('a,button'); if (f) f.focus();
    return true;
  }

  /* A locked button opens its reminder dialog instead of an inline message. */
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[data-gate]');
    if (a && a.classList.contains('locked') && document.getElementById('ov-gate-' + a.dataset.gate)) {
      e.preventDefault(); e.stopImmediatePropagation(); open('gate-' + a.dataset.gate);
    }
  }, true);

  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-ov]');
    if (t) { e.preventDefault(); open(t.getAttribute('data-ov')); return; }
    var c = e.target.closest('[data-close]');
    if (c) { e.preventDefault(); closeAll(); if (last && last.focus) last.focus(); last = null; return; }
    if (e.target.classList && e.target.classList.contains('llov')) { closeAll(); return; }
    var k = e.target.closest('[data-setclick]');
    if (k) setAll(k.getAttribute('data-setclick'));
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeAll(); });
})();
