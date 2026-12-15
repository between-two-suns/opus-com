// Between Two Suns · lifecycle email design system v2 (DECISIONS 430, 436).
// Copy + structure live in emails.mjs; this file holds the modules (email-safe HTML, inline styles, tables) and writes:
//   review/emails/<id>.<lang>.html        previews (brand fonts embedded, as Apple Mail shows them)
//   review/emails/paste/<id>.<lang>.txt   paste files for Shopify Email's "Custom Liquid" section (tested 3 Dec)
//   content/retention/email-copy.md       every subject, preview and line, EN beside AR
//   review/emails/shots/*.png             phone + desktop screenshots (with --shots)
// Template families (owner's review §6.3): A editorial story · B product spotlight · C routine guide ·
// D commerce/replenishment · E service (order emails live in tools/notifications/).
// Photos: only approved photos, each in its own Shopify File "bts-email-<slot>.jpg" cut to a fixed shape
// (hero 4:5, wide 3:2, product/set 1:1). To change a photo: Shopify admin → Content → Files → that file → Replace;
// the URL stays the same, so every email using it updates (no re-paste).
// Layout: one 600px column; two-up blocks use fluid inline-blocks that stack on phones without media queries.
// Usage (from tools/): node email/build.mjs [--shots]   ONLY=W1,B1 to limit screenshots.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { EMAILS, COPY } from './emails.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '../..');
const OUT = path.join(ROOT, 'review/emails');
const CDN = 'https://cdn.shopify.com/s/files/1/0842/8122/9570/files/';
export const img = (f, w = 1200) => `${CDN}${f}?width=${w}`;

export const C = { ink: '#20233A', muted: '#565A6D', soft: '#6B6E7C', line: '#E6E7EA', paper: '#F6F5F2', s1: '#7DB993', s2: '#89C3C8', s3: '#D7A6DA', s4: '#FFA37B', ok: '#146C43', okBg: '#E7F3EC' };
export const TINT = { 1: '#EAF4EE', 2: '#E9F5F6', 3: '#F6ECF7', 4: '#FFF0E8' };
export const STEP = { 1: C.s1, 2: C.s2, 3: C.s3, 4: C.s4 };
const DEEP = { 1: '#336846', 2: '#2E6A71', 3: '#7E4683', 4: '#9C4A22' }; // step colours dark enough for text on white
const T = {
  en: { dir: 'ltr', align: 'left', end: 'right', font: "Figtree, 'Helvetica Neue', Helvetica, Arial, sans-serif", display: "Antonio, 'Avenir Next Condensed', 'Roboto Condensed', 'Arial Narrow', sans-serif-condensed, 'Helvetica Neue', Arial, sans-serif", caps: 'uppercase', track: '.16em', lh: 1.6 },
  ar: { dir: 'rtl', align: 'right', end: 'left', font: "Alexandria, Tahoma, 'Segoe UI', Arial, sans-serif", display: "Alexandria, Tahoma, 'Segoe UI', Arial, sans-serif", caps: 'none', track: '0', lh: 1.85 },
};
const PAD = 28;

// ---------- small parts ----------
const bar = (h = 5) => `<tr><td><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse"><tr>${[C.s1, C.s2, C.s3, C.s4].map((c) => `<td height="${h}" style="height:${h}px;line-height:${h}px;font-size:0;background:${c}">&nbsp;</td>`).join('')}</tr></table></td></tr>`;
const header = () => `<tr><td align="center" style="padding:14px ${PAD}px 12px"><img src="{{LOGO}}" width="92" alt="Between Two Suns" style="display:block;width:92px;height:auto;border:0"></td></tr>`;
const eyebrow = (t, s, color = C.muted, rule) => `<p style="margin:0 0 14px;font-family:${t.font};font-size:12px;line-height:1.4;font-weight:700;letter-spacing:${t.track};text-transform:${t.caps};color:${color}">${rule ? `<span style="display:inline-block;width:22px;height:2px;background:${rule};vertical-align:middle"></span>&nbsp;&nbsp;` : ''}${s}</p>`;
const display = (t, s, size = 46, color = C.ink) => `<h1 style="margin:0;font-family:${t.display};font-size:${t.dir === 'rtl' ? Math.round(size * 0.7) : size}px;line-height:${t.dir === 'rtl' ? 1.4 : 1};font-weight:${t.dir === 'rtl' ? 800 : 700};letter-spacing:${t.dir === 'rtl' ? 0 : '.005em'};text-transform:${t.caps};color:${color}">${s}</h1>`;
const para = (t, s, o = {}) => `<p style="margin:${o.m || '14px 0 0'};font-family:${t.font};font-size:${o.size || 17}px;line-height:${t.lh};color:${o.color || C.ink};${o.bold ? 'font-weight:700;' : ''}${o.center ? 'text-align:center;' : ''}">${s}</p>`;
export const button = (t, label, href = '#', o = {}) => `<table role="presentation" cellpadding="0" cellspacing="0" ${o.center ? 'align="center" ' : ''}style="border-collapse:collapse;margin:${o.m || (o.center ? '24px auto 0' : '24px 0 0')}"><tr><td style="border-radius:999px;background:${o.ghost ? 'transparent' : C.ink}"><a href="${href}" style="display:inline-block;min-width:${o.wide ? 180 : 0}px;padding:${o.ghost ? '14px 28px' : '16px 32px'};${o.ghost ? `border:1.5px solid ${C.ink};` : ''}font-family:${t.font};font-size:16px;line-height:1.2;font-weight:700;text-align:center;white-space:nowrap;color:${o.ghost ? C.ink : '#ffffff'};text-decoration:none;border-radius:999px">${label}</a></td></tr></table>`;
const link = (t, label, href = '#', o = {}) => `<p style="margin:${o.m || '16px 0 0'};font-family:${t.font};font-size:15px;font-weight:700;${o.center ? 'text-align:center;' : ''}"><a href="${href}" style="color:${C.ink};text-decoration:underline;text-underline-offset:3px">${label}</a></p>`;
const hr = (pad = `28px ${PAD}px 0`) => `<tr><td style="padding:${pad}"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse"><tr><td style="border-top:1px solid ${C.line};font-size:0;line-height:0">&nbsp;</td></tr></table></td></tr>`;
// two-up blocks: fluid inline-blocks, side by side on desktop, stacked on phones
const fluid = (cells, w = 262, gap = 12) => `<div style="font-size:0;text-align:center">${cells.map((c) => `<div class="bts-fluid" style="display:inline-block;width:100%;max-width:${w}px;vertical-align:top;margin:0 ${gap / 2}px ${gap}px;text-align:start">${c}</div>`).join('')}</div>`;

