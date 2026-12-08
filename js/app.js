/* רכיבי האתר: קוראים את התוכן מ-window.SITE ובונים את הממשק */
{
const S = window.SITE;
const $ = (q, r = document) => r.querySelector(q);
const $$ = (q, r = document) => [...r.querySelectorAll(q)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icon = (n, cls = 'ic') => `<svg class="${cls}" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const ph = (t, sub = 'להשלמה') => `<div class="ph">${icon('image')}<span><b>${esc(t)}</b>${esc(sub)}</span></div>`;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const store = { get(k){ try{ return localStorage.getItem(k) }catch(e){ return null } }, set(k,v){ try{ localStorage.setItem(k,v) }catch(e){} } };
const T = (x, y, t, o = '') => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Heebo" ${o}>${t}</text>`;

$('#pName').textContent = S.person.name;

/* ---------- lightbox list (awards order) ---------- */
const lbList = S.awards.map(a => ({ src: a.img, cap: `${a.title}. ${a.sub}` }));

/* ---------- big feature graphics (viewBox 900x394) ---------- */
const art = (kind, mode = 'both') => {
  if (kind === 'flow') {
    const steps = [['כניסת החוק', 'לתוקף'], ['היערכות', 'ותכנון'], ['יישום במערכות', 'המידע'], ['אוטומציה לחלק', 'מההטבות'], ['העברת התשלומים', 'במועד']];
    const aria = 'המחשה: מסלול יישום תיקון 47 במערכות הדיגיטל';
    const defs = `<defs><linearGradient id="fg" x1="1" x2="0"><stop offset="0" stop-color="#7cc8ef"/><stop offset="1" stop-color="#2bb5ad"/></linearGradient></defs>`;
    const txt = (x, y, lines, color) => lines.map((l, k) => T(x, y + 6 + (k - (lines.length - 1) / 2) * 22, l, `font-size="17.5" font-weight="700" fill="${color}"`)).join('');
    const badge = (x, y, i, last) => last
      ? `<circle cx="${x}" cy="${y}" r="16" fill="#fff" stroke="#2bb5ad" stroke-width="2.5"/><path d="M${x - 7},${y} l5,5 l9,-10" fill="none" stroke="#2bb5ad" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`
      : `<circle cx="${x}" cy="${y}" r="15" fill="url(#fg)"/>` + T(x, y + 6, String(i + 1), 'font-size="15" font-weight="800" fill="#fff"');
    if (true) {
      const W = 300, H = 66, x = 210, ys = steps.map((_, i) => 70 + i * 96);
      const body = steps.map((st, i) => {
        const last = i === steps.length - 1, y = ys[i];
        const arrow = last ? '' : `<line x1="${x}" y1="${y + H / 2 + 2}" x2="${x}" y2="${ys[i + 1] - H / 2 - 10}" stroke="#2bb5ad" stroke-width="3"/><path d="M${x - 7},${ys[i + 1] - H / 2 - 12} L${x},${ys[i + 1] - H / 2 - 2} L${x + 7},${ys[i + 1] - H / 2 - 12}" fill="none" stroke="#2bb5ad" stroke-width="3" stroke-linecap="round"/>`;
        return arrow + `<rect x="${x - W / 2}" y="${y - H / 2}" width="${W}" height="${H}" rx="16" fill="${last ? '#2bb5ad' : '#fff'}" stroke="#2bb5ad" stroke-width="2"/>` + (i === 0 ? T(x, y - 1, st.join(' '), 'font-size="17.5" font-weight="700" fill="#1d5a66"') + T(x, y + 19, 'תיקון 47 לחוק משפחות חיילים שנספו במערכה', 'font-size="13" font-weight="600" fill="#4a7c86"') : txt(x, y, [st.join(' ')], last ? '#fff' : '#1d5a66')) + badge(x + W / 2 - 2, y - H / 2 + 2, i, last);
      }).join('');
      return `<svg viewBox="0 0 420 500" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${aria}">${defs}${T(210, 26, 'מסלול היישום הדיגיטלי', 'font-size="20" font-weight="800" fill="#1a7f8e"')}${body}</svg>`;
    }
    const xs = [800, 627, 454, 281, 108], W = 152, H = 84, y = 170;
    const body = steps.map((st, i) => {
      const last = i === steps.length - 1, x = xs[i];
      const arrow = last ? '' : `<line x1="${x - W / 2 - 4}" y1="${y}" x2="${xs[i + 1] + W / 2 + 13}" y2="${y}" stroke="#2bb5ad" stroke-width="3"/><path d="M${xs[i + 1] + W / 2 + 15},${y - 7} L${xs[i + 1] + W / 2 + 4},${y} L${xs[i + 1] + W / 2 + 15},${y + 7}" fill="none" stroke="#2bb5ad" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
      return arrow + `<rect x="${x - W / 2}" y="${y - H / 2}" width="${W}" height="${H}" rx="18" fill="${last ? '#2bb5ad' : '#fff'}" stroke="#2bb5ad" stroke-width="2"/>` + txt(x, y, st, last ? '#fff' : '#1d5a66') + badge(x + W / 2 - 4, y - H / 2 + 2, i, last);
    }).join('');
    const rail = `<line x1="40" y1="270" x2="860" y2="270" stroke="url(#fg)" stroke-width="6" stroke-linecap="round" opacity=".25"/>`;
    return `<svg viewBox="0 0 900 320" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${aria}">${defs}<text x="880" y="62" text-anchor="end" font-family="Heebo" font-size="23" font-weight="800" fill="#1a7f8e">מסלול היישום הדיגיטלי של התיקון</text>${body}${rail}${T(450, 300, 'מרגע שנחקק התיקון: היערכות ויישום מיטביים במערכות האגף', 'font-size="16" font-weight="600" fill="#6e6e73"')}</svg>`;
  }
  if (kind === 'future') {
    const R = 'style="direction:rtl"';
    const chip = (x, t) => `<rect x="${x - 52}" y="424" width="104" height="38" rx="19" fill="#fff" stroke="#2bb5ad" stroke-width="2"/>` + T(x, 449, t, `font-size="16" font-weight="700" fill="#1a6f80" ${R}`);
    return `<svg viewBox="0 0 420 500" preserveAspectRatio="xMidYMid meet" role="img" aria-label="מערכת גש&quot;ר: קידום תהליכים לפיתוח מערכת חלופית לשמ&quot;ש">
      <defs><linearGradient id="fug" x1="1" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#2bb5ad"/><stop offset="1" stop-color="#7cc8ef"/></linearGradient></defs>
      <rect x="80" y="40" width="260" height="92" rx="20" fill="#fff" stroke="#9fd3e6" stroke-width="2"/>
      ${T(210, 74, 'היום', `font-size="14" font-weight="600" fill="#5b8a94" ${R}`)}
      ${T(210, 106, 'מערכת שמ"ש', `font-size="24" font-weight="800" fill="#1d4a55" ${R}`)}
      <line x1="210" y1="140" x2="210" y2="218" stroke="#2bb5ad" stroke-width="3" stroke-dasharray="6 6"/>
      <path d="M200,208 L210,222 L220,208" fill="none" stroke="#2bb5ad" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="226" y="164" width="150" height="30" rx="15" fill="#e8f6fb"/>${T(301, 184, 'קידום תהליכים', `font-size="14" font-weight="700" fill="#1a6f80" ${R}`)}
      <rect x="50" y="232" width="320" height="156" rx="26" fill="url(#fug)"/>
      <rect x="148" y="250" width="124" height="28" rx="14" fill="rgba(255,255,255,.25)"/>${T(210, 270, 'בתכנון עתידי', `font-size="14" font-weight="700" fill="#fff" ${R}`)}
      ${T(210, 330, 'גש"ר', `font-size="46" font-weight="900" fill="#fff" ${R}`)}
      ${T(210, 368, 'מערכת חלופית לשמ"ש', `font-size="18" font-weight="700" fill="#fff" ${R}`)}
      ${chip(334, 'גישה')}${chip(210, 'שקיפות')}${chip(86, 'רציפות')}
    </svg>`;
  }
  if (kind === 'hub') {
    const R = 'style="direction:rtl"';
    const icDig = `<rect x="-15" y="-11" width="30" height="20" rx="3" fill="none" stroke="#7cc8ef" stroke-width="2.6"/><line x1="-7" y1="14" x2="7" y2="14" stroke="#7cc8ef" stroke-width="2.6" stroke-linecap="round"/><path d="M-6,-1 l4,4 l8,-8" fill="none" stroke="#2bb5ad" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`;
    const icPpl = `<circle cx="-7" cy="-6" r="5" fill="#2bb5ad"/><circle cx="8" cy="-6" r="5" fill="#7cc8ef"/><path d="M-16,12 a9,9 0 0 1 18,0z" fill="#2bb5ad"/><path d="M-1,12 a9,9 0 0 1 18,0z" fill="#7cc8ef"/>`;
    const card = (x, y, title, sub, ic, dash) => `<rect x="${x - 88}" y="${y - 48}" width="176" height="96" rx="20" fill="#fff" stroke="#2bb5ad" stroke-width="2" ${dash ? 'stroke-dasharray="7 5"' : ''}/>` +
      `<g transform="translate(${x},${y - 20})">${ic}</g>` + T(x, y + 14, title, `font-size="18" font-weight="800" fill="#1d5a66" ${R}`) + T(x, y + 34, sub, `font-size="12.5" font-weight="600" fill="#6e6e73" ${R}`);
    const arr = (x1, y1, x2, y2, dash) => { const ang = Math.atan2(y2 - y1, x2 - x1), h = o => (x2 - 9 * Math.cos(ang + o)).toFixed(1) + ',' + (y2 - 9 * Math.sin(ang + o)).toFixed(1);
      return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#2bb5ad" stroke-width="3" stroke-linecap="round" ${dash ? 'stroke-dasharray="6 6"' : ''}/><path d="M${h(.5)} L${x2},${y2} L${h(-.5)}" fill="none" stroke="#2bb5ad" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`; };
    const outs = [['א', 'איסוף דאטה והיכרות', 'עם המידע על המשפחה'], ['ב', 'צמצום עומסים', 'לעובדים'], ['ג', 'שיפור השירות', 'למשפחות'], ['ד', 'חיסכון', 'בניירת']];
    const ob = outs.map(([l, t1, t2], i) => { const x = i % 2 ? 112 : 308, y = i < 2 ? 386 : 449;
      return `<rect x="${x - 94}" y="${y - 28}" width="188" height="56" rx="14" fill="#fff" stroke="#cde8f2" stroke-width="1"/><circle cx="${x + 70}" cy="${y}" r="12" fill="url(#hg)"/>${T(x + 70, y + 5, l, 'font-size="13" font-weight="800" fill="#fff"')}` +
        T(x - 16, y - 3, t1, `font-size="13.5" font-weight="700" fill="#1d5a66" ${R}`) + T(x - 16, y + 16, t2, `font-size="13.5" font-weight="700" fill="#1d5a66" ${R}`); }).join('');
    return `<svg viewBox="0 0 420 500" preserveAspectRatio="xMidYMid meet" role="img" aria-label="המחשה: מערכת ELEOS, בשיתוף ובליווי הדיגיטל, מסייעת לעובדי השטח ומייעלת את הטיפול במשפחות השכולות">
      <defs><linearGradient id="hg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2bb5ad"/><stop offset="1" stop-color="#7cc8ef"/></linearGradient></defs>
      ${T(210, 26, 'מערכת אחת, שני עולמות.', `font-size="19" font-weight="800" fill="#1a7f8e" ${R}`)}
      ${card(316, 96, 'הדיגיטל', 'שותף ומלווה את התהליך', icDig, true)}
      ${card(104, 96, 'עובדי השטח', 'תיעוד הטיפול במשפחות', icPpl)}
      ${arr(290, 146, 240, 186, true)}${arr(130, 146, 180, 186)}
      <circle cx="210" cy="226" r="52" fill="none" stroke="#e0a82e" stroke-opacity=".5" stroke-dasharray="3 7" stroke-width="2"/>
      <polygon points="210,184 247,205 247,247 210,268 173,247 173,205" fill="url(#hg)"/>
      ${T(210, 229, 'ELEOS', 'font-size="22" font-weight="900" fill="#fff"')}
      ${T(210, 249, 'מבוססת AI', `font-size="12" font-weight="700" fill="#fff" ${R}`)}
      <g transform="translate(262,186)"><path d="M-8,5 L-13,27 L-7,23 L-3,30 L1,9z" fill="#2bb5ad"/><path d="M8,5 L13,27 L7,23 L3,30 L-1,9z" fill="#7cc8ef"/><circle r="14" fill="#e0a82e" stroke="#fff" stroke-width="2.5"/><circle r="9" fill="none" stroke="#fff" stroke-width="1.6" stroke-opacity=".85"/><path d="M0,-5 l1.5,3.1 3.4,.4 -2.5,2.3 .6,3.4 -3,-1.7 -3,1.7 .6,-3.4 -2.5,-2.3 3.4,-.4z" fill="#fff"/></g>
      ${arr(210, 280, 210, 314)}
      <rect x="10" y="320" width="400" height="172" rx="20" fill="#e6f5fa"/>
      ${T(210, 346, 'הייעול', `font-size="17" font-weight="800" fill="#1a7f8e" ${R}`)}
      ${ob}
      
    </svg>`;
  }
  const bars = [58, 92, 44, 120, 76, 104, 66];
  return `<svg viewBox="0 0 900 394" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
    <rect x="170" y="40" width="560" height="320" rx="22" fill="#fff" stroke="#1d1d1f" stroke-width="1.5"/>
    <line x1="170" y1="92" x2="730" y2="92" stroke="#e5e5ea"/>
    <circle cx="704" cy="66" r="7" fill="#2bb5ad"/><circle cx="682" cy="66" r="7" fill="#7cc8ef"/><circle cx="660" cy="66" r="7" fill="#e0a82e"/>
    
    ${bars.map((h, i) => `<rect x="${470 + i * 34}" y="${330 - h}" width="20" height="${h}" rx="4" fill="${i === 3 ? '#2bb5ad' : '#9ccfef'}"/>`).join('')}
    <circle cx="310" cy="226" r="74" fill="none" stroke="#ececf0" stroke-width="22"/>
    <circle cx="310" cy="226" r="74" fill="none" stroke="#2bb5ad" stroke-width="22" stroke-linecap="round" stroke-dasharray="300 500" transform="rotate(-90 310 226)"/>
    <rect x="470" y="120" width="230" height="12" rx="6" fill="#ececf0"/><rect x="560" y="146" width="140" height="12" rx="6" fill="#ececf0"/>
  </svg>`;
};

/* ---------- product chapters ---------- */
const headHtml = h => { let i = h.indexOf('. '); if (i < 0) i = h.indexOf(', '); return i < 0 ? esc(h) : `${esc(h.slice(0, i + 1))}<br><span class="gt">${esc(h.slice(i + 2))}</span>`; };
$('#projects').innerHTML = S.projects.map((p, i) => `
  <section class="sec chap ${i % 2 ? '' : 'g'}" id="p-${p.id}">
    <div class="wrap">
      <div class="head"><div class="eb">${esc(p.name)}</div><h2>${headHtml(p.head)}</h2>${p.msg ? `<p>${esc(p.msg)}</p>` : ''}
        ${p.award ? `<div class="badge">${icon('award')}זכתה בפרס החדשנות</div>` : ''}</div>
      <div class="pbody${p.trio === false ? ' solo' : ''}">
        <div class="pvis">
        ${p.kind === 'roadmap' ? `
          <div class="rmap v">${p.plans.map((pl, pi) => `${pi ? '<div class="rm-link" aria-hidden="true"><span></span></div>' : ''}
            <article class="rm-card">
              <header><span class="rt-hic">${icon(pl.ic)}</span><div><h4>${esc(pl.t)}</h4>${pl.sub ? `<small>${esc(pl.sub)}</small>` : ''}</div></header>
              <p class="rm-lead">${esc(pl.lead)}</p>
              ${pl.intro ? `<p class="rm-intro">${esc(pl.intro)}</p>` : ''}
              <ol>${pl.steps.map((st, k) => `<li><span class="rm-n">${k + 1}</span><span><b>${esc(st[0])}</b>${st[1] ? `<em>${esc(st[1])}</em>` : ''}</span></li>`).join('<i class="rm-arr" aria-hidden="true"></i>')}</ol>
              ${pl.close ? `<p class="rm-close">${esc(pl.close)}</p>` : ''}
            </article>`).join('')}
          </div>` : p.kind === 'dash' ? `
          <div class="dash dash3">
            <div id="dhub"></div>
          </div>` : `
          <div class="panel">
            
            <div class="fig">${art(p.kind)}</div>
          </div>`}
        </div>
        <div class="trio">
          ${p.future && p.kind !== 'roadmap' ? `<div class="future"><span class="fl">בתכנון עתידי</span><h3>קידום תהליכים לפיתוח מערכת חלופית לשמ"ש</h3></div>` : ''}
          ${p.challenge ? `<div><h3>${icon('spark')}האתגר</h3><p>${esc(p.challenge)}</p></div>` : ''}
          <div><h3>${icon('bridge')}העשייה</h3>${p.actG ? `<div class="actg">${p.actG.map(g => `<div class="ag3"><h5>${icon(g.ic)}${esc(g.t)}</h5><ul>${g.i.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>`).join('')}</div>` : `<ul>${p.action.map(a => `<li>${esc(a)}</li>`).join('')}</ul>`}</div>
          ${p.impact || p.iq || p.award ? `<div class="imp"><h3>${icon('check')}ההשפעה</h3>${p.impact ? `<p>${esc(p.impact)}</p>` : ''}${p.iq ? `<blockquote class="iq"><p>"${esc(p.iq.q)}"</p><cite><b>${esc(p.iq.who)}</b>${esc(p.iq.role)}</cite></blockquote>` : ''}${p.award ? ph('פרטי פרס החדשנות', 'להשלמה: שם הפרס, השנה והגורם המעניק') : ''}</div>` : ''}
        </div>
      </div>
      <div class="phs">${p.slots.map(s => ph(s)).join('')}</div>
    </div>
  </section>`).join('');
$$('.seg button').forEach(b => b.addEventListener('click', () => {
  const seg = b.closest('.seg');
  $$('button', seg).forEach(x => x.setAttribute('aria-pressed', x === b));
  seg.parentElement.querySelector('.fig').innerHTML = art('flow', b.dataset.m);
}));

/* ---------- highlights carousel ---------- */
const track = $('#track');
track.innerHTML = S.highlights.map(h => `<article class="card ${h.cls || ''}"><div class="ct"><span class="y">${esc(h.y)}</span><span class="k">${esc(h.k)}</span></div>${h.n ? `<div class="n ${/tealc|gold/.test(h.cls || '') ? '' : 'gt'}${/[\u0590-\u05FF]/.test(h.n) ? ' he' : ''}${h.n.includes('|') ? ' ml' : ''}">${h.n.split('|').map(esc).join('<br>')}</div>` : ''}${h.t ? `<h3>${h.t.split('|').map(esc).join('<br>')}</h3>` : ''}<p>${esc(h.p)}</p>${h.go ? `<a class="cover" href="${esc(h.go)}" aria-label="${esc(h.t)}"></a>` : ''}</article>`).join('');

/* ---------- dashboard simulation ---------- */
const D = S.dash;
const dIcons = ['check', 'link', 'bridge', 'spark', 'screen', 'arrow', 'hands'];
const stc = t => t === 'בקידום' ? 'p' : t === 'שוטף' ? 'o' : 'b';
const sOrd = t => ({'שוטף': 0, 'בקידום': 1}[t] ?? 2);
const ops = D.items.filter(it => !it.g && !it.hide).map((it, i) => ({ ...it, ic: it.ic || dIcons[i] })).sort((a, b) => sOrd(a.s) - sOrd(b.s)), dev = D.items.filter(it => it.g === 'dev');
const opIc = { 'שמירה על הרציפות התפקודית': 'link', 'ממשק וסנכרון מידע מול צה"ל (מערכת נפגעים), מובמנט, Ask Once ועוד': 'bridge', 'דשבורדים ניהוליים': 'screen', 'ציוד קצה לעובדי השטח': 'hands' };
$('#dhub').innerHTML = `
  <div class="rt">
    <div class="rt-core">שגרה<small>ושוטף</small></div>
    <div class="rt-stem"></div><div class="rt-branch"></div>
    <div class="rt-cols">
      <section class="rt-col">
        <header><span class="rt-hic">${icon('people')}</span><h4>ממשקים, תפעול ומענה לשטח</h4></header>
        <ul>${ops.map(it => `<li><span class="rt-ic">${icon(opIc[it.l] || 'check')}</span><span class="rt-t">${esc(it.l)}</span><span class="sl ${stc(it.s)}">${esc(it.s)}</span></li>`).join('')}</ul>
      </section>
      <section class="rt-col dev">
        <header><span class="rt-hic">${icon('spark')}</span><h4>פיתוח מערכות לאגף</h4><span class="sl b">בפיתוח</span></header>
        <ul>${dev.map(it => `<li><span class="rt-ic">${icon(it.ic || 'screen')}</span><span class="rt-t">${esc(it.l)}</span></li>`).join('')}</ul>
      </section>
    </div>
    <div class="rt-parties"><span class="rt-pl">בעבודה מול</span>${D.nodes.map(n => `<span>${esc(n.l)}</span>`).join('')}</div>
  </div>`;

/* ---------- journey ---------- */
let tli = 2;
$('#tl').innerHTML = S.timeline.map((t, i) => `<button role="tab" id="tl${i}" aria-controls="tlp" aria-selected="false"><span class="y">${esc(t.year)}</span><span class="nm">${esc(t.name)}</span></button>`).join('');
const showTl = i => {
  tli = (i + S.timeline.length) % S.timeline.length;
  const t = S.timeline[tli];
  $$('#tl button').forEach((b, k) => { b.setAttribute('aria-selected', k === tli); b.tabIndex = k === tli ? 0 : -1; });
  $('#tlp').setAttribute('aria-labelledby', 'tl' + tli);
  $('#tlp').innerHTML = `<h3>${esc(t.title)}</h3><p>${esc(t.text)}</p><ul>${t.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul>`;
};
$$('#tl button').forEach((b, k) => b.addEventListener('click', () => showTl(k)));
$('#tl').addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft') { showTl(tli + 1); $('#tl' + tli).focus(); }
  if (e.key === 'ArrowRight') { showTl(tli - 1); $('#tl' + tli).focus(); }
});
showTl(0);

/* ---------- awards ---------- */
const A = S.awards;
$('#ag').innerHTML = A.map((a, i) => `<figure class="aw ${a.feature ? 'main' : ''} ${a.wide ? 'wide' : ''} rv"><button data-lb="${i}" aria-label="הגדלה: ${esc(a.title)}"><img src="${esc(a.img)}" alt="${esc(a.title)}" loading="lazy"></button><figcaption>${a.feature ? `<span class="gk">${icon('award')}פרס המנכ"ל לחדשנות</span>` : ''}<b>${esc(a.title)}</b><span>${esc(a.sub)}</span></figcaption></figure>`).join('');
$('#gslots').innerHTML = S.gallerySlots.map(s => ph(s)).join('');

/* ---------- 360 anchors ---------- */
$('#ring').insertAdjacentHTML('beforeend', S.anchors.map((a, i) => `<button class="anc" aria-pressed="false" data-a="${i}">${icon(a.icon)}${esc(a.name)}</button>`).join(''));
const showAnc = i => {
  const a = S.anchors[i];
  $$('.anc').forEach((b, k) => b.setAttribute('aria-pressed', k === i));
  $('#dnap').innerHTML = `<div class="big">${esc(a.name)}</div><p class="lead2">${esc(a.text)}</p><ul>${a.ex.map(x => `<li>${icon('check')}<span>${esc(x)}</span></li>`).join('')}</ul><p class="hint">עוגן ${i + 1} מתוך ${S.anchors.length}. בחרו עוגן אחר במעגל.</p>`;
};
$$('.anc').forEach(b => b.addEventListener('click', () => showAnc(+b.dataset.a)));
showAnc(0);

/* ---------- beyond ---------- */
$('#bento').innerHTML = S.beyond.map(t => {
  if (t.big) return `<article class="tile big rv"><div class="n gt" aria-hidden="true">8</div><span class="sub">${esc(t.sub)}</span><h3>${esc(t.title)}</h3><p>${esc(t.text)}</p></article>`;
  if (t.image) return `<article class="tile sport rv"><button data-lb="${lbList.findIndex(l => l.src === t.image)}" aria-label="הגדלת התעודה"><img src="${esc(t.image)}" alt="" loading="lazy"></button><div>${icon(t.icon)}<span class="sub">${esc(t.sub)}</span><h3>${esc(t.title)}</h3><p>${esc(t.text)}</p></div></article>`;
  return `<article class="tile ${t.wide ? 'w2' : ''} rv">${icon(t.icon)}<span class="sub">${esc(t.sub)}</span><h3>${esc(t.title)}</h3><p>${esc(t.text)}</p></article>`;
}).join('') + `<article class="tile w2 mot rv"><p>"הובלת שינוי <b>שמתחילה באכפתיות אמיתית.</b>"</p></article>`;

/* ---------- quotes ---------- */
const Q = S.quotes;
const cap = q => !(q.who || q.src || q.role) ? '' : `<figcaption><b>${esc(q.who || q.src || '')}</b>${q.role ? `<span>${esc(q.role)}</span>` : ''}</figcaption>`;
$('#qmain').innerHTML = `<blockquote class="qmain">"${esc(Q[0].q)}"</blockquote>${cap(Q[0])}`;
$('#qrow').innerHTML = Q.slice(1).map(q => `<figure>${q.tag ? `<span class="qtag">${esc(q.tag)}</span>` : ''}<p>"${esc(q.q)}"</p>${cap(q)}</figure>`).join('');
$('#qrow').insertAdjacentHTML('afterend', '<p class="qsrc">הציטוטים נלקחו מתוך שלל מכתבי התודה וההמלצה שקיבלה אילנית במהלך עבודתה במשרד.</p>');
$('#qslots').innerHTML = S.quoteSlots.map(s => ph(s, 'מקום להמלצה או עדות נוספת')).join('');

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
  if (e.isIntersecting) { const id = e.target.id.startsWith('p-') ? 'projects' : e.target.id; $$('#links a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + id)); }
}), { rootMargin: '-45% 0px -50% 0px' });
['highlights', 'story', 'dna', 'p-law47', 'p-eleos', 'p-routine', 'p-geshar', 'awards', 'beyond', 'voices', 'vision'].forEach(id => secIO.observe(document.getElementById(id)));

const bigBtn = $('#bigBtn');
const setBig = on => { document.documentElement.classList.toggle('big', on); bigBtn.setAttribute('aria-pressed', on); store.set('big2', on ? '1' : ''); };
bigBtn.onclick = () => setBig(!document.documentElement.classList.contains('big'));
setBig(store.get('big2') === '1');
$('#fsBtn').onclick = async () => {
  try { document.fullscreenElement ? await document.exitFullscreen() : await document.documentElement.requestFullscreen(); }
  catch (e) { $('#fsBtn').textContent = 'מסך מלא אינו זמין כאן (F11)'; }
};
const phBtn = $('#phBtn');
const setPh = show => { document.body.classList.toggle('showph', show); phBtn.setAttribute('aria-pressed', show); phBtn.textContent = show ? 'הסתרת מקומות להשלמת חומרים' : 'הצגת מקומות להשלמת חומרים'; store.set('showph', show ? '1' : ''); };
phBtn.onclick = () => setPh(!document.body.classList.contains('showph'));
setPh(store.get('showph') === '1');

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
