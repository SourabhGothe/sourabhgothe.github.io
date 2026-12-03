/* Learn — chapter stepper shared by topic pages.
   Page: <body data-topic="id">, sections .chap[data-t], #steps nav, #prev/#next buttons, [data-view] toggle.
   Widgets: put <div data-w="name"> in a chapter and register window.W[name] = el => {...}; built lazily. */
(function(){
  window.W = window.W || {};
  function init(){
    const key = document.body.dataset.topic;
    const C = [...document.querySelectorAll('.chap')], built = new Set();
    const buildCh = i => { if (built.has(i)) return; built.add(i);
      C[i].querySelectorAll('[data-w]').forEach(el => { const f = window.W[el.dataset.w]; if (f) f(el); }); };
    const stepsEl = document.getElementById('steps'); let cur = 0;
    const seen = new Set(LearnStore.get(key+'.seen', []));
    C.forEach((c,i) => { const b = document.createElement('button'); b.textContent = (i+1)+'. '+c.dataset.t; b.onclick = () => go(i); stepsEl.appendChild(b); });
    function go(i){ cur = Math.max(0, Math.min(C.length-1, i)); C.forEach((c,j) => c.classList.toggle('on', j===cur)); buildCh(cur);
      seen.add(cur); LearnStore.set(key+'.seen', [...seen]); LearnStore.set(key+'.ch', cur);
      [...stepsEl.children].forEach((b,j) => { b.classList.toggle('on', j===cur); b.classList.toggle('seen', seen.has(j)); });
      document.getElementById('prev').disabled = cur===0;
      document.getElementById('next').textContent = cur===C.length-1 ? 'Done ✓' : 'Next →';
      history.replaceState(null, '', '#'+(cur+1)); }
    document.getElementById('prev').onclick = () => { go(cur-1); scrollTo({top:0, behavior:'smooth'}); };
    document.getElementById('next').onclick = () => { if (cur===C.length-1) { location.href = '../'; return; } go(cur+1); scrollTo({top:0, behavior:'smooth'}); };
    document.querySelectorAll('[data-view]').forEach(b => b.onclick = () => {
      document.querySelectorAll('[data-view]').forEach(x => x.classList.toggle('on', x===b));
      const all = b.dataset.view==='all'; document.body.classList.toggle('all', all); if (all) C.forEach((c,i) => buildCh(i));
      LearnStore.set(key+'.view', b.dataset.view); });
    document.addEventListener('keydown', e => { if (e.target.closest('input,textarea,select')) return;
      if (e.key==='ArrowRight') go(cur+1); if (e.key==='ArrowLeft') go(cur-1); });
    const h = parseInt(location.hash.slice(1)); go(h ? h-1 : LearnStore.get(key+'.ch', 0));
    if (LearnStore.get(key+'.view', 'step')==='all') document.querySelector('[data-view=all]').click();
  }
  const ready = () => document.documentElement.classList.contains('locked') ? document.addEventListener('learn:unlocked', init) : init();
  document.readyState==='loading' ? document.addEventListener('DOMContentLoaded', ready) : ready();
})();