// ---------- modules (each returns <tr> rows for the 600px column) ----------
const M = {
  // A · full-bleed photo (no frame), or inset with rounded corners
  photo: (t, m) => `<tr><td style="padding:${m.inset ? `${m.pad ?? 24}px ${PAD}px 0` : `${m.pad ?? 0}px 0 0`}"><img src="${img(m.src)}" width="${m.inset ? 544 : 600}" alt="${m.alt || ''}" style="display:block;width:100%;max-width:${m.inset ? 544 : 600}px;height:auto;border:0;font-family:${t.font};font-size:14px;color:${C.muted}${m.inset ? ';border-radius:18px' : ''}"></td></tr>${m.caption ? `<tr><td style="padding:10px ${PAD}px 0;font-family:${t.font};font-size:14px;line-height:1.5;color:${C.soft}">${m.caption}</td></tr>` : ''}`,
  // headline block: eyebrow, display title, lead, buttons
  head: (t, m) => `<tr><td style="padding:${m.pad ?? 32}px ${PAD}px 0${m.center ? ';text-align:center' : ''}">${m.eyebrow ? eyebrow(t, m.eyebrow, m.eyebrowColor || C.muted, m.rule) : ''}${display(t, m.title, m.size)}${m.lead ? para(t, m.lead, { size: 18, m: '16px 0 0', center: m.center }) : ''}${m.button ? button(t, m.button, m.href, { center: m.center, wide: m.center }) : ''}${m.link ? link(t, m.link, m.linkHref, { center: m.center }) : ''}</td></tr>`,
  text: (t, m) => `<tr><td style="padding:${m.pad ?? 20}px ${PAD}px 0${m.center ? ';text-align:center' : ''}">${m.h ? `<h2 style="margin:0 0 4px;font-family:${t.display};font-size:${t.dir === 'rtl' ? 22 : 28}px;line-height:${t.dir === 'rtl' ? 1.45 : 1.05};font-weight:${t.dir === 'rtl' ? 800 : 700};text-transform:${t.caps};color:${C.ink}">${m.h}</h2>` : ''}${(Array.isArray(m.p) ? m.p : [m.p]).filter(Boolean).map((s, i) => para(t, s, { m: i || m.h ? '10px 0 0' : '0', color: m.muted ? C.muted : C.ink, size: m.size, center: m.center })).join('')}${m.button ? button(t, m.button, m.href, { ghost: m.ghost, center: m.center }) : ''}${m.link ? link(t, m.link, m.linkHref, { center: m.center }) : ''}${m.link2 ? link(t, m.link2, m.link2Href, { center: m.center, m: '10px 0 0' }) : ''}</td></tr>`,
  // big pull quote with a coloured rule (no grey card)
  quote: (t, m) => `<tr><td style="padding:36px ${PAD}px 0"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse"><tr><td width="4" style="width:4px;background:${m.color || C.s2};border-radius:2px">&nbsp;</td><td style="padding:${t.dir === 'rtl' ? '2px 22px 2px 0' : '2px 0 2px 22px'}">${m.eyebrow ? eyebrow(t, m.eyebrow, C.muted) : ''}<p style="margin:0;font-family:${t.display};font-size:${t.dir === 'rtl' ? 25 : 34}px;line-height:${t.dir === 'rtl' ? 1.5 : 1.04};font-weight:${t.dir === 'rtl' ? 800 : 700};text-transform:${t.caps};color:${C.ink}">${m.title}</p>${m.text ? para(t, m.text, { size: 16, color: C.muted, m: '12px 0 0' }) : ''}</td></tr></table></td></tr>`,
  // welcome offer: typographic, between two hairlines
  offer: (t, m) => `<tr><td style="padding:32px ${PAD}px 0"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;border-top:1px solid ${C.ink};border-bottom:1px solid ${C.ink}"><tr><td align="center" style="padding:26px 8px 28px;text-align:center">${eyebrow(t, m.label, C.muted)}<p dir="ltr" style="margin:0;font-family:${T.en.display};font-size:32px;line-height:1;font-weight:700;letter-spacing:.05em;color:${C.ink}">${m.code}</p>${para(t, m.terms, { size: 15, color: C.muted, m: '14px 0 0', center: true })}${m.button ? button(t, m.button, m.href, { center: true, wide: true, m: '20px auto 0' }) : ''}</td></tr></table></td></tr>`,
  // three square photos with captions
  strip: (t, m) => `<tr><td style="padding:24px ${PAD - 6}px 0"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse"><tr>${m.items.map((it) => `<td width="33%" valign="top" style="width:33.33%;padding:0 6px"><img src="${img(it.src, 400)}" width="176" alt="${it.alt || ''}" style="display:block;width:100%;height:auto;border-radius:14px;border:0"><p style="margin:10px 0 0;font-family:${t.font};font-size:14px;line-height:1.45;color:${C.muted}">${it.caption}</p></td>`).join('')}</tr></table></td></tr>`,
  // B · product spotlight: tinted panel, studio photo, big numbers, button
  spotlight: (t, m) => `<tr><td style="padding:0"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;background:${TINT[m.step]}"><tr><td style="padding:0"><img src="${img(m.src)}" width="600" alt="${m.alt || ''}" style="display:block;width:100%;max-width:600px;height:auto;border:0"></td></tr><tr><td style="padding:28px ${PAD}px 32px">${eyebrow(t, m.eyebrow, DEEP[m.step], STEP[m.step])}${display(t, m.title, 42)}${m.lead ? para(t, m.lead, { size: 18, m: '14px 0 0' }) : ''}${m.actives ? `<p style="margin:18px 0 0"><span style="display:inline-block;padding:6px 14px;border:1.5px solid ${C.ink};border-radius:999px;font-family:${t.font};font-size:14px;line-height:1.3;font-weight:600;color:${C.ink}">${m.actives}</span></p>` : ''}${m.chips ? `<p style="margin:16px 0 0">${m.chips.map((c) => `<span style="display:inline-block;margin:0 ${t.dir === 'rtl' ? '0 6px 6px' : '6px 6px 0'};padding:7px 12px;border-radius:999px;background:#ffffff;font-family:${t.font};font-size:13px;font-weight:700;color:${C.ink}">✓ ${c}</span>`).join('')}</p>` : ''}${m.stats ? `<table role="presentation" cellpadding="0" cellspacing="0" style="border-collapse:collapse;margin:22px 0 0"><tr>${m.stats.map((s, i) => `<td valign="top" style="padding:${i ? (t.dir === 'rtl' ? '0 22px 0 0' : '0 0 0 22px') : '0'};${i ? `border-${t.dir === 'rtl' ? 'right' : 'left'}:1px solid ${C.line};` : ''}"><p dir="ltr" style="margin:0;font-family:${T.en.display};font-size:48px;line-height:1;font-weight:700;color:${DEEP[m.step]};text-align:${t.align}">${s[0]}</p><p style="margin:6px 0 0;font-family:${t.font};font-size:14px;line-height:1.4;font-weight:600;color:${C.ink}">${s[1]}</p></td>`).join('')}</tr></table>` : ''}${m.button ? button(t, m.button, m.href, { m: '26px 0 0' }) : ''}</td></tr></table></td></tr>`,
  // C · routine guide: morning and evening side by side (stack on phones)
  ampm: (t, m) => `<tr><td style="padding:28px ${PAD - 6}px 0">${fluid(m.cols.map((col) => `<img src="${img(col.src, 600)}" width="262" alt="${col.alt || ''}" style="display:block;width:100%;height:auto;border-radius:16px;border:0"><p style="margin:16px 0 8px;font-family:${t.font};font-size:12px;font-weight:700;letter-spacing:${t.track};text-transform:${t.caps};color:${C.muted}">${col.label}</p>${col.steps.map((s) => `<p style="margin:0 0 8px;font-family:${t.font};font-size:16px;line-height:1.45;color:${C.ink}"><span style="display:inline-block;width:24px;height:24px;line-height:24px;border-radius:12px;background:${STEP[s[0]]};color:${C.ink};font-size:12px;font-weight:800;text-align:center;vertical-align:middle">${s[0]}</span>&nbsp;&nbsp;${s[1]}</p>`).join('')}`), 262, 12)}${m.note ? para(t, m.note, { size: 15, color: C.muted, m: '4px 6px 0' }) : ''}</td></tr>`,
  // numbered how-to steps with step colour
  steps: (t, m) => `<tr><td style="padding:${m.pad ?? 24}px ${PAD}px 0">${m.h ? `<h2 style="margin:0 0 8px;font-family:${t.display};font-size:${t.dir === 'rtl' ? 22 : 28}px;line-height:${t.dir === 'rtl' ? 1.45 : 1.05};font-weight:${t.dir === 'rtl' ? 800 : 700};text-transform:${t.caps};color:${C.ink}">${m.h}</h2>` : ''}<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse">${m.rows.map((r, i) => `<tr><td width="${r.thumb ? 76 : 44}" valign="top" style="width:${r.thumb ? 76 : 44}px;padding:16px 0;${i ? `border-top:1px solid ${C.line};` : ''}">${r.thumb ? `<table role="presentation" cellpadding="0" cellspacing="0" style="border-collapse:collapse"><tr><td width="60" height="80" align="center" valign="middle" style="width:60px;height:80px;border-radius:12px;background:${TINT[r.step]};text-align:center"><img src="${img(r.thumb, 160)}" height="68" alt="" style="display:inline-block;height:68px;width:auto;max-width:52px;border:0"></td></tr></table>` : `<span style="display:inline-block;width:32px;height:32px;line-height:32px;border-radius:16px;background:${STEP[r.step]};font-family:${T.en.font};font-size:13px;font-weight:800;color:${C.ink};text-align:center">0${r.step}</span>`}</td><td valign="top" style="padding:16px 0;${i ? `border-top:1px solid ${C.line};` : ''}"><p style="margin:0;font-family:${t.font};font-size:12px;font-weight:700;letter-spacing:${t.track};text-transform:${t.caps};color:${DEEP[r.step]}">${r.label}</p><p style="margin:3px 0 0;font-family:${t.font};font-size:17px;line-height:1.35;font-weight:800;color:${C.ink}">${r.name}</p><p style="margin:5px 0 0;font-family:${t.font};font-size:15px;line-height:${t.lh};color:${C.muted}">${r.line}</p></td></tr>`).join('')}</table></td></tr>`,
  // D · commerce grid: square photo cards with price, saving and a link (2-up, stack on phones)
  grid: (t, m) => `<tr><td style="padding:${m.pad ?? 24}px ${PAD - 6}px 0">${fluid(m.items.map((it) => `${it.href ? `<a href="${it.href}" style="text-decoration:none;color:${C.ink}">` : ''}<img src="${img(it.src, 600)}" width="262" alt="${it.alt || it.name}" style="display:block;width:100%;height:auto;border-radius:16px;border:0">${it.href ? '</a>' : ''}${it.tag ? `<p style="margin:14px 0 0;font-family:${t.font};font-size:12px;font-weight:700;letter-spacing:${t.track};text-transform:${t.caps};color:${C.muted}">${it.tag}</p>` : ''}<p style="margin:${it.tag ? 4 : 14}px 0 0;font-family:${t.font};font-size:18px;line-height:1.3;font-weight:800;color:${C.ink}">${it.name}</p>${it.line ? `<p style="margin:5px 0 0;font-family:${t.font};font-size:14px;line-height:1.5;color:${C.muted}">${it.line}</p>` : ''}${it.price ? `<p style="margin:10px 0 0;font-family:${t.font};font-size:16px;font-weight:700;color:${C.ink}">${it.price}${it.save ? `&nbsp;&nbsp;<span style="font-size:13px;font-weight:700;color:${C.ok}">${it.save}</span>` : ''}</p>` : ''}${it.cta ? `<p style="margin:10px 0 8px;font-family:${t.font};font-size:15px;font-weight:700"><a href="${it.href || '#'}" style="color:${C.ink};text-decoration:underline;text-underline-offset:3px">${it.cta}</a></p>` : ''}`), 262, 16)}</td></tr>`,
  // one product as a wide row: square photo + text
  product: (t, m) => `<tr><td style="padding:${m.pad ?? 24}px ${PAD}px 0"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;background:${TINT[m.step] || C.paper};border-radius:18px"><tr><td width="136" valign="middle" style="width:136px;padding:0"><img src="${img(m.src, 400)}" width="136" alt="${m.alt || m.name}" style="display:block;width:136px;height:136px;border-radius:${t.dir === 'rtl' ? '0 18px 18px 0' : '18px 0 0 18px'};border:0"></td><td valign="middle" style="padding:18px 20px">${m.tag ? `<p style="margin:0 0 4px;font-family:${t.font};font-size:12px;font-weight:700;letter-spacing:${t.track};text-transform:${t.caps};color:${DEEP[m.step] || C.muted}">${m.tag}</p>` : ''}<p style="margin:0;font-family:${t.font};font-size:17px;line-height:1.3;font-weight:800;color:${C.ink}">${m.name}</p>${m.price ? `<p style="margin:6px 0 0;font-family:${t.font};font-size:15px;font-weight:700;color:${C.ink}">${m.price}</p>` : ''}${m.cta ? `<p style="margin:8px 0 0;font-family:${t.font};font-size:15px;font-weight:700"><a href="${m.href || '#'}" style="color:${C.ink};text-decoration:underline;text-underline-offset:3px">${m.cta}</a></p>` : ''}</td></tr></table></td></tr>`,
  // checkout / bag lines (Shopify fills these in; sample shown)
  lines: (t, m) => `<!--BTS-LINES--><tr><td style="padding:24px ${PAD}px 0"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse">${m.items.map((it, i) => `<tr><td width="76" style="width:76px;padding:12px 0;${i ? `border-top:1px solid ${C.line};` : ''}"><img src="${img(it.src, 200)}" width="64" height="64" alt="" style="display:block;width:64px;height:64px;border-radius:14px;border:0"></td><td style="padding:12px 0;${i ? `border-top:1px solid ${C.line};` : ''}font-family:${t.font};font-size:16px;line-height:1.4;color:${C.ink}"><strong>${it.name}</strong><br><span style="font-size:14px;color:${C.muted}">${it.qty}</span></td><td style="padding:12px 0;${i ? `border-top:1px solid ${C.line};` : ''}font-family:${t.font};font-size:16px;font-weight:700;color:${C.ink};text-align:${t.end};white-space:nowrap">${it.price}</td></tr>`).join('')}</table></td></tr><!--/BTS-LINES-->`,
  // quiet reassurance: small coloured dots, hairlines, no card
  reassure: (t, m) => `<tr><td style="padding:24px ${PAD}px 0"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;border-top:1px solid ${C.line}">${m.rows.map((r, i) => `<tr><td width="18" valign="top" style="width:18px;padding:${i ? 14 : 15}px 0 ${i < m.rows.length - 1 ? 13 : 0}px;${i < m.rows.length - 1 ? `border-bottom:1px solid ${C.line};` : ''}font-size:0;line-height:0"><span style="display:inline-block;width:8px;height:8px;margin-top:7px;border-radius:4px;background:${[C.s1, C.s2, C.s3, C.s4][i % 4]}"></span></td><td style="padding:${i ? 14 : 15}px 0 ${i < m.rows.length - 1 ? 13 : 0}px;${i < m.rows.length - 1 ? `border-bottom:1px solid ${C.line};` : ''}font-family:${t.font};font-size:15px;line-height:1.5;color:${C.ink}"><strong>${r[0]}</strong>${r[1] ? `<br><span style="color:${C.muted}">${r[1]}</span>` : ''}</td></tr>`).join('')}</table></td></tr>`,
  faq: (t, m) => `<tr><td style="padding:${m.pad ?? 20}px ${PAD}px 0">${m.items.map((q, i) => `<div style="padding:18px 0;${i ? `border-top:1px solid ${C.line}` : ''}"><p style="margin:0;font-family:${t.font};font-size:17px;line-height:1.4;font-weight:800;color:${C.ink}">${q[0]}</p><p style="margin:6px 0 0;font-family:${t.font};font-size:15px;line-height:${t.lh};color:${C.muted}">${q[1]}</p></div>`).join('')}</td></tr>`,
  rating: (t, m) => `<tr><td align="center" style="padding:28px ${PAD}px 0;text-align:center"><table role="presentation" align="center" cellpadding="0" cellspacing="0" style="border-collapse:collapse" dir="ltr"><tr>${[1, 2, 3, 4, 5].map((n) => `<td style="direction:ltr;padding:0 2px"><a href="${m.href || '#'}" title="${n}" style="display:inline-block;width:44px;height:48px;line-height:48px;text-align:center;font-family:Arial,sans-serif;font-size:40px;color:#E8A33D;text-decoration:none">&#9733;</a></td>`).join('')}</tr></table><p style="margin:12px 0 0;font-family:${t.font};font-size:15px;color:${C.muted}">${m.note}</p></td></tr>`,
  // D · featured set: one larger photo with name, price, saving and a full button
  feature: (t, m) => `<tr><td style="padding:${m.pad ?? 24}px ${PAD}px 0"><a href="${m.href || '#'}" style="text-decoration:none"><img src="${img(m.src)}" width="544" alt="${m.alt || m.name}" style="display:block;width:100%;max-width:544px;height:auto;border-radius:18px;border:0"></a>${m.tag ? `<p style="margin:16px 0 0;font-family:${t.font};font-size:12px;font-weight:700;letter-spacing:${t.track};text-transform:${t.caps};color:${C.muted}">${m.tag}</p>` : ''}<p style="margin:${m.tag ? 4 : 16}px 0 0;font-family:${t.display};font-size:${t.dir === 'rtl' ? 24 : 30}px;line-height:${t.dir === 'rtl' ? 1.45 : 1.05};font-weight:${t.dir === 'rtl' ? 800 : 700};text-transform:${t.caps};color:${C.ink}">${m.name}</p>${m.line ? para(t, m.line, { size: 15, color: C.muted, m: '6px 0 0' }) : ''}<p style="margin:10px 0 0;font-family:${t.font};font-size:18px;font-weight:800;color:${C.ink}">${m.price}${m.save ? `&nbsp;&nbsp;<span style="font-size:14px;font-weight:700;color:${C.ok}">${m.save}</span>` : ''}</p>${m.button ? button(t, m.button, m.href, { m: '16px 0 0' }) : ''}</td></tr>`,
  // D · compact rows: small photo, name, price + saving, small solid button (44px touch height)
  rows: (t, m) => `<tr><td style="padding:${m.pad ?? 20}px ${PAD}px 0"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse">${m.items.map((it, i) => `<tr><td width="100" valign="middle" style="width:100px;padding:14px 0;${i ? `border-top:1px solid ${C.line};` : ''}"><a href="${it.href || '#'}"><img src="${img(it.src, 300)}" width="88" height="88" alt="${it.alt || it.name}" style="display:block;width:88px;height:88px;border-radius:14px;border:0"></a></td><td valign="middle" style="padding:14px 0;${i ? `border-top:1px solid ${C.line};` : ''}">${it.tag ? `<p style="margin:0 0 3px;font-family:${t.font};font-size:12px;font-weight:700;letter-spacing:${t.track};text-transform:${t.caps};color:${C.muted}">${it.tag}</p>` : ''}<p style="margin:0;font-family:${t.font};font-size:16px;line-height:1.3;font-weight:800;color:${C.ink}">${it.name}</p>${it.line ? `<p style="margin:3px 0 0;font-family:${t.font};font-size:14px;line-height:1.45;color:${C.muted}">${it.line}</p>` : ''}<p style="margin:6px 0 0;font-family:${t.font};font-size:15px;font-weight:700;color:${C.ink}">${it.price}${it.save ? `&nbsp;&nbsp;<span style="font-size:13px;color:${C.ok}">${it.save}</span>` : ''}</p>${it.cta ? `<table role="presentation" cellpadding="0" cellspacing="0" style="border-collapse:collapse;margin:10px 0 0"><tr><td style="border-radius:999px;background:${C.ink}"><a href="${it.href || '#'}" style="display:inline-block;padding:13px 18px;font-family:${t.font};font-size:14px;line-height:18px;font-weight:700;white-space:nowrap;color:#ffffff;text-decoration:none;border-radius:999px">${it.cta}</a></td></tr></table>` : ''}</td></tr>`).join('')}</table></td></tr>`,
  // C · compact morning/evening: two columns side by side on every screen
  ampm2: (t, m) => `<tr><td style="padding:24px ${PAD - 6}px 0"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse"><tr>${m.cols.map((col) => `<td width="50%" valign="top" style="width:50%;padding:0 6px">${col.src ? `<img src="${img(col.src, 500)}" width="262" alt="${col.alt || ''}" style="display:block;width:100%;height:auto;border-radius:14px;border:0">` : ''}<p style="margin:${col.src ? 12 : 0}px 0 6px;font-family:${t.font};font-size:12px;font-weight:700;letter-spacing:${t.track};text-transform:${t.caps};color:${C.muted}">${col.label}</p><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse">${col.steps.map((s) => `<tr><td width="30" valign="top" style="width:30px;padding:0 0 8px"><span style="display:inline-block;width:22px;height:22px;line-height:22px;border-radius:11px;background:${s[2] === 'other' ? '#ffffff' : STEP[s[0]]};${s[2] === 'other' ? `box-shadow:inset 0 0 0 1.5px ${STEP[s[0]]};` : ''}font-family:${t.font};color:${C.ink};font-size:12px;font-weight:800;text-align:center">${s[0]}</span></td><td valign="top" style="padding:1px 0 8px;font-family:${t.font};font-size:15px;line-height:1.4;color:${s[2] === 'other' ? C.soft : C.ink};${s[2] === 'other' ? '' : 'font-weight:700;'}">${s[1]}${s[3] ? ` <span style="display:inline-block;padding:1px 7px;border-radius:999px;background:${C.okBg};font-size:12px;line-height:1.5;font-weight:700;color:${C.ok};white-space:nowrap">✓&nbsp;${m.yours}</span>` : ''}</td></tr>`).join('')}</table></td>`).join('')}</tr></table>${m.note ? para(t, m.note, { size: 15, color: C.muted, m: '8px 6px 0' }) : ''}</td></tr>`,
  support: (t, m) => `<tr><td style="padding:32px ${PAD}px 0;font-family:${t.font};font-size:15px;line-height:1.6;color:${C.muted}">${m.text}</td></tr>`,
  footer: (t, m) => `<tr><td style="padding:32px ${PAD}px 28px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;border-top:1px solid ${C.line}"><tr><td style="padding-top:18px;font-family:${t.font};font-size:14px;line-height:1.7;color:${C.muted}">${m.help ? `<span style="color:${C.ink}">${[].concat(m.help).join('<br>')}</span><br><br>` : ''}<strong style="color:${C.ink}">${m.tagline}</strong><br><span dir="ltr" style="white-space:nowrap;unicode-bidi:isolate">Between Two Suns</span> · <span style="white-space:nowrap">${m.made}</span></td></tr></table></td></tr>`,
};

