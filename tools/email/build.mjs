// Between Two Suns · marketing email design system (DECISIONS 430).
// One source for the lifecycle emails: modules (below) + copy (emails.mjs) → HTML previews (EN + AR) and
// phone/desktop screenshots in review/emails/, plus content/retention/email-copy.md (every subject, preview and line).
// The modules map 1:1 to Shopify Messaging sections (header, image, text, button, product, discount, divider, columns,
// footer); see content/retention/lifecycle-plan.md §8. Approved site lines are read from the theme locales, so the
// emails can't drift from the website.
// Usage (from tools/): node email/build.mjs [--shots]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { EMAILS, COPY } from './emails.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '../..');
const OUT = path.join(ROOT, 'review/emails');
const CDN = 'https://cdn.shopify.com/s/files/1/0842/8122/9570/files/';
export const img = (f, w = 1200) => `${CDN}${f}${f.includes('?') ? '&' : '?'}width=${w}`;

export const C = { ink: '#20233A', muted: '#565A6D', line: '#E6E7EA', paper: '#F4F5F6', s1: '#7DB993', s2: '#89C3C8', s3: '#D7A6DA', s4: '#FFA37B', ok: '#146C43', warm: '#FFF1E8' };
const STEP = { 1: C.s1, 2: C.s2, 3: C.s3, 4: C.s4 };
const T = {
  en: { dir: 'ltr', align: 'left', end: 'right', font: "Figtree, 'Helvetica Neue', Helvetica, Arial, sans-serif", display: "Antonio, 'Arial Narrow', 'Helvetica Neue', Arial, sans-serif", caps: 'uppercase', track: '.14em' },
  ar: { dir: 'rtl', align: 'right', end: 'left', font: "Alexandria, Tahoma, 'Segoe UI', Arial, sans-serif", display: "Alexandria, Tahoma, 'Segoe UI', Arial, sans-serif", caps: 'none', track: '0' },
};

// ---------- modules (each returns <tr> rows for the 600px column) ----------
const bar = () => `<tr><td><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse"><tr>${[C.s1, C.s2, C.s3, C.s4].map((c) => `<td height="6" style="height:6px;line-height:6px;font-size:0;background:${c}">&nbsp;</td>`).join('')}</tr></table></td></tr>`;
const header = (t) => `<tr><td align="center" style="padding:28px 24px 4px"><img src="{{LOGO}}" width="132" alt="Between Two Suns" style="display:block;width:132px;height:auto;border:0"></td></tr>`;
const eyebrow = (t, s, color = C.muted) => `<p style="margin:0 0 12px;font-family:${t.font};font-size:12px;font-weight:700;letter-spacing:${t.track};text-transform:${t.caps};color:${color}">${s}</p>`;
const title = (t, s, size) => `<h1 class="bts-title" style="margin:0;font-family:${t.display};font-size:${t.dir === 'rtl' ? (size ? size * 0.74 : 36) : size || 50}px;line-height:${t.dir === 'rtl' ? 1.35 : 0.98};font-weight:${t.dir === 'rtl' ? 800 : 700};text-transform:${t.caps};color:${C.ink}">${s}</h1>`;
const h2 = (t, s) => `<h2 style="margin:0 0 10px;font-family:${t.display};font-size:${t.dir === 'rtl' ? 24 : 30}px;line-height:${t.dir === 'rtl' ? 1.4 : 1};font-weight:${t.dir === 'rtl' ? 800 : 700};text-transform:${t.caps};color:${C.ink}">${s}</h2>`;
const p = (t, s, o = {}) => `<p style="margin:${o.m || '14px 0 0'};font-family:${t.font};font-size:${o.size || 17}px;line-height:${t.dir === 'rtl' ? 1.8 : 1.6};color:${o.color || C.ink};${o.bold ? 'font-weight:700;' : ''}">${s}</p>`;
export const button = (t, label, href = '#', o = {}) => `<table role="presentation" cellpadding="0" cellspacing="0" style="border-collapse:collapse;margin:${o.m || '24px 0 0'}"><tr><td style="border-radius:999px;background:${o.ghost ? '#ffffff' : C.ink};${o.ghost ? `border:2px solid ${C.ink};` : ''}"><a href="${href}" style="display:inline-block;padding:${o.ghost ? '13px 26px' : '15px 28px'};font-family:${t.font};font-size:16px;font-weight:700;color:${o.ghost ? C.ink : '#ffffff'};text-decoration:none;border-radius:999px">${label}</a></td></tr></table>`;
const link = (t, label, href = '#') => `<p style="margin:14px 0 0;font-family:${t.font};font-size:15px;font-weight:700"><a href="${href}" style="color:${C.ink};text-decoration:underline">${label}</a></p>`;
const dot = (c, s = 10) => `<span style="display:inline-block;width:${s}px;height:${s}px;border-radius:${s / 2}px;background:${c};vertical-align:middle"></span>`;

