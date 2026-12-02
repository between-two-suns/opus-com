"""Owner's final glossary brief (DECISIONS 422). Writes a backup of the current store copy, applies the approved
EN/AR text to content/inci.json and writes review/glossary/changes.json (old -> new, used for the Shopify update)."""
import json, pathlib, re
R = pathlib.Path(__file__).resolve().parents[2]
inci = json.load(open(R/'content/inci.json'))
ar_loc = json.load(open(R/'theme/locales/ar.json'))['pages']['ingredients']['groups']
A = '’'
F = {  # handle: dict(en=..., ar=..., name_ar=...)
 'allantoin': dict(en='A skin-conditioning ingredient commonly used in soothing skincare formulas.', ar='مكوّن بيُستخدم في تركيبات العناية بالبشرة للمساعدة على تهدئتها.'),
 'aloe-barbadensis-leaf-extract': dict(name_ar='مستخلص أوراق الألوفيرا', en='Aloe vera leaf extract, commonly used in hydrating and soothing skincare formulas.', ar='مستخلص من أوراق الألوفيرا، بيُستخدم في التركيبات اللي بتساعد على ترطيب البشرة وتهدئتها.'),
 'aqua': dict(en='Water forms the base of many skincare formulas and acts as a solvent for water-soluble ingredients.', ar='المية هي أساس تركيبات كتير من منتجات العناية بالبشرة، وبتعمل كمذيب للمكوّنات القابلة للذوبان فيها.'),
 'bisabolol': dict(en='An ingredient naturally found in chamomile, commonly used in soothing skincare formulas.', ar='مكوّن موجود طبيعيًا في البابونج، وبيُستخدم في تركيبات العناية بالبشرة اللي بتساعد على تهدئتها.'),
 'c12-15-alkyl-benzoate': dict(en='A lightweight emollient that helps UV filters spread evenly and contributes to a smooth finish.', ar='مادة مطرّية خفيفة بتساعد فلاتر الأشعة فوق البنفسجية تتوزّع بالتساوي، وبتدّي التركيبة ملمس ناعم.'),
 'caprylic-capric-triglyceride': dict(ar='مادة مطرّية خفيفة معمولة من أحماض دهنية وجلسرين.'),
 'carbomer': dict(en='A thickening ingredient that helps give the cream its texture and consistency.', ar='مكوّن بيساعد على تكثيف التركيبة، وبيدّي الكريم قوامه.'),
 'cetearyl-alcohol': dict(en='A fatty alcohol, different from drying alcohols, that helps soften the skin and stabilize the formula.', ar='كحول دهني مختلف عن الكحولات اللي ممكن تنشّف البشرة. بيساعد على تنعيم البشرة وثبات التركيبة.'),
 'disodium-edta': dict(en='Binds trace metal ions to help maintain formula stability.', ar='بيرتبط بأيونات المعادن الموجودة بكميات صغيرة، وبيساعد على ثبات التركيبة.'),
 'edta': dict(en='Binds trace metal ions to help maintain formula stability.', ar='بيرتبط بأيونات المعادن الموجودة بكميات صغيرة، وبيساعد على ثبات التركيبة.'),
 'ethylhexylglycerin': dict(en=f'A skin-conditioning ingredient that also helps support the formula{A}s preservative system.', ar='مكوّن للعناية بالبشرة، وكمان بيساعد على تعزيز فعالية المواد الحافظة في التركيبة.'),
 'glycerin': dict(en=f'A humectant that attracts and helps retain water in the skin{A}s outer layer.', ar='مكوّن مرطّب بيجذب المية وبيساعد البشرة تحتفظ بيها.'),
 'glycyrrhiza-glabra-root-extract': dict(name_ar='مستخلص جذور العرقسوس', en='Licorice root extract, commonly used in soothing skincare formulas.', ar='مستخلص من جذور العرقسوس، بيُستخدم في التركيبات اللي بتساعد على تهدئة البشرة.'),
 'isohexadecane': dict(ar='مادة مطرّية خفيفة، وبتنتشر بسرعة على البشرة.'),
 'niacinamide': dict(en='Vitamin B3. A versatile skincare ingredient that helps balance excess oil, improve the appearance of uneven skin tone and support the skin barrier.', ar='فيتامين B3. مكوّن متعدد الفوايد، بيساعد على توازن الدهون الزايدة، وتحسين مظهر لون البشرة غير الموحّد، ودعم حاجز البشرة.'),
 'peg-120-methyl-glucose-dioleate': dict(en='A thickening ingredient that helps give the cleanser its gel texture.', ar='مكوّن بيساعد على تكثيف الغسول ويدّيه قوام الجل.'),
 'peg-7-glyceryl-cocoate': dict(ar='مادة مطرّية مشتقة من جوز الهند، بتُستخدم في الغسولات.'),
 'phenoxyethanol': dict(en='A preservative that helps protect the formula against microbial growth.', ar='مادة حافظة بتساعد على حماية التركيبة من نمو الميكروبات.'),
 'phytosphingosine': dict(en='A lipid component naturally found in the skin and involved in the structure of certain ceramides.', ar='مكوّن دهني موجود طبيعيًا في البشرة، وبيدخل في تكوين بعض أنواع السيراميدات.'),
 'polyquaternium-10': dict(ar='بوليمر بيساعد البشرة تحتفظ بملمس ناعم بعد الشطف.'),
 'sodium-hyaluronate': dict(en='A salt form of hyaluronic acid that attracts and retains water to help keep the skin hydrated.', ar='شكل من أملاح الهيالورونيك أسيد، بيجذب المية وبيساعد البشرة تحتفظ بالترطيب.'),
 'sodium-pca': dict(en=f'A humectant associated with the skin{A}s natural moisturizing factor (NMF), helping the skin retain water.', ar='مكوّن مرطّب مرتبط بالمواد الموجودة طبيعيًا في البشرة واللي بتساعدها تحتفظ بالمية.'),
 'squalane': dict(en=f'A stable form of squalene, a lipid naturally found in the skin{A}s oils. Used as an emollient to help soften the skin.', ar='شكل ثابت من السكوالين، وهو من الدهون الموجودة طبيعيًا في زيوت البشرة. بيُستخدم كمادة مطرّية بتساعد على تنعيم البشرة.'),
 'tocopheryl-acetate': dict(en='A stable form of vitamin E commonly used in skin-conditioning formulas.', ar='شكل ثابت من فيتامين E، بيُستخدم في تركيبات العناية بالبشرة.'),
 'tranexamic-acid': dict(en='Used in skincare formulas to help improve the appearance of dark spots and uneven skin tone.', ar='بيُستخدم في تركيبات العناية بالبشرة للمساعدة على تحسين مظهر التصبغات ولون البشرة غير الموحّد.'),
 'xanthan-gum': dict(en='Gum made by fermentation that thickens and stabilizes.'),
 'zinc-pca': dict(en=f'A zinc salt of PCA. PCA is part of the skin{A}s natural moisturizing factor, while Zinc PCA is commonly used in formulas that help balance excess oil.', ar='مركّب من الزنك وPCA. مادة PCA من المواد الموجودة طبيعيًا في البشرة واللي بتساعدها تحتفظ بالترطيب، أما زنك PCA فبيُستخدم في التركيبات اللي بتساعد على توازن الدهون الزايدة.'),
 'bis-ethylhexyloxyphenol-methoxyphenyl-triazine': dict(en='A broad-spectrum UV filter that absorbs both UVA and UVB radiation.', ar='فلتر واسع الطيف بيمتص الأشعة فوق البنفسجية UVA وUVB.'),
 'ethylhexyl-methoxycinnamate': dict(en='A UV filter that primarily absorbs UVB radiation.', ar='فلتر للأشعة فوق البنفسجية بيمتص بشكل أساسي أشعة UVB.'),
 'ethylhexyl-salicylate': dict(en='A UV filter that primarily absorbs UVB radiation.', ar='فلتر للأشعة فوق البنفسجية بيمتص بشكل أساسي أشعة UVB.'),
}
CER = dict(en=f'One of the lipids naturally found in the skin{A}s outer layer, where ceramides play an important role in the skin barrier.', ar='واحد من الدهون الموجودة طبيعيًا في الطبقة الخارجية من البشرة، والسيراميدات ليها دور مهم في دعم حاجز البشرة.')
for h in ('ceramide-ap','ceramide-eop','ceramide-np'): F[h] = dict(CER)
TRANS = [('غلوكو','جلوكو'),('غليكول','جليكول'),('مكونات','مكوّنات')]
# The 9 key-ingredient lines (bts_ingredient.role): current store text (backup) and the approved short lines.
KEY = {
 'zinc-pca': dict(id='gid://shopify/Metaobject/326932660482', en_old="Zinc salt of PCA, a component of skin's natural moisturizing factor. Used in oil-balancing formulas.", ar_old='ملح زنك من حمض PCA، وده من مكونات عامل الترطيب الطبيعي في البشرة. بيُستخدم في التركيبات اللي بتوازن الدهون.',
   en='Commonly used in formulas that help balance excess oil.', ar='بيُستخدم في التركيبات اللي بتساعد على توازن الدهون الزايدة.'),
 'centella-asiatica': dict(id='gid://shopify/Metaobject/326932693250', en_old='Plant extract (gotu kola) traditionally used in soothing skincare.', ar_old='مستخلص نباتي (جوتو كولا) بيُستخدم من زمان في منتجات العناية اللي بتهدّي البشرة.'),
 'panthenol': dict(id='gid://shopify/Metaobject/326932726018', en_old='Pro-vitamin B5. A humectant that helps skin hold on to water.', ar_old='بروفيتامين B5. مادة مرطّبة بتساعد البشرة تحتفظ بالمية.'),
 'niacinamide': dict(id='gid://shopify/Metaobject/326932758786', en_old='Vitamin B3. A multitasking ingredient used for oil balance and more even-looking tone.', ar_old='فيتامين B3. مكوّن بيعمل أكتر من حاجة، وبيُستخدم لتوازن الدهون ولون بشرة يبان متجانس أكتر.',
   en='Vitamin B3. Helps balance excess oil, improve the appearance of uneven skin tone and support the skin barrier.', ar='فيتامين B3. بيساعد على توازن الدهون الزايدة، وتحسين مظهر لون البشرة غير الموحّد، ودعم حاجز البشرة.'),
 'tranexamic-acid': dict(id='gid://shopify/Metaobject/326932791554', en_old='Used in cosmetic formulas targeting the appearance of dark spots and uneven tone.', ar_old='بيُستخدم في التركيبات التجميلية اللي بتستهدف شكل البقع الداكنة ولون البشرة غير المتجانس.',
   en='Helps improve the appearance of dark spots and uneven skin tone.', ar='بيساعد على تحسين مظهر التصبغات ولون البشرة غير الموحّد.'),
 'sodium-hyaluronate': dict(id='gid://shopify/Metaobject/326932824322', en_old='Salt form of hyaluronic acid. A humectant that binds water for hydration.', ar_old='الصورة الملحية من الهيالورونيك أسيد. مادة مرطّبة بتمسك المية عشان ترطّب البشرة.',
   en='Attracts and helps retain water for skin hydration.', ar='بيجذب المية وبيساعد البشرة تحتفظ بالترطيب.'),
 'ceramides': dict(id='gid://shopify/Metaobject/326932857090', en_old="Lipids naturally found in skin's outer layer; a core part of the skin barrier.", ar_old='دهون موجودة طبيعيًا في الطبقة الخارجية من البشرة، وجزء أساسي من حاجز البشرة.'),
 'bisabolol': dict(id='gid://shopify/Metaobject/326932889858', en_old='A component of chamomile, used in comforting formulas.', ar_old='من مكونات البابونج، وبيُستخدم في التركيبات اللي بتريّح البشرة.',
   en='An ingredient naturally found in chamomile, commonly used in soothing skincare formulas.', ar='مكوّن موجود طبيعيًا في البابونج، وبيُستخدم في تركيبات العناية بالبشرة اللي بتساعد على تهدئتها.'),
 'uv-filters': dict(id='gid://shopify/Metaobject/326932922626', en_old='The sunscreen filters that provide broad-spectrum UVA/UVB protection.', ar_old='فلاتر الحماية من الشمس اللي بتدّي حماية واسعة من أشعة UVA وUVB.'),
}
LABELS = {'cleansing':'منظّف','humectant':'مرطّب جاذب للماء','emollient':'مطرّي','conditioning':'للعناية بالبشرة','chelating':'عامل رابط للمعادن','texture':'محسّن للقوام'}