// Arabic: some mail apps (Gmail's iPhone app among them) or Shopify's editor drop dir="rtl", which left Arabic text
// right-aligned but laid out left to right (brand name on the wrong side, full stops at the wrong end). So every block
// also carries direction in its inline style, and the brand name is an unbreakable left-to-right island.
const BRAND_AR = '<span dir="ltr" style="direction:ltr;unicode-bidi:isolate">Between Two Suns</span>';
export function hardenRtl(html) {
  return html.split(/(<[^>]+>)/).map((part) => {
    if (!part.startsWith('<')) return part.replaceAll('\u2066Between Two Suns\u2069', BRAND_AR);
    const m = part.match(/^<(p|td|th|h1|h2|h3|div|table)\b/);
    if (!m || /style="[^"]*direction:/.test(part)) return part;
    const ltr = /\sdir="ltr"/.test(part);
    let out = /\sdir="/.test(part) ? part : part.replace(/^<(\w+)/, '<$1 dir="rtl"');
    out = /\sstyle="/.test(out) ? out.replace(/\sstyle="/, ` style="direction:${ltr ? 'ltr' : 'rtl'};`) : out.replace(/^<(\w+)/, `<$1 style="direction:${ltr ? 'ltr' : 'rtl'}"`);
    return out;
  }).join('');
}

