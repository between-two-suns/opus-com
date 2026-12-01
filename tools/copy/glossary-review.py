"""Build review/glossary/glossary-55.md: every INCI entry (EN, AR now, AR proposed) from content/inci.json + proposals."""
import json, pathlib
R = pathlib.Path(__file__).resolve().parents[2]
d = json.load(open(R/'content/inci.json'))
en = json.load(open(R/'theme/locales/en.default.json'))['pages']['ingredients']['groups']
ar = json.load(open(R/'theme/locales/ar.json'))['pages']['ingredients']['groups']
PROD = {'daily-reset-cleanser':'Cleanser','clarity-serum':'Serum','daily-barrier-moisturizing-cream':'Cream','daily-defense-sunscreen-spf-50':'Sunscreen'}
SOFT = 'عشان يحافظ على نعومة البشرة'
# handle -> dict(ar=..., en=..., why=...)
P = {
 'allantoin': dict(ar='مكوّن بيحافظ على نعومة البشرة، وبيُستخدم كتير في التركيبات اللي بتهدّي البشرة.', why='"مكيّف" reads like an air conditioner'),
 'aloe-barbadensis-leaf-extract': dict(ar='مستخلص من ورق الصبار، بيُستخدم '+SOFT+'.', why='"تكييف البشرة" reads like air conditioning'),
 'c12-15-alkyl-benzoate': dict(ar='مادة مطرّية خفيفة بتساعد فلاتر الشمس تتوزّع بالتساوي.', why='"مليّنة" also means laxative'),
 'caprylic-capric-triglyceride': dict(ar='مادة مطرّية خفيفة معمولة من أحماض دهنية وجلسرين.', why='"مليّنة" also means laxative'),
 'carbomer': dict(ar='مادة بتحوّل التركيبة لجل، وبتدّي الكريم قوامه.', why='"مكوّنة للجل" is a literal translation'),
 'cetearyl-alcohol': dict(en='Fatty alcohol (not a drying alcohol) that softens and stabilizes the cream.', why='EN: one spelling (US) across the site'),
 'disodium-edta': dict(ar='بيرتبط بالمعادن اللي بتكون في المية بكميات صغيرة، عشان التركيبة تفضل ثابتة.', why='"المعادن البسيطة" is unclear'),
 'edta': dict(ar='بيرتبط بالمعادن اللي بتكون في المية بكميات صغيرة، عشان التركيبة تفضل ثابتة.', why='"المعادن البسيطة" is unclear'),
 'ethylhexylglycerin': dict(ar='مادة بتحافظ على نعومة البشرة، وكمان بتدعم المادة الحافظة في التركيبة.', why='"مكيّفة" and "نظام الحفظ" are literal'),
 'glycyrrhiza-glabra-root-extract': dict(ar='مستخلص من جذر العرقسوس، بيُستخدم '+SOFT+'.', why='"تكييف البشرة" reads like air conditioning'),
 'isohexadecane': dict(ar='مادة مطرّية خفيفة، وبتنتشر بسرعة على البشرة.', why='"مليّنة" also means laxative'),
 'niacinamide': dict(ar='فيتامين B3. مكوّن بيعمل أكتر من حاجة، وبيُستخدم لتوازن الدهون وعشان لون البشرة يبان موحّد أكتر.', why='"لون بشرة يبان متجانس" is awkward; the site says "موحّد"'),
 'peg-7-glyceryl-cocoate': dict(ar='مادة مطرّية مشتقة من جوز الهند، بتُستخدم في الغسولات.', why='"مليّنة" also means laxative'),
 'phytosphingosine': dict(ar='مكوّن دهني قريب من السيراميدات، وبيدخل في تكوينها.', why='"وحدة بناء دهنية" is a literal translation'),
 'polyquaternium-10': dict(ar='بوليمر بيسيب البشرة ناعمة بعد الشطف.', why='"مكيّف" reads like an air conditioner'),
 'sodium-hyaluronate': dict(ar='الشكل الملحي من الهيالورونيك أسيد. مادة مرطّبة بتمسك المية عشان ترطّب البشرة.', why='"الصورة الملحية" is a literal translation'),
 'sodium-pca': dict(ar='مادة مرطّبة، ومن مكوّنات الترطيب الطبيعية في البشرة.', why='"عامل الترطيب الطبيعي" is a literal translation'),
 'tranexamic-acid': dict(ar='بيُستخدم في التركيبات التجميلية اللي بتستهدف مظهر البقع الداكنة ولون البشرة غير الموحّد.', why='"شكل" → "مظهر" (appearance); the site says "موحّد"'),
 'xanthan-gum': dict(en='Gum made by fermentation that thickens and stabilizes.', why='EN: one spelling (US) across the site'),
 'zinc-pca': dict(ar='ملح الزنك من حمض PCA، وPCA من مكوّنات الترطيب الطبيعية في البشرة. بيُستخدم في التركيبات اللي بتوازن الدهون.',
                  en="Zinc salt of PCA (PCA is part of skin's natural moisturizing factor). Used in oil-balancing formulas.",
                  why='accuracy: PCA, not zinc PCA, is the part of skin’s moisturizing factor'),
}
G = {'cleansing':'منظّف','emollient':'مطرّي','conditioning':'منعّم للبشرة','uv_filter':'فلتر حماية من الشمس','chelating':'مثبّت للتركيبة','texture':'مُحسّن للقوام'}
GWHY = {'emollient':'"مليّن" also means laxative','conditioning':'"مكيّف" reads like an air conditioner (the site uses تكييف for AC)',
        'cleansing':'shorter, plainer','uv_filter':'shorter, plainer','chelating':'"مخلِّب" is lab language','texture':'"عامل قوام" is literal'}