const M = {
  hero: (t, m) => `<tr><td class="bts-pad" style="padding:28px 24px 0">${m.eyebrow ? eyebrow(t, m.eyebrow) : ''}${title(t, m.title, m.size)}${m.text ? p(t, m.text) : ''}${m.button ? button(t, m.button, m.href) : ''}${m.link ? link(t, m.link, m.linkHref) : ''}</td></tr>`,
  image: (t, m) => `<tr><td style="padding:${m.pad ?? 24}px ${m.full ? 0 : 24}px 0"><img src="${img(m.src, 1200)}" width="${m.full ? 600 : 552}" alt="${m.alt || ''}" style="display:block;width:100%;max-width:${m.full ? 600 : 552}px;height:auto;border:0;border-radius:${m.full ? 0 : 20}px"></td></tr>`,
  text: (t, m) => `<tr><td class="bts-pad" style="padding:${m.pad ?? 20}px 24px 0">${m.h ? h2(t, m.h) : ''}${(Array.isArray(m.p) ? m.p : [m.p]).filter(Boolean).map((s, i) => p(t, s, { m: i || m.h ? '12px 0 0' : '0', color: m.muted ? C.muted : C.ink, size: m.size })).join('')}${m.button ? button(t, m.button, m.href, { ghost: m.ghost }) : ''}${m.link ? link(t, m.link, m.linkHref) : ''}</td></tr>`,
  quote: (t, m) => `<tr><td style="padding:28px 24px 0"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;background:${C.paper};border-radius:20px"><tr><td style="padding:26px 24px">${eyebrow(t, m.eyebrow)}<p style="margin:0;font-family:${t.display};font-size:${t.dir === 'rtl' ? 24 : 32}px;line-height:${t.dir === 'rtl' ? 1.45 : 1.02};font-weight:${t.dir === 'rtl' ? 800 : 700};text-transform:${t.caps};color:${C.ink}">${m.title}</p>${m.text ? p(t, m.text, { size: 16, color: C.muted }) : ''}</td></tr></table></td></tr>`,
  offer: (t, m) => `<tr><td style="padding:28px 24px 0"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;border:2px dashed ${C.ink};border-radius:20px"><tr><td align="center" style="padding:24px 20px">${eyebrow(t, m.label)}<p style="margin:0;font-family:${T.en.display};font-size:40px;line-height:1;font-weight:700;letter-spacing:.06em;color:${C.ink}" dir="ltr">${m.code}</p>${p(t, m.terms, { size: 15, color: C.muted, m: '12px 0 0' }).replace('<p ', '<p align="center" ')}</td></tr></table></td></tr>`,
  // the four steps with their colour; rows = [{step, name, line}]
  steps: (t, m) => `<tr><td style="padding:24px 24px 0">${m.h ? h2(t, m.h) : ''}<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse">${m.rows.map((r) => `<tr><td width="6" style="width:6px;background:${STEP[r.step]};border-radius:3px">&nbsp;</td><td style="padding:${t.dir === 'rtl' ? '14px 16px 14px 0' : '14px 0 14px 16px'};border-bottom:1px solid ${C.line}"><p style="margin:0;font-family:${t.font};font-size:12px;font-weight:700;letter-spacing:${t.track};text-transform:${t.caps};color:${C.muted}">0${r.step} · ${r.label}</p><p style="margin:4px 0 0;font-family:${t.font};font-size:17px;font-weight:800;color:${C.ink}">${r.name}</p><p style="margin:4px 0 0;font-family:${t.font};font-size:15px;line-height:1.55;color:${C.muted}">${r.line}</p></td></tr>`).join('<tr><td colspan="2" style="height:8px;font-size:0;line-height:0">&nbsp;</td></tr>')}</table></td></tr>`,
  // product row: studio photo + name + line + price + link (Shopify Messaging "Product" section)
  products: (t, m) => `<tr><td style="padding:${m.pad ?? 24}px 24px 0">${m.h ? h2(t, m.h) : ''}${m.items.map((it) => `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" class="bts-prod" style="border-collapse:collapse;margin:0 0 12px;background:${C.paper};border-radius:20px"><tr><td width="${m.big ? 200 : 132}" valign="middle" style="padding:0;width:${m.big ? 200 : 132}px"><img src="${img(it.img, 400)}" width="${m.big ? 200 : 132}" alt="${it.alt || it.name}" style="display:block;width:${m.big ? 200 : 132}px;height:${m.big ? 200 : 132}px;object-fit:cover;border-radius:${t.dir === 'rtl' ? '0 20px 20px 0' : '20px 0 0 20px'}"></td><td valign="middle" style="padding:16px 18px">${it.tag ? `<p style="margin:0 0 6px;font-family:${t.font};font-size:12px;font-weight:700;letter-spacing:${t.track};text-transform:${t.caps};color:${C.muted}">${it.tag}</p>` : ''}<p style="margin:0;font-family:${t.font};font-size:17px;line-height:1.3;font-weight:800;color:${C.ink}">${it.name}</p>${it.line ? `<p style="margin:6px 0 0;font-family:${t.font};font-size:14px;line-height:1.5;color:${C.muted}">${it.line}</p>` : ''}${it.price ? `<p style="margin:8px 0 0;font-family:${t.font};font-size:15px;font-weight:700;color:${C.ink}">${it.price}</p>` : ''}${it.cta ? `<p style="margin:8px 0 0;font-family:${t.font};font-size:14px;font-weight:700"><a href="#" style="color:${C.ink};text-decoration:underline">${it.cta}</a></p>` : ''}</td></tr></table>`).join('')}</td></tr>`,
  // recovered bag / checkout lines (Shopify fills these in; sample shown)
  lines: (t, m) => `<tr><td style="padding:24px 24px 0"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse">${m.items.map((it) => `<tr style="border-bottom:1px solid ${C.line}"><td width="68" style="padding:12px 0;width:68px"><img src="${img(it.img, 160)}" width="60" height="60" alt="" style="display:block;width:60px;height:60px;border-radius:14px;object-fit:cover;background:${C.paper}"></td><td style="padding:${t.dir === 'rtl' ? '12px 12px 12px 0' : '12px 0 12px 12px'};font-family:${t.font};font-size:15px;line-height:1.4;color:${C.ink}"><strong>${it.name}</strong><br><span style="font-size:13px;color:${C.muted}">${it.qty}</span></td><td style="padding:12px 0;font-family:${t.font};font-size:15px;font-weight:700;color:${C.ink};text-align:${t.end};white-space:nowrap">${it.price}</td></tr>`).join('')}</table></td></tr>`,
  // three short reassurance rows (delivery, cash on delivery, returns, made in Egypt)
  reassure: (t, m) => `<tr><td style="padding:24px 24px 0"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;background:${C.paper};border-radius:20px"><tr><td style="padding:8px 22px">${m.rows.map((r, i) => `<p style="margin:0;padding:12px 0;${i ? `border-top:1px solid ${C.line};` : ''}font-family:${t.font};font-size:15px;line-height:1.5;color:${C.ink}">${dot([C.s1, C.s2, C.s3, C.s4][i % 4])}&nbsp;&nbsp;<strong>${r[0]}</strong>${r[1] ? ` <span style="color:${C.muted}">· ${r[1]}</span>` : ''}</p>`).join('')}</td></tr></table></td></tr>`,
  routine: (t, m) => `<tr><td style="padding:24px 24px 0"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;background:${C.paper};border-radius:20px"><tr><td style="padding:22px 24px">${eyebrow(t, m.h)}<p style="margin:0 0 6px;font-family:${t.font};font-size:16px;line-height:1.6;color:${C.ink}">${dot(C.s1)} ${dot(C.s2)} ${dot(C.s3)} ${dot(C.s4)}&nbsp;&nbsp;<strong>${m.am}</strong> ${m.amSteps}</p><p style="margin:0 0 10px;font-family:${t.font};font-size:16px;line-height:1.6;color:${C.ink}">${dot(C.s1)} ${dot(C.s2)} ${dot(C.s3)} <span style="display:inline-block;width:10px"></span>&nbsp;&nbsp;<strong>${m.pm}</strong> ${m.pmSteps}</p>${m.note ? `<p style="margin:0;font-family:${t.font};font-size:14px;line-height:1.55;color:${C.muted}">${m.note}</p>` : ''}</td></tr></table></td></tr>`,
  faq: (t, m) => `<tr><td style="padding:20px 24px 0">${m.items.map((q, i) => `<div style="padding:16px 0;${i ? `border-top:1px solid ${C.line}` : ''}"><p style="margin:0;font-family:${t.font};font-size:17px;font-weight:800;color:${C.ink}">${q[0]}</p><p style="margin:6px 0 0;font-family:${t.font};font-size:15px;line-height:1.6;color:${C.muted}">${q[1]}</p></div>`).join('')}</td></tr>`,
  // two-up set cards on desktop, stacked on phones
  cards: (t, m) => `<tr><td style="padding:24px 18px 0"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse"><tr>${m.items.map((it, i) => `${i && i % 2 === 0 ? '</tr><tr>' : ''}<td class="bts-col" width="50%" valign="top" style="width:50%;padding:6px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;background:${C.paper};border-radius:20px"><tr><td><img src="${img(it.img, 600)}" width="270" alt="${it.alt || it.name}" style="display:block;width:100%;height:auto;border-radius:20px 20px 0 0"></td></tr><tr><td style="padding:16px 18px 20px">${it.tag ? `<p style="margin:0 0 6px;font-family:${t.font};font-size:12px;font-weight:700;letter-spacing:${t.track};text-transform:${t.caps};color:${C.muted}">${it.tag}</p>` : ''}<p style="margin:0;font-family:${t.font};font-size:17px;font-weight:800;color:${C.ink}">${it.name}</p><p style="margin:6px 0 0;font-family:${t.font};font-size:14px;line-height:1.5;color:${C.muted}">${it.line}</p><p style="margin:10px 0 0;font-family:${t.font};font-size:15px;font-weight:700;color:${C.ink}">${it.price}</p></td></tr></table></td>`).join('')}</tr></table></td></tr>`,
  rating: (t, m) => `<tr><td align="center" style="padding:24px 24px 0"><table role="presentation" cellpadding="0" cellspacing="0" style="border-collapse:collapse" dir="ltr"><tr>${[1, 2, 3, 4, 5].map((n) => `<td style="padding:0 5px"><a href="#" style="display:inline-block;width:48px;height:48px;line-height:48px;border-radius:24px;border:2px solid ${C.ink};text-align:center;font-family:${T.en.font};font-size:18px;font-weight:800;color:${C.ink};text-decoration:none">${n}</a></td>`).join('')}</tr></table><p style="margin:10px 0 0;font-family:${t.font};font-size:13px;color:${C.muted}">${m.note}</p></td></tr>`,
  support: (t, m) => `<tr><td style="padding:28px 24px 0;font-family:${t.font};font-size:15px;line-height:1.6;color:${C.muted}">${m.text}</td></tr>`,
  footer: (t, m) => `<tr><td style="padding:32px 24px 36px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;border-top:1px solid ${C.line}"><tr><td style="padding-top:20px;font-family:${t.font};font-size:13px;line-height:1.7;color:${C.muted}"><strong style="color:${C.ink}">${m.tagline}</strong><br>Between Two Suns · ${m.made}${m.legal ? `<br><span style="font-size:12px">${m.legal}</span>` : ''}</td></tr></table></td></tr>`,
};