export function render(email, lang, raw = false) {
  const t = T[lang];
  const mods = email.modules(lang, COPY[lang]);
  if (['head', 'text'].includes(mods[0].type)) mods[0] = { ...mods[0], pad: 10 }; // text-led emails: headline sits close to the logo
  const rows = mods.map((m) => {
    if (!M[m.type]) throw new Error(`${email.id}: unknown module ${m.type}`);
    return M[m.type](t, m);
  }).join('\n').replaceAll('SPF 50+', 'SPF\u00a050+'); // never split "SPF" from "50+"
  const html = `<!doctype html>
<html lang="${lang}" dir="${t.dir}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${email.copy[lang].subject}</title><style>{{FONTS}} @media (max-width:620px){.bts-fluid{max-width:100%!important;margin:0 0 20px!important}}</style></head>
<body style="margin:0;padding:0;background:#ffffff"><div style="display:none;max-height:0;overflow:hidden;opacity:0">${email.copy[lang].preview}${'&#847;&zwnj;&nbsp;'.repeat(60)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;background:#ffffff"><tr><td align="center">
<table role="presentation" class="bts-wrap" width="600" cellpadding="0" cellspacing="0" dir="${t.dir}" style="border-collapse:collapse;width:100%;max-width:600px;text-align:${t.align}">
${bar()}${header()}
${rows}
${bar(4)}
</table></td></tr></table></body></html>`.replaceAll('{{CHECKOUT}}', '#checkout').replaceAll('{{CART}}', '#cart');
  return lang === 'ar' && !raw ? hardenRtl(html) : html;
}

