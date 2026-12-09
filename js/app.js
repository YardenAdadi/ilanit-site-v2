/* רכיבי האתר: קוראים את התוכן מ-window.SITE ובונים את 4 החלקים */
{
const S = window.SITE;
const $ = (q, r = document) => r.querySelector(q);
const $$ = (q, r = document) => [...r.querySelectorAll(q)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icon = (n, cls = 'ic') => `<svg class="${cls}" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const store = { get(k){ try{ return localStorage.getItem(k) }catch(e){ return null } }, set(k,v){ try{ localStorage.setItem(k,v) }catch(e){} } };
/* "שורה ראשונה|שורה שנייה": השורה השנייה בצבע המעבר */
const h2 = t => { const [a, b] = t.split('|'); return b ? `${esc(a)}<br><span class="gt">${esc(b)}</span>` : esc(a); };
const head = o => `<div class="eb">${esc(o.eb)}</div><h2>${h2(o.title)}</h2>${o.subtitle ? `<p>${esc(o.subtitle)}</p>` : ''}`;

/* ---------- hero ---------- */
const I = S.identity;
$('#pName').textContent = S.person.name;
$('#pRole').textContent = S.person.role;
$('#pSub').textContent = I.subtitle;
$('#pLead').textContent = I.lead;

/* ---------- 1. identity: story + DNA ---------- */
$('#idEb').textContent = I.eb;
$('#storyCards').innerHTML = I.story.map(st => `<article class="stry rv"><div class="y gt">${esc(st.year)}</div><div><h3>${esc(st.title)}</h3><p>${esc(st.text)}</p></div></article>`).join('');
$('#ring').insertAdjacentHTML('beforeend', I.anchors.map(a => `<div class="anc">${icon(a.icon)}${esc(a.name)}</div>`).join(''));
$('#dnaList').innerHTML = I.anchors.map(a => `<li><span class="dl-ic">${icon(a.icon)}</span><span><b>${esc(a.name)}</b>${esc(a.text)}</span></li>`).join('');
$('#idQuote').innerHTML = `"${esc(I.quote)}"<cite>אילנית גלזר</cite>`;

/* ---------- 2. flagship projects ---------- */
const F = S.flagship;
$('#flHead').innerHTML = head(F);
const step = (ic, t, x, cls = '') => `<div class="fs ${cls}"><h4>${icon(ic)}${t}</h4><p>${esc(x)}</p></div>`;
const arrow = `<div class="fa" aria-hidden="true">${icon('down')}</div>`;
$('#flCards').innerHTML = F.projects.map(p => `
  <article class="fc rv" id="p-${p.id}">
    <header><span class="fc-ic">${icon(p.icon)}</span><div><span class="fk">${esc(p.kicker)}</span><h3>${esc(p.name)}</h3></div></header>
    ${p.award ? `<div class="badge">${icon('award')}${esc(p.award)}</div>` : ''}
    ${step('spark', 'האתגר', p.challenge)}${arrow}${step('bridge', 'העשייה', p.action)}${arrow}${step('check', 'התוצאה', p.result, 'res')}
  </article>`).join('');
$('#flQuote').innerHTML = `${icon('quote', 'ic qi')}<p>"${esc(F.quote.q)}"</p><cite><b>${esc(F.quote.who)}</b>${esc(F.quote.role)}</cite>`;

/* ---------- 3. today & tomorrow ---------- */
const D = S.today;
$('#tdHead').innerHTML = head(D);
$('#nowLabel').textContent = D.nowLabel;
$('#nowCards').innerHTML = D.now.map(c => `<article class="stc rv">${c.n ? `<div class="n gt">${esc(c.n)}</div>` : `<span class="sic">${icon(c.icon)}</span>`}<h3>${esc(c.title)}</h3><p>${esc(c.text)}</p></article>`).join('');
$('#nextLabel').innerHTML = `${esc(D.nextLabel)}<span class="ntag">${esc(D.nextTag)}</span>`;
$('#nextCards').innerHTML = D.next.map(c => `<article class="nc rv"><span class="sic">${icon(c.icon)}</span><div><h3>${esc(c.title)}</h3><p>${esc(c.text)}</p></div></article>`).join('');

/* ---------- 4. values ---------- */
const V = S.values;
const lbList = V.items.filter(v => v.image).map(v => ({ src: v.image, cap: v.title }));
$('#vaHead').innerHTML = head(V);
$('#vaItems').innerHTML = V.items.map(v => `<article class="vi rv"><span class="sic">${icon(v.icon)}</span>${v.n ? `<div class="n gt">${esc(v.n)}</div>` : `<h3>${esc(v.title)}</h3>`}<p>${esc(v.text)}</p>${v.image ? `<button class="vimg" data-lb="${lbList.findIndex(l => l.src === v.image)}" aria-label="הגדלת התעודה"><img src="${esc(v.image)}" alt="" loading="lazy"></button>` : ''}</article>`).join('');
$('#vqLabel').innerHTML = `${esc(V.quotesLabel)}<span class="ntag">${esc(V.quotesNote)}</span>`;
$('#vaQuotes').innerHTML = V.quotes.map(q => `<figure class="rv"><span class="qtag">${esc(q.tag)}</span><p>"${esc(q.q)}"</p></figure>`).join('');

/* ---------- closing ---------- */
$('#clLine').innerHTML = `${esc(S.closing.line1)}<b class="gt">${esc(S.closing.line2)}</b>`;
$('#clVision').textContent = S.closing.vision;

/* ---------- lightbox ---------- */
const lb = $('#lb'); let li = 0, lastFocus = null;
const showLb = i => { li = (i + lbList.length) % lbList.length; $('#lbImg').src = lbList[li].src; $('#lbImg').alt = lbList[li].cap; $('#lbCap').textContent = lbList[li].cap; };
const openLb = i => { lastFocus = document.activeElement; showLb(i); lb.classList.add('on'); $('#lbX').focus(); };
const closeLb = () => { lb.classList.remove('on'); lastFocus?.focus(); };
document.addEventListener('click', e => { const b = e.target.closest('[data-lb]'); if (b) openLb(+b.dataset.lb); });
$('#lbX').onclick = closeLb; $('#lbP').onclick = () => showLb(li - 1); $('#lbN').onclick = () => showLb(li + 1);
lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });
document.addEventListener('keydown', e => {
  if (!lb.classList.contains('on')) return;
  if (e.key === 'Escape') closeLb();
  if (e.key === 'ArrowLeft') showLb(li + 1);
  if (e.key === 'ArrowRight') showLb(li - 1);
});

/* ---------- navigation ---------- */
const prog = $('#prog');
const onScroll = () => { const h = document.documentElement.scrollHeight - innerHeight; prog.style.width = (h > 0 ? scrollY / h * 100 : 0) + '%'; };
addEventListener('scroll', onScroll, { passive: true }); onScroll();
const menuBtn = $('#menuBtn'), links = $('#links');
menuBtn.onclick = () => { const o = links.classList.toggle('open'); menuBtn.setAttribute('aria-expanded', o); };
$$('#links a').forEach(a => a.addEventListener('click', () => { links.classList.remove('open'); menuBtn.setAttribute('aria-expanded', false); }));
const secIO = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { const id = e.target.id; $$('#links a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + id)); }
}), { rootMargin: '-45% 0px -50% 0px' });
['story', 'flagship', 'today', 'values', 'vision'].forEach(id => secIO.observe(document.getElementById(id)));

const bigBtn = $('#bigBtn');
const setBig = on => { document.documentElement.classList.toggle('big', on); bigBtn.setAttribute('aria-pressed', on); store.set('big2', on ? '1' : ''); };
bigBtn.onclick = () => setBig(!document.documentElement.classList.contains('big'));
setBig(store.get('big2') === '1');
$('#fsBtn').onclick = async () => {
  try { document.fullscreenElement ? await document.exitFullscreen() : await document.documentElement.requestFullscreen(); }
  catch (e) { $('#fsBtn').textContent = 'מסך מלא אינו זמין כאן (F11)'; }
};

/* launch-style reveal: only for blocks below the first screen */
if (!reduce && 'IntersectionObserver' in window) {
  const rvIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.remove('pre'); rvIO.unobserve(e.target); } }), { threshold: .15 });
  $$('.rv').forEach(el => { if (el.getBoundingClientRect().top > innerHeight) { el.classList.add('pre'); rvIO.observe(el); } });
}
}

/* ---------- fit each chapter to the screen (desktop only, same layout) ---------- */
(() => {
  const secs = () => [...document.querySelectorAll('section.sec, section.hl, section.vision')];
  const fit = () => {
    const desk = innerWidth >= 1000 && innerHeight >= 500;
    const avail = innerHeight - 52 - 8;
    secs().forEach(s => {
      /* headings stay at one uniform size: only the content under the heading is scaled */
      const wraps = [...s.querySelectorAll(':scope > .wrap')];
      const parts = (wraps.length ? wraps : [s]).flatMap(w => [...w.children]).filter(c => !c.classList.contains('head') && !c.classList.contains('phs') && c.tagName !== 'H2');
      s.style.zoom = '';
      parts.forEach(c => c.style.zoom = '');
      if (!desk) return;
      let z = 1;
      for (let k = 0; k < 5; k++) {
        const h = s.getBoundingClientRect().height;
        if (h <= avail + 1) break;
        const fixed = h - parts.reduce((a, c) => a + c.getBoundingClientRect().height, 0);
        const flex = h - fixed;
        if (flex <= 0) break;
        z = Math.max(.45, z * Math.max(0, avail - fixed) / flex);
        parts.forEach(c => c.style.zoom = z.toFixed(3));
      }
    });
  };
  let t; const later = () => { clearTimeout(t); t = setTimeout(fit, 120); };
  addEventListener('resize', later);
  addEventListener('load', fit);
  document.querySelectorAll('img').forEach(i => i.complete || i.addEventListener('load', later, { once: true }));
  if (document.fonts) document.fonts.ready.then(fit);
  fit();
})();

/* ---------- back button: after any in-page jump, return to where you came from ---------- */
(() => {
  const btn = document.createElement('button');
  btn.className = 'backhl'; btn.type = 'button';
  document.body.appendChild(btn);
  let backY = null, ready = false;
  const hide = () => { btn.classList.remove('on'); backY = null; ready = false; };
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || a.getAttribute('href').length < 2) return;
    const fromHero = a.closest('.hero'), fromHl = a.closest('#highlights');
    if (fromHero || a.getAttribute('href') === '#top') { if (!fromHero) { hide(); return; } }
    backY = fromHl ? document.getElementById('highlights').getBoundingClientRect().top + scrollY - 52 : fromHero ? 0 : scrollY;
    btn.innerHTML = '<span aria-hidden="true">→</span> ' + (fromHl ? 'חזרה לרגעים המרכזיים' : fromHero ? 'חזרה למסך הראשי' : 'חזרה');
    ready = false;
    setTimeout(() => { if (backY !== null) { btn.classList.add('on'); ready = true; } }, 700);
  });
  btn.addEventListener('click', () => { const y = backY; hide(); scrollTo({ top: y, behavior: 'smooth' }); });
  addEventListener('scroll', () => { if (ready && backY !== null && Math.abs(scrollY - backY) < 80) hide(); }, { passive: true });
})();