export function render(email, lang) {
  const t = T[lang];
  const rows = email.modules(lang, COPY[lang]).map((m) => M[m.type](t, m)).join('\n');
  return `<!doctype html>
<html lang="${lang}" dir="${t.dir}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light only"><title>${email.copy[lang].subject}</title>
<style>{{FONTS}} @media (max-width:620px){ .bts-wrap{width:100%!important} .bts-col{display:block!important;width:100%!important;padding:6px 0!important} .bts-title{font-size:${t.dir === 'rtl' ? 32 : 44}px!important} }</style></head>
<body style="margin:0;padding:0;background:#ffffff"><div style="display:none;max-height:0;overflow:hidden;opacity:0">${email.copy[lang].preview}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;background:#ffffff"><tr><td align="center">
<table role="presentation" class="bts-wrap" width="600" cellpadding="0" cellspacing="0" dir="${t.dir}" style="border-collapse:collapse;width:600px;max-width:600px;text-align:${t.align}">
${bar()}${header(t)}
${rows}
${bar()}
</table></td></tr></table></body></html>`;
}

// ---------- outputs ----------
fs.mkdirSync(OUT, { recursive: true });
const logo = 'data:image/png;base64,' + fs.readFileSync(path.join(ROOT, 'notifications/bts-email-logo.png')).toString('base64');
// Previews: brand fonts as Apple Mail / iOS Mail show them (they load web fonts); Gmail falls back to system fonts.
const fontDir = path.join(ROOT, 'theme/assets');
const face = (fam, file, w = '100 900') => `@font-face{font-family:'${fam}';src:url('data:font/woff2;base64,${fs.readFileSync(path.join(fontDir, file)).toString('base64')}') format('woff2');font-weight:${w}}`;
const FONTS = process.env.NO_FONTS ? '' : face('Figtree', 'font-body.woff2') + face('Antonio', 'font-display.woff2') + face('Alexandria', 'font-arabic.woff2');
const built = [];
for (const e of EMAILS) for (const lang of ['en', 'ar']) {
  const html = render(e, lang).replace('{{LOGO}}', logo).replace('{{FONTS}}', FONTS);
  const f = path.join(OUT, `${e.id}.${lang}.html`);
  fs.writeFileSync(f, html); built.push([e, lang, f]);
}
console.log('built', built.length, 'previews in', path.relative(ROOT, OUT));