// ---------- outputs ----------
fs.mkdirSync(OUT, { recursive: true });
const logo = 'data:image/png;base64,' + fs.readFileSync(path.join(ROOT, 'notifications/bts-email-logo.png')).toString('base64');
const fontDir = path.join(ROOT, 'theme/assets');
const face = (fam, file) => `@font-face{font-family:'${fam}';src:url('data:font/woff2;base64,${fs.readFileSync(path.join(fontDir, file)).toString('base64')}') format('woff2');font-weight:100 900}`;
const FONTS = process.env.NO_FONTS ? '' : face('Figtree', 'font-body.woff2') + face('Antonio', 'font-display.woff2') + face('Alexandria', 'font-arabic.woff2');
const built = [];
for (const e of EMAILS) for (const lang of ['en', 'ar']) {
  const f = path.join(OUT, `${e.id}.${lang}.html`);
  fs.writeFileSync(f, render(e, lang).replace('{{LOGO}}', logo).replace('{{FONTS}}', FONTS).replaceAll('{{SITE}}', 'https://betweentwosuns.co'));
  built.push([e, lang, f]);
}
console.log('built', built.length, 'previews in', path.relative(ROOT, OUT));

// Checkout recovery (K): our own product rows and button from Shopify's abandoned-checkout data, so Shopify's checkout
// section (English button, cropped photo, left-aligned) can be deleted. Documented fields: abandoned_checkout.url and
// abandoned_checkout.line_items (first five: image_url, product_title, variant_title, quantity). Photos keep their shape
// (fixed width, natural height) so a tall bottle is never cut.
// K: abandoned checkout; C: abandoned cart (abandoned_visit, documented: title, image_url, variant_title, quantity, url)
const LQ = { K: { loop: 'abandoned_checkout.line_items', title: 'product_title', rest: 'abandoned_checkout.remaining_products_count' }, C: { loop: 'abandoned_visit.products_added_to_cart', title: 'title', rest: 'abandoned_visit.remaining_cart_products_count' } };
const liquidLines = (t, lang, src = LQ.K) => `<tr><td style="padding:24px ${PAD}px 0"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse">{% for line in ${src.loop} %}<tr><td width="88" valign="middle" style="width:88px;padding:12px 0;{% unless forloop.first %}border-top:1px solid ${C.line};{% endunless %}">{% if line.image_url %}<img src="{{ line.image_url }}" width="72" alt="" style="display:block;width:72px;height:auto;max-height:108px;border:0">{% endif %}</td><td valign="middle" style="padding:12px 0;{% unless forloop.first %}border-top:1px solid ${C.line};{% endunless %}font-family:${t.font};font-size:16px;line-height:1.4;color:${C.ink}"><strong>{{ line.${src.title} }}</strong>{% if line.variant_title != blank %}<br><span style="font-size:14px;color:${C.muted}">{{ line.variant_title }}</span>{% endif %}<br><span style="font-size:14px;color:${C.muted}">${lang === 'ar' ? 'الكمية' : 'Qty'}: <span dir="ltr">{{ line.quantity }}</span></span></td></tr>{% endfor %}{% if ${src.rest} > 0 %}<tr><td colspan="2" style="padding:8px 0 0;font-family:${t.font};font-size:14px;color:${C.muted}">${lang === 'ar' ? 'ومنتجات تانية في سلتك' : 'More in your cart'}: \u2066+{{ ${src.rest} }}\u2069</td></tr>{% endif %}</table></td></tr>`;