backup = {'date':'2026-12-01','note':'Store copy before DECISIONS 422 (bts_inci, bts_ingredient.role, AR function labels).',
          'inci':[{k:e[k] for k in ('handle','inci','name','group','description')} for e in inci['entries']],
          'key_roles':{h:{'id':v['id'],'en':v['en_old'],'ar':v['ar_old']} for h,v in KEY.items()},
          'labels_ar':ar_loc}
bp = R/'review/glossary/backup-2026-12-01.json'
if not bp.exists(): json.dump(backup, open(bp,'w'), ensure_ascii=False, indent=1)
changes = []
assert not set(F) - {e['handle'] for e in inci['entries']}
for e in inci['entries']:
    f = F.get(e['handle'], {})
    new = dict(en=f.get('en', e['description']['en']), ar=f.get('ar', e['description']['ar']), name_ar=f.get('name_ar', e['name']['ar']))
    for o,n in TRANS: new['ar'] = new['ar'].replace(o,n); new['name_ar'] = new['name_ar'].replace(o,n)
    old = dict(en=e['description']['en'], ar=e['description']['ar'], name_ar=e['name']['ar'])
    diff = {k:(old[k],new[k]) for k in new if old[k]!=new[k]}
    if diff: changes.append({'handle':e['handle'], **diff})
    e['description']['en'], e['description']['ar'], e['name']['ar'] = new['en'], new['ar'], new['name_ar']
json.dump(inci, open(R/'content/inci.json','w'), ensure_ascii=False, indent=1)
json.dump({'inci':changes,'key':{h:v for h,v in KEY.items() if 'en' in v},'labels':LABELS}, open(R/'review/glossary/changes.json','w'), ensure_ascii=False, indent=1)
print(len(changes),'INCI entries changed;', sum('en' in c for c in changes),'EN,', sum('ar' in c for c in changes),'AR,', sum('name_ar' in c for c in changes),'AR names')