// Paste files for Shopify Email's "Custom Liquid" section (tested 3 Dec: layout, images and inline styles survive).
// Body only: Shopify's own header shows the logo and its footer carries the address + unsubscribe link.
// Brand fonts load in Apple Mail / iOS Mail; Gmail and Outlook fall back to the system fonts in each font stack.
{
  const PASTE = path.join(OUT, 'paste'); fs.mkdirSync(PASTE, { recursive: true });
  const fontsLink = '<link href="https://fonts.googleapis.com/css2?family=Alexandria:wght@400;700;800&family=Antonio:wght@700&family=Figtree:wght@400;600;700;800&display=swap" rel="stylesheet">';
  for (const e of EMAILS) for (const lang of ['en', 'ar']) {
    const html = render(e, lang);
    const start = html.indexOf('<table role="presentation" class="bts-wrap"');
    const end = html.lastIndexOf('</table></td></tr></table>');
    let body = html.slice(start, end) + '</table>';
    body = body.replace(/<tr><td align="center" style="padding:28px 24px 4px"><img src="\{\{LOGO\}\}"[^>]*><\/td><\/tr>/, '').replace('style="border-collapse:collapse;width:600px', 'style="margin:0 auto;border-collapse:collapse;width:600px');
    const out = `{% comment %} Between Two Suns · ${e.id} ${e.name} · ${lang.toUpperCase()} · paste into a Custom Liquid section. Subject: ${e.copy[lang].subject} · Preview text: ${e.copy[lang].preview} · Generated by tools/email/build.mjs (edit there). {% endcomment %}\n${fontsLink}\n<div dir="${lang === 'ar' ? 'rtl' : 'ltr'}" lang="${lang}">\n${body}\n</div>\n`;
    fs.writeFileSync(path.join(PASTE, `${e.id}.${lang}.txt`), [...out].map((ch) => (ch.codePointAt(0) < 128 ? ch : `&#${ch.codePointAt(0)};`)).join(''));
  }
  console.log('paste files in', path.relative(ROOT, PASTE));
}

