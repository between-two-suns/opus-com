// Arabic typography audit (DECISIONS 403): on phone, flags Arabic text whose line height is cramped (<1.3) or loose
// (>1.9) when it wraps, any letter-spacing on Arabic, and digits drawn by the Latin display face. Usage: node qa/ar-type-audit.mjs
import { chromium } from 'playwright';
const B = process.env.BASE || 'http://localhost:4321';
const PAGES = (process.env.PAGES || '/,/collections/all,/products/daily-reset-cleanser,/products/clarity-serum,/products/daily-barrier-moisturizing-cream,/products/daily-defense-sunscreen-spf-50,/pages/sets,/products/the-full-ritual,/pages/routines,/pages/climate,/pages/ingredients,/pages/about,/pages/faq,/pages/contact,/pages/shipping,/pages/returns,/pages/creators,/cart').split(',');
const W = Number(process.env.W || 390);
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const ctx = await b.newContext({ viewport: { width: W, height: 844 }, isMobile: W < 700, hasTouch: W < 700 });
await ctx.addInitScript(() => { try { localStorage.setItem('bts:welcome', 'seen'); } catch (e) {} });
const p = await ctx.newPage();
const agg = new Map();
for (const u of PAGES) {
  await p.goto(B + '/ar' + (u === '/' ? '' : u), { waitUntil: 'networkidle' });
  await p.addStyleTag({ content: '[data-reveal],.reveal{opacity:1!important;transform:none!important}' });
  const rows = await p.evaluate(() => {
    const AR = /[؀-ۿ]/, out = [];
    for (const el of document.querySelectorAll('body *')) {
      if (el.closest('script,style,svg,[hidden],.visually-hidden')) continue;
      const own = [...el.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent).join('').trim();
      if (!own || !AR.test(own)) continue;
      const r = el.getBoundingClientRect(); if (!r.width || !r.height) continue;
      const cs = getComputedStyle(el); if (cs.visibility === 'hidden' || cs.display === 'none') continue;
      const fs = parseFloat(cs.fontSize); const lh = cs.lineHeight === 'normal' ? fs * 1.2 : parseFloat(cs.lineHeight);
      const inner = r.height - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom) - parseFloat(cs.borderTopWidth) - parseFloat(cs.borderBottomWidth);
      const ratio = lh / fs, lines = Math.round(inner / lh);
      const ls = cs.letterSpacing === 'normal' ? 0 : parseFloat(cs.letterSpacing);
      const fam = cs.fontFamily.split(',')[0].replace(/["']/g, '').trim();
      const fam2 = (cs.fontFamily.split(',')[1] || '').replace(/["']/g, '').trim();
      const issues = [];
      if (lines >= 2 && ratio < 1.3) issues.push(`cramped ${ratio.toFixed(2)}`);
      if (lines >= 2 && ratio > 1.9) issues.push(`loose ${ratio.toFixed(2)}`);
      if (Math.abs(ls) > 0.2) issues.push(`tracking ${ls.toFixed(1)}px`);
      if (/[0-9]/.test(own) && fam === 'BTS Arabic' && fam2 === 'BTS Display') issues.push('digits in display face');
      if (!issues.length) continue;
      const sel = el.tagName.toLowerCase() + (el.classList[0] ? '.' + el.classList[0] : '') + (el.parentElement?.classList[0] ? ' < ' + el.parentElement.classList[0] : '');
      out.push({ sel, issues, fs: Math.round(fs), sample: own.slice(0, 40) });
    }
    return out;
  });
  for (const r of rows) for (const i of r.issues) {
    const k = r.sel + ' | ' + i.split(' ')[0] + (i.startsWith('digits') ? '' : '');
    const v = agg.get(k) || { n: 0, pages: new Set(), ex: i, fs: r.fs, sample: r.sample };
    v.n++; v.pages.add(u); agg.set(k, v);
  }
}
const list = [...agg.entries()].sort((a, b) => b[1].pages.size - a[1].pages.size || b[1].n - a[1].n);
for (const [k, v] of list) console.log(`${k} | ${v.ex} | ${v.fs}px | x${v.n} | ${[...v.pages].join(' ')} | ${v.sample}`);
console.log('TOTAL', list.length);
await b.close();