// paste files for Shopify Email "Custom Liquid": body only (Shopify's header shows the logo, its footer the address
// and unsubscribe link), ASCII with HTML entities so a text editor can't garble it, brand fonts via Google Fonts
// (Apple Mail loads them; Gmail/Outlook use the fallbacks in each font stack)
{
  const PASTE = path.join(OUT, 'paste'); fs.mkdirSync(PASTE, { recursive: true });
  for (const f of fs.readdirSync(PASTE)) fs.unlinkSync(path.join(PASTE, f));
  const fontsLink = '<link href="https://fonts.googleapis.com/css2?family=Alexandria:wght@400;600;700;800&family=Antonio:wght@700&family=Figtree:wght@400;600;700;800&display=swap" rel="stylesheet"><style>@media (max-width:620px){.bts-fluid{max-width:100%!important;margin:0 0 20px!important}}</style>';
  for (const e of EMAILS) for (const lang of ['en', 'ar']) {
    const html = render(e, lang, true).replaceAll('{{SITE}}', '{{ shop.url }}');
    let body = html.slice(html.indexOf('<table role="presentation" class="bts-wrap"'), html.lastIndexOf('</table></td></tr></table>')) + '</table>';
    // analytics (approved naming): bts_email / email / <id>_v1 / <lang>; discount links carry it inside redirect=
    const utm = `utm_source=bts_email&utm_medium=email&utm_campaign=${e.id.toLowerCase()}_v1&utm_content=${lang}`;
    body = body.replace(/href="(\{\{ shop\.url \}\}[^"]*)"/g, (m, u) => {
      if (u.includes('?redirect=')) return `href="${u}${encodeURIComponent('?' + utm)}"`;
      return `href="${u}${u.includes('?') ? '&amp;' : '?'}${utm.replaceAll('&', '&amp;')}"`;
    });
    body = body.replace(header(), '').replace('style="border-collapse:collapse;width:100%;max-width:600px', 'style="margin:0 auto;border-collapse:collapse;width:100%;max-width:600px');
    if (e.id.startsWith('K')) {
      body = body.replace(/<!--BTS-LINES-->[\s\S]*?<!--\/BTS-LINES-->/g, liquidLines(T[lang], lang)).replaceAll('href="#checkout"', 'href="{{ abandoned_checkout.url }}"');
    }
    if (e.id === 'C1') {
      body = body.replace(/<!--BTS-LINES-->[\s\S]*?<!--\/BTS-LINES-->/g, liquidLines(T[lang], lang, LQ.C)).replaceAll('href="#cart"', 'href="{{ abandoned_visit.url }}"');
    }
    body = body.replace(/<!--\/?BTS-LINES-->/g, '');
    if (lang === 'ar') body = hardenRtl(body);
    const out = `{% comment %} Between Two Suns · ${e.id} ${e.name} · ${lang.toUpperCase()} · paste into a Custom Liquid section. Subject: ${e.copy[lang].subject} · Preview text: ${e.copy[lang].preview}${e.id.startsWith('K') ? ' · Products and buttons come from the abandoned checkout (abandoned_checkout.line_items / .url): delete Shopify’s own checkout section from this email' : e.id === 'C1' ? ' · Products and the button come from the abandoned bag (abandoned_visit.products_added_to_cart / .url): delete Shopify’s own product section from this email' : ''} · Generated by tools/email/build.mjs (edit there). {% endcomment %}\n${fontsLink}\n<div dir="${lang === 'ar' ? 'rtl' : 'ltr'}" lang="${lang}"${lang === 'ar' ? ' style="direction:rtl"' : ''}>\n${body}\n</div>\n`;
    fs.writeFileSync(path.join(PASTE, `${e.id}.${lang}.txt`), [...out].map((ch) => (ch.codePointAt(0) < 128 ? ch : `&#${ch.codePointAt(0)};`)).join(''));
  }
  console.log('paste files in', path.relative(ROOT, PASTE));
}