// copy document: every subject, preview text and line, EN beside AR
{
  const strip = (s) => String(s).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
  let md = `# Lifecycle emails — final copy (EN + AR)\n\nGenerated by \`tools/email/build.mjs\` from \`tools/email/emails.mjs\` (edit there). Status of each email: see\n\`content/retention/lifecycle-plan.md\`. Designs: \`review/emails/\`.\n`;
  for (const e of EMAILS) {
    md += `\n## ${e.id} · ${e.name}\n\n${e.when}\n\n| | English | Arabic |\n|---|---|---|\n| Subject | ${e.copy.en.subject} | ${e.copy.ar.subject} |\n| Preview | ${e.copy.en.preview} | ${e.copy.ar.preview} |\n`;
    const en = e.modules('en', COPY.en), ar = e.modules('ar', COPY.ar);
    en.forEach((m, i) => {
      const a = ar[i] || {};
      const fields = ['eyebrow', 'title', 'h', 'text', 'p', 'label', 'terms', 'button', 'link', 'note', 'am', 'amSteps', 'pm', 'pmSteps'];
      for (const k of fields) if (m[k] && k !== 'p') md += `| ${m.type} · ${k} | ${strip(m[k])} | ${strip(a[k] || '')} |\n`;
      if (m.p) (Array.isArray(m.p) ? m.p : [m.p]).forEach((s, j) => md += `| ${m.type} · text | ${strip(s)} | ${strip((Array.isArray(a.p) ? a.p : [a.p])[j] || '')} |\n`);
      if (m.rows && m.type === 'steps') m.rows.forEach((r, j) => md += `| step 0${r.step} | ${strip(r.name)}: ${strip(r.line)} | ${strip(a.rows[j].name)}: ${strip(a.rows[j].line)} |\n`);
      if (m.rows && m.type === 'reassure') m.rows.forEach((r, j) => md += `| reassurance | ${strip(r.join(' · '))} | ${strip(a.rows[j].join(' · '))} |\n`);
      if (m.items && (m.type === 'faq')) m.items.forEach((q, j) => md += `| Q&A | **${strip(q[0])}** ${strip(q[1])} | **${strip(a.items[j][0])}** ${strip(a.items[j][1])} |\n`);
      if (m.items && (m.type === 'products' || m.type === 'cards')) m.items.forEach((it, j) => md += `| ${m.type} | ${strip([it.tag, it.name, it.line, it.price, it.cta].filter(Boolean).join(' · '))} | ${strip([a.items[j].tag, a.items[j].name, a.items[j].line, a.items[j].price, a.items[j].cta].filter(Boolean).join(' · '))} |\n`);
    });
    if (e.variants) { md += `\n**Variants:**\n\n| Variant | English | Arabic |\n|---|---|---|\n`; for (const v of e.variants) md += `| ${v[0]} | ${v[1]} | ${v[2]} |\n`; }
  }
  fs.writeFileSync(path.join(ROOT, 'content/retention/email-copy.md'), md);
  console.log('wrote content/retention/email-copy.md');
}