missing = set(P) - {e['handle'] for e in d['entries']}
assert not missing, missing
L = ['# Ingredient glossary: all 55 entries (EN + AR)', '',
 'The A–Z list on the Ingredients page; each name in a product’s ingredient list links here.',
 'The Arabic was already moved to Egyptian voice earlier (DECISIONS 300). This pass fixes the words that still read wrong. Facts are unchanged.', '',
 f'**{sum(1 for e in d["entries"] if e["handle"] in P)} entries changed, {55-sum(1 for e in d["entries"] if e["handle"] in P)} kept as they are.** Biggest fixes:',
 '- "مليّن / مادة مليّنة" (emollient) also means *laxative* in Egyptian Arabic → "مطرّي".',
 '- "مكيّف للبشرة / تكييف البشرة" (conditioning) reads like *air conditioning*, and the site uses تكييف for AC → "منعّم للبشرة" / "بيحافظ على نعومة البشرة".',
 '- Literal translations ("عامل الترطيب الطبيعي", "الصورة الملحية", "وحدة بناء دهنية") rewritten.',
 '- Zinc PCA: wording fixed so it doesn’t say zinc is part of the skin’s own moisture (EN + AR).', '',
 'Note: these are store data, so the changes also show on Version 1.1. The 9 short key-ingredient lines that repeat the same text (Zinc PCA, Niacinamide, Tranexamic acid, Hyaluronic acid) get the same fix.', '',
 '## Function labels (15)', '', '| EN | AR now | AR new |', '|---|---|---|']
for k in d['groups']:
    L.append(f"| {en[k]} | {ar[k]} | {('**'+G[k]+'**') if k in G else '✓ keep'} |")
L += ['', 'Why: ' + '; '.join(f'{en[k]}: {v}' for k,v in GWHY.items()), '', '## The 55 ingredients (A–Z, as on the site)', '']
for i,e in enumerate(sorted(d['entries'], key=lambda e:e['inci'].lower()),1):
    p = P.get(e['handle'],{})
    prods = ' · '.join(PROD[x] for x in e['products'])
    L.append(f"### {i}. {e['inci']}")
    L.append(f"{e['name']['en']} · {e['name']['ar']}  ")
    L.append(f"*{en[e['group']]} · in: {prods}*")
    L.append('')
    if 'en' in p:
        L.append(f"- EN now: {e['description']['en']}"); L.append(f"- **EN new: {p['en']}**")
    else:
        L.append(f"- EN: {e['description']['en']}")
    L.append(f"- AR now: {e['description']['ar']}")
    if 'ar' in p: L.append(f"- **AR new: {p['ar']}**")
    L.append(f"- {'Why: '+p['why'] if p else '✓ keep'}")
    L.append('')
(R/'review/glossary/glossary-55.md').write_text('\n'.join(L))
json.dump({'entries':P,'groups':G}, open(R/'review/glossary/proposals.json','w'), ensure_ascii=False, indent=1)
print(len(L), 'lines;', len(P), 'entries changed')
