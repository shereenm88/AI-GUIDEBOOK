(() => {
  const S = window.SITE, main = document.getElementById('main');
  const esc = t => String(t).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  // Analytics: aggregate events only. Never pass names, emails, or personal data here.
  const track = (name, data) => { try { window.umami && umami.track(name, data); } catch (e) {} };
  const TITLES = { prompts: 'Prompts', notes: 'Learning Notes', finds: 'Tool Finds', start: 'Start Here' };
  const LEVELS = ['All', 'Beginner', 'Intermediate', 'Advanced'];
  const TOOLS = ['All', 'Copilot', 'Claude', 'Gemini', 'ChatGPT'];
  const st = { level: 'All', tool: 'All', tag: {} };
  let route = 'prompts';
  const allPrompts = S.releases.flatMap(r => r.prompts);
  const uniq = a => [...new Set(a)].sort();

  const bar = (label, items, key, cur) =>
    `<div class="bar" role="group" aria-label="${label}"><span class="lbl">${label}</span>` +
    items.map(i => `<button class="chip" data-k="${key}" data-v="${esc(i)}" aria-pressed="${cur === i}">${esc(i)}</button>`).join('') + '</div>';

  const signup = () => `<div class="panel">
    <div class="box"><h3>Get new releases by email</h3>
      <p class="small" style="margin:0">One friendly email per release. No spam.</p>
      <form class="signup" action="http://shereenm88.github.io/AI-GUIDEBOOK/" method="post" target="_blank">
        <input type="email" name="email" placeholder="you@example.com" aria-label="Email address" required>
        <button class="btn" type="submit" data-signup>Subscribe</button></form></div>
    <div class="box bonus"><h3>${esc(S.bonus.title)}</h3><p style="margin:0">${esc(S.bonus.text)}</p></div></div>`;

  const promptCard = p => `<article class="card prompt"><div class="meta">
      <span class="pill lv-${p.level}">${p.level}</span>${p.tools.map(t => `<span class="pill tool">${esc(t)}</span>`).join('')}</div>
    <h4>${esc(p.title)}</h4><pre>${esc(p.text)}</pre>
    <div class="row"><span class="tags">${p.tags.map(esc).join(' · ')}</span>
    <button class="copy" data-copy="${p.id}" aria-live="polite">Copy</button></div></article>`;

  const pass = p => (st.level === 'All' || p.level === st.level) &&
    (st.tool === 'All' || p.tools.includes('Any') || p.tools.includes(st.tool)) &&
    (!st.tag.prompts || p.tags.includes(st.tag.prompts));

  function list() {
    const el = document.getElementById('list');
    if (route === 'prompts') {
      const html = S.releases.map(r => {
        const ps = r.prompts.filter(pass);
        return ps.length ? `<section class="release"><header><h3>${esc(r.title)}</h3><p class="desc">${esc(r.description)}</p>
          <a data-out="linkedin" href="${esc(r.linkedin)}" target="_blank" rel="noopener">Read the LinkedIn issue →</a></header>
          <div class="grid">${ps.map(promptCard).join('')}</div></section>` : '';
      }).join('');
      el.innerHTML = html || '<p class="empty">No prompts match those filters yet. Try clearing one.</p>';
    } else {
      const items = (route === 'notes' ? S.notes : S.finds).filter(i => !st.tag[route] || i.tags.includes(st.tag[route]));
      el.innerHTML = items.length ? `<div class="grid">${items.map(i => route === 'notes'
        ? `<article class="card"><h3>${esc(i.title)}</h3><p class="small">${esc(i.source)}</p><p>${esc(i.text)}</p><p class="tags">${i.tags.map(esc).join(' · ')}</p></article>`
        : `<article class="card"><h3>${esc(i.title)}</h3>
            <p class="field"><b>What it is</b>${esc(i.what)}</p><p class="field"><b>How I used it</b>${esc(i.how)}</p>
            <p class="field"><b>My verdict</b>${esc(i.verdict)}</p><p class="tags">${i.tags.map(esc).join(' · ')}</p></article>`).join('')}</div>`
        : '<p class="empty">Nothing matches that tag yet.</p>';
    }
  }

  function render() {
    route = TITLES[location.hash.slice(1)] ? location.hash.slice(1) : 'prompts';
    document.querySelectorAll('nav a').forEach(a => a.dataset.nav === route ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
    const tagSrc = route === 'prompts' ? allPrompts : route === 'notes' ? S.notes : S.finds;
    const tags = uniq(tagSrc.flatMap(i => i.tags));
    let html = '';
    if (route === 'prompts') {
      html = `<div class="hero"><span class="eyebrow">Free · Open · Tool-neutral</span><h1>Prompts that give you time back</h1>
        <p class="lead">${esc(S.intro)}</p></div>${signup()}<p class="trust">${esc(S.trust)}</p>
        <div class="filters">${bar('Level', LEVELS, 'level', st.level)}${bar('Tool', TOOLS, 'tool', st.tool)}${bar('Topic', tags, 'tag', st.tag.prompts)}</div><div id="list"></div>`;
    } else if (route === 'start') {
      const best = S.startHere.map(id => allPrompts.find(p => p.id === id)).filter(Boolean);
      html = `<div class="hero"><span class="eyebrow">New here?</span><h1>Start with these three</h1>
        <p class="lead">My three most useful prompts. Copy one, paste it into any AI tool, and swap in your own text where you see [brackets].</p></div>
        <div class="grid" style="margin-bottom:30px">${best.map(promptCard).join('')}</div>${signup()}`;
    } else {
      html = `<div class="hero"><h1>${TITLES[route]}</h1><p class="lead">${route === 'notes' ? 'Short takeaways from courses I take.' : 'Repos, skills, and tools I tried, with an honest verdict.'}</p></div>
        <div class="filters">${bar('Topic', tags, 'tag', st.tag[route])}</div><div id="list"></div>`;
    }
    main.innerHTML = html;
    if (route !== 'start') list();
    window.scrollTo(0, 0);
    try { umami.track(p => ({ ...p, url: '/' + route, title: TITLES[route] })); } catch (e) {}
  }

  async function copyText(t) {
    try { await navigator.clipboard.writeText(t); return true; }
    catch (e) {
      const a = document.createElement('textarea'); a.value = t; a.style.position = 'fixed'; a.style.opacity = '0';
      document.body.appendChild(a); a.select(); let ok = false;
      try { ok = document.execCommand('copy'); } catch (_) {}
      a.remove(); return ok;
    }
  }

  document.addEventListener('click', async e => {
    const c = e.target.closest('[data-copy]');
    if (c) {
      const p = allPrompts.find(x => x.id === c.dataset.copy);
      if (await copyText(p.text)) {
        track('copy_prompt', { prompt: p.title, level: p.level, tool: p.tools.join(', ') });
        c.textContent = 'Copied!'; c.classList.add('done');
        setTimeout(() => { c.textContent = 'Copy'; c.classList.remove('done'); }, 1800);
      } else c.textContent = 'Press Ctrl/Cmd+C';
      return;
    }
    const f = e.target.closest('.chip');
    if (f) {
      const k = f.dataset.k, v = f.dataset.v;
      if (k === 'tag') { st.tag[route] = st.tag[route] === v ? null : v; track('filter_tag', { section: route, tag: v }); }
      else { st[k] = v; track(k === 'level' ? 'level_tab' : 'filter_tool', { [k]: v }); }
      f.parentElement.querySelectorAll('.chip').forEach(b => b.setAttribute('aria-pressed',
        k === 'tag' ? String(st.tag[route] === b.dataset.v) : String(st[k] === b.dataset.v)));
      list(); return;
    }
    if (e.target.closest('[data-signup]')) track('signup_click');
    const o = e.target.closest('a[data-out]');
    if (o) track('outbound_click', { target: o.dataset.out });
  });

  window.addEventListener('hashchange', render);
  render();
})();