// screenshots: phone (390 wide, as a mail app shows it) and desktop (email centred in a 1100-wide inbox pane)
if (process.argv.includes('--shots')) {
  const { createRequire } = await import('node:module');
  const { chromium } = createRequire(import.meta.url)('playwright');
  const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
  const SHOTS = path.join(OUT, 'shots'); fs.mkdirSync(SHOTS, { recursive: true });
  const only = process.env.ONLY ? process.env.ONLY.split(',') : null;
  for (const [e, lang, f] of built) {
    if (only && !only.includes(e.id)) continue;
    for (const [kind, vp] of [['phone', { width: 390, height: 844 }], ['desktop', { width: 1100, height: 900 }]]) {
      const page = await browser.newPage({ viewport: vp, deviceScaleFactor: kind === 'phone' ? 2 : 1 });
      if (kind === 'desktop') {
        await page.setContent(`<body style="margin:0;background:#EDEEF0;font-family:Arial"><div style="max-width:760px;margin:24px auto;background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 1px 3px rgba(0,0,0,.12)"><div style="padding:14px 20px;border-bottom:1px solid #e5e5e5;font-size:14px;color:#333"><b>Between Two Suns</b> &lt;hello@betweentwosuns.co&gt;<br><span style="font-size:16px;font-weight:bold">${e.copy[lang].subject}</span></div><iframe id="m" style="width:100%;border:0;display:block" src="file://${f}"></iframe></div></body>`);
        await page.waitForTimeout(400);
        const h = await page.evaluate(() => { const fr = document.getElementById('m'); return fr.contentDocument.documentElement.scrollHeight; });
        await page.evaluate((h) => { document.getElementById('m').style.height = h + 'px'; }, h);
      } else {
        await page.goto('file://' + f);
      }
      await page.waitForLoadState('networkidle').catch(() => {});
      await page.waitForTimeout(600);
      await page.screenshot({ path: path.join(SHOTS, `${e.id}.${lang}.${kind}.png`), fullPage: true });
      await page.close();
    }
  }
  await browser.close();
  console.log('screenshots in', path.relative(ROOT, SHOTS));
}