// copy document: every visible string, EN beside AR, in module order
{
  const SKIP = new Set(['type', 'src', 'href', 'linkHref', 'alt', 'step', 'color', 'size', 'pad', 'inset', 'center', 'ghost', 'rule', 'eyebrowColor', 'code']);
  const leaves = (o, p = '') => (typeof o === 'string' ? [[p, o]] : Array.isArray(o) ? o.flatMap((v, i) => leaves(v, `${p}[${i}]`)) : o && typeof o === 'object' ? Object.entries(o).filter(([k]) => !SKIP.has(k)).flatMap(([k, v]) => leaves(v, p ? `${p}.${k}` : k)) : []);
  const strip = (s) => String(s).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
  let md = '# Lifecycle emails — final copy (EN + AR)\n\nGenerated by `tools/email/build.mjs` from `tools/email/emails.mjs` (edit there). Status: `content/retention/lifecycle-plan.md`.\nDesigns: `review/emails/sheets/`. Paste files: `review/emails/paste/`.\n';
  for (const e of EMAILS) {
    md += `\n## ${e.id} · ${e.name}\n\n${e.when}\n\n| Part | English | Arabic |\n|---|---|---|\n| Subject | ${e.copy.en.subject} | ${e.copy.ar.subject} |\n| Preview | ${e.copy.en.preview} | ${e.copy.ar.preview} |\n`;
    const en = e.modules('en', COPY.en), ar = e.modules('ar', COPY.ar);
    en.forEach((m, i) => {
      if (m.type === 'footer' || m.type === 'support') return;
      const a = Object.fromEntries(leaves(ar[i]));
      for (const [k, v] of leaves(m)) if (strip(v)) md += `| ${m.type} · ${k} | ${strip(v)} | ${strip(a[k] ?? '')} |\n`;
    });
    if (e.variants) { md += `\n**Variants:**\n\n| Variant | English | Arabic |\n|---|---|---|\n`; for (const v of e.variants) md += `| ${v[0]} | ${v[1]} | ${v[2]} |\n`; }
  }
  fs.writeFileSync(path.join(ROOT, 'content/retention/email-copy.md'), md);
  console.log('wrote content/retention/email-copy.md');
}

