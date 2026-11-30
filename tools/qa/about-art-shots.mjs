import { chromium } from 'playwright';
const B='http://localhost:4321', O=process.env.O||'/home/user/opus-com/review/about-art';
const CSS='*{animation-duration:0s!important;animation-delay:0s!important;transition:none!important} [data-r]{opacity:1!important;transform:none!important} .w{opacity:1!important} .dock,[data-preview-badge]{visibility:hidden!important} .site-header-wrap,.shopify-section-group-header-group{position:static!important}';
const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium'});
for (const [tag,vp] of [['phone',{width:390,height:844,isMobile:true,hasTouch:true,deviceScaleFactor:2}],['laptop',{width:1440,height:900,deviceScaleFactor:1}]]) {
  const {width,height,...rest}=vp; const ctx=await b.newContext({viewport:{width,height},...rest});
  await ctx.addInitScript(()=>{try{localStorage.setItem('bts:welcome','seen')}catch(e){}});
  const p=await ctx.newPage();
  for (const loc of ['','/ar']) for (const bg of (process.env.BGS||'mint').split(',')) for (const mk of (process.env.MARKS||'icon').split(',')) {
    await p.goto(B+loc+'/pages/about?view=about13',{waitUntil:'networkidle'}); await p.addStyleTag({content:CSS});
    await p.evaluate(([bg,mk])=>{const c=document.querySelector('.ab8__card'); c?.setAttribute('data-bg',bg.split(':')[0]); document.querySelector('.ab8__hero')?.setAttribute('data-hl',bg.split(':')[1]||'green'); if(mk==='none') c?.querySelector('.ab8__logo')?.remove(); else c?.setAttribute('data-mark-c',mk);},[bg,mk]);
    const h=await p.$('.ab8__hero'); await h.scrollIntoViewIfNeeded(); await p.waitForTimeout(900);
    const box=await h.evaluate(e=>{const r=e.getBoundingClientRect();return {y:r.top+scrollY-30,h:r.height+60};});
    await p.screenshot({path:`${O}/${tag}-${loc?'ar':'en'}-${bg.replace(':','-')}-${mk}.png`,fullPage:true,clip:{x:0,y:box.y,width,height:box.h}});
  }
  await ctx.close();
}
await b.close();
