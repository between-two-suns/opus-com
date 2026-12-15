// Automated checks on the lifecycle email previews (review/emails/*.html), EN + AR, at narrow phone widths.
// Usage (from tools/, after node email/build.mjs): node email/qa.mjs   → prints a table and writes review/emails/qa.json
// Checks: no sideways scroll at 320/390px · no button text on two lines · no text under 11px · text contrast ≥ 4.5:1
// (≥ 3:1 for 18px+ or 14px+ bold) · every image has alt · every link is https://betweentwosuns.co…, #checkout, #cart or # (RV
// stars, Judge.me fills them) · site paths resolve on the local preview (http://localhost:4321, start it first).
// Also saves images-off shots of W1 EN/AR to review/emails/shots/*.imagesoff.png.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const OUT = path.join(ROOT, 'review/emails');
const { chromium } = createRequire(import.meta.url)('playwright');
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const files = fs.readdirSync(OUT).filter((f) => /\.(en|ar)\.html$/.test(f)).sort();
const results = [];
const links = new Set();
for (const f of files) {
  for (const width of [320, 390]) {
    const page = await browser.newPage({ viewport: { width, height: 800 } });
    await page.goto('file://' + path.join(OUT, f));
    const r = await page.evaluate(() => {
      const lum = (c) => { const m = c.match(/[\d.]+/g).map(Number); const [R, G, B] = m.slice(0, 3).map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * R + 0.7152 * G + 0.0722 * B; };
      const alpha = (c) => { const m = c.match(/[\d.]+/g); return m.length > 3 ? Number(m[3]) : 1; };
      const bgOf = (el) => { for (let e = el; e; e = e.parentElement) { const b = getComputedStyle(e).backgroundColor; if (alpha(b) > 0.5) return b; } return 'rgb(255,255,255)'; };
      const issues = [];
      if (document.documentElement.scrollWidth > window.innerWidth + 1) issues.push(`sideways scroll ${document.documentElement.scrollWidth}px`);
      for (const a of document.querySelectorAll('a')) {
        const cs = getComputedStyle(a);
        if (parseFloat(cs.paddingTop) >= 10 && a.textContent.trim()) { // a button
          const lh = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.2;
          const textH = a.getBoundingClientRect().height - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
          if (textH > lh * 1.5) issues.push(`button on two lines: "${a.textContent.trim()}"`);
          if (a.getBoundingClientRect().height < 44) issues.push(`button under 44px tall: "${a.textContent.trim()}"`);
          if (a.getBoundingClientRect().right > window.innerWidth + 1 || a.getBoundingClientRect().left < -1) issues.push(`button cut off: "${a.textContent.trim()}"`);
        }
      }
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      const seen = new Set();
      while (walker.nextNode()) {
        const el = walker.currentNode.parentElement; const t = walker.currentNode.textContent.trim();
        if (!t || seen.has(el)) continue; seen.add(el);
        const cs = getComputedStyle(el); if (cs.display === 'none' || el.closest('[style*="display:none"]') || el.closest('title') || el.closest('style')) continue;
        if (el.closest('a[title]')) continue; // RV stars (decorative glyph colour)
        const fs = parseFloat(cs.fontSize); const bold = parseInt(cs.fontWeight) >= 700;
        if (fs < 11) issues.push(`text ${fs}px: "${t.slice(0, 30)}"`);
        const L1 = lum(cs.color), L2 = lum(bgOf(el)); const ratio = (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05);
        const need = fs >= 18 || (fs >= 14 && bold) ? 3 : 4.5;
        if (ratio < need) issues.push(`contrast ${ratio.toFixed(2)} < ${need}: "${t.slice(0, 30)}"`);
      }
      for (const img of document.querySelectorAll('img')) if (!img.hasAttribute('alt')) issues.push(`image without alt: ${img.src.slice(-40)}`);
      const hrefs = [...document.querySelectorAll('a')].map((a) => a.getAttribute('href'));
      return { issues: [...new Set(issues)], hrefs };
    });
    for (const h of r.hrefs) links.add(h);
    for (const h of r.hrefs) if (!(h === '#' || h === '#checkout' || h === '#cart' || h.startsWith('https://betweentwosuns.co'))) r.issues.push(`unexpected link ${h}`);
    results.push({ file: f, width, issues: r.issues });
    await page.close();
  }
}
// links: every site path must exist (local preview stands in for the store)
const linkResults = [];
for (const h of [...links].filter((h) => h.startsWith('https://'))) {
  const u = new URL(h); let status = 'skipped';
  if (u.pathname.includes('/discount/')) status = 'store-only (discount link, applies code then redirects)';
  else { try { const res = await fetch('http://localhost:4321' + u.pathname, { redirect: 'manual' }); status = String(res.status); } catch { status = 'preview server not running'; } }
  linkResults.push({ href: h.replace('https://betweentwosuns.co', ''), status });
}
// images off: what she sees before images load or when they're blocked
for (const lang of ['en', 'ar']) {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
  await page.route('**/*', (route) => (route.request().resourceType() === 'image' ? route.abort() : route.continue()));
  await page.goto('file://' + path.join(OUT, `W1.${lang}.html`));
  await page.screenshot({ path: path.join(OUT, 'shots', `W1.${lang}.imagesoff.png`), fullPage: true });
  await page.close();
}
await browser.close();
const bad = results.filter((r) => r.issues.length);
for (const r of bad) console.log(`${r.file} @${r.width}: ${r.issues.join(' | ')}`);
for (const l of linkResults) if (!/^(200|store-only)/.test(l.status)) console.log(`link ${l.href}: ${l.status}`);
console.log(`checked ${files.length} previews × 2 widths: ${bad.length} with issues; ${linkResults.length} distinct site links, ${linkResults.filter((l) => /^(200|store-only)/.test(l.status)).length} OK`);
fs.writeFileSync(path.join(OUT, 'qa.json'), JSON.stringify({ date: new Date().toISOString().slice(0, 10), results, links: linkResults }, null, 1));