// screenshots: phone (390 wide, as a mail app shows it) and desktop (email centred in an inbox pane)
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
      await page.goto('file://' + f);
      if (kind === 'desktop') { // the email centred in an inbox pane, with sender and subject above it
        await page.addStyleTag({ content: 'body{background:#EDEEF0!important;padding:24px 0!important} body>table{background:transparent!important} .bts-wrap{background:#fff;border-radius:0 0 12px 12px;box-shadow:0 1px 3px rgba(0,0,0,.12)} #inbox{max-width:600px;margin:0 auto;background:#fff;border-radius:12px 12px 0 0;padding:14px 20px;border-bottom:1px solid #e5e5e5;font:14px/1.5 Arial;color:#333;text-align:left;direction:ltr}' });
        await page.evaluate((subj) => { const d = document.createElement('div'); d.id = 'inbox'; d.innerHTML = '<b>Between Two Suns</b> &lt;hello@betweentwosuns.co&gt;<br><span style="font-size:16px;font-weight:bold" dir="auto"></span>'; d.querySelector('span').textContent = subj; document.body.prepend(d); }, e.copy[lang].subject);
      }
      await page.waitForLoadState('networkidle').catch(() => {});
      await page.waitForTimeout(700);
      await page.screenshot({ path: path.join(SHOTS, `${e.id}.${lang}.${kind}.png`), fullPage: true });
      await page.close();
    }
  }
  await browser.close();
  console.log('screenshots in', path.relative(ROOT, SHOTS));
}
