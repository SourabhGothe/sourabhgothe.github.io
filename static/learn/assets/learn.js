/* Learn — shared runtime: passphrase curtain, progress store, quiz engine.
   NOTE: the passphrase is only a curtain on a public static site, not security. */
(function(){
  // sha256 hex of the passphrase. To change it: in a browser console run
  //   crypto.subtle.digest('SHA-256',new TextEncoder().encode('NEW')).then(b=>console.log([...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')))
  const KEY_HASH = window.LEARN_KEY_HASH || '6a8da52e920664ef15b3c36c0edb24e27e6604bb2dc2f6c7c1f1f5076ff28ee9';
  const root = document.documentElement;
  const store = {
    get(k, d){ try{ const v = localStorage.getItem('learn.'+k); return v==null ? d : JSON.parse(v); }catch(e){ return d; } },
    set(k, v){ try{ localStorage.setItem('learn.'+k, JSON.stringify(v)); }catch(e){} }
  };
  window.LearnStore = store;
  if (store.get('unlocked') !== KEY_HASH) root.classList.add('locked');

  async function sha(s){
    const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s.trim().toLowerCase()));
    return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
  }
  function buildGate(){
    if (!root.classList.contains('locked')) return;
    const g = document.createElement('div'); g.id='gate';
    g.innerHTML = `<form class="card"><h1>Learn</h1><p class="muted small">Personal study notes. Enter the key.</p>
      <input type="password" autocomplete="current-password" aria-label="Key" autofocus>
      <div class="err" role="alert"></div><button class="btn primary" type="submit">Open</button></form>`;
    document.body.appendChild(g);
    const f = g.querySelector('form'), inp = g.querySelector('input'), err = g.querySelector('.err');
    f.addEventListener('submit', async e=>{
      e.preventDefault();
      if (await sha(inp.value) === KEY_HASH){ store.set('unlocked', KEY_HASH); root.classList.remove('locked'); g.remove(); document.dispatchEvent(new Event('learn:unlocked')); }
      else { err.textContent = 'Not quite.'; inp.select(); }
    });
    setTimeout(()=>inp.focus(), 50);
  }

  // progress: {topicId: {visited: ts, quiz: {qid: 'got'|'miss'}}}
  const P = {
    all(){ return store.get('progress', {}); },
    topic(id){ return this.all()[id] || {quiz:{}}; },
    save(id, t){ const a = this.all(); a[id] = t; store.set('progress', a); },
    visit(id){ const t = this.topic(id); t.visited = Date.now(); t.quiz = t.quiz||{}; this.save(id, t); store.set('last', id); },
    mark(id, qid, s){ const t = this.topic(id); t.quiz = t.quiz||{}; t.quiz[qid] = s; this.save(id, t); },
    mastery(id, total){ const q = (this.topic(id).quiz)||{}; const got = Object.values(q).filter(v=>v==='got').length; return total ? got/total : 0; }
  };
  window.LearnProgress = P;

  // Quiz engine: <section class="quiz" data-topic="id"><div class="q" data-id="q1"><div class="p">..</div><div class="a">..</div></div>...</section>
  function initQuiz(){
    document.querySelectorAll('.quiz[data-topic]').forEach(qz=>{
      const id = qz.dataset.topic, qs = [...qz.querySelectorAll('.q')];
      const scoreEl = document.createElement('div'); scoreEl.className='card score';
      qs.forEach((q,i)=>{
        const qid = q.dataset.id || ('q'+(i+1));
        const p = q.querySelector('.p'); p.insertAdjacentHTML('afterbegin', `<span class="num">${String(i+1).padStart(2,'0')}</span>`);
        const row = document.createElement('div'); row.className='row';
        row.innerHTML = `<button class="btn" data-act="reveal">Think first, then reveal</button>
          <button class="btn good" data-act="got" hidden>I had it</button><button class="btn bad" data-act="miss" hidden>I missed it</button>`;
        q.insertBefore(row, q.querySelector('.a'));
        const st = P.topic(id).quiz?.[qid]; if (st) q.dataset.state = st;
        row.addEventListener('click', e=>{
          const act = e.target.closest('button')?.dataset.act; if(!act) return;
          if (act==='reveal'){ q.classList.toggle('open'); row.querySelectorAll('[data-act=got],[data-act=miss]').forEach(b=>b.hidden=!q.classList.contains('open')); }
          else { q.dataset.state = act; P.mark(id, qid, act); render(); }
        });
      });
      function render(){
        const st = P.topic(id).quiz||{};
        const got = qs.filter((q,i)=>st[q.dataset.id||('q'+(i+1))]==='got').length;
        const miss = qs.filter((q,i)=>st[q.dataset.id||('q'+(i+1))]==='miss').length;
        scoreEl.innerHTML = `<span><b>${got}</b> / ${qs.length} solid · <span style="color:var(--bad)">${miss} to revisit</span></span>
          <span class="row" style="display:flex;gap:8px"><button class="btn" data-act="misses">Show only misses</button><button class="btn" data-act="reset">Reset</button></span>`;
      }
      scoreEl.addEventListener('click', e=>{
        const act = e.target.closest('button')?.dataset.act;
        if (act==='reset'){ const t=P.topic(id); t.quiz={}; P.save(id,t); qs.forEach(q=>{delete q.dataset.state;q.classList.remove('open')}); render(); }
        if (act==='misses'){ qz.classList.toggle('only-miss'); qs.forEach(q=>q.hidden = qz.classList.contains('only-miss') && q.dataset.state!=='miss'); }
      });
      qz.appendChild(scoreEl); render();
    });
  }
  document.addEventListener('DOMContentLoaded', ()=>{
    buildGate(); initQuiz();
    const tid = document.body.dataset.topic; if (tid) P.visit(tid);
  });
})();
