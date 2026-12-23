// real-browser checks of the features and forms
const {chromium}=require('playwright');const A=require('assert');(async()=>{const base=process.argv[2],out=process.argv[3];const b=await chromium.launch();const c=await b.newContext({viewport:{width:1280,height:800}});await c.route(/wa\.me|google|facebook/,r=>r.abort());const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
const msg=async s=>decodeURIComponent((await p.getAttribute(s,'href')).split('text=')[1]);
await p.goto(base+'/preview');await p.fill('#sp-name','مطعم بيت الكباب النجفي');await p.click('[data-pv=type][data-v="2"]');await p.click('[data-pv=color][data-v="2"]');await p.click('[data-pv=font][data-v="1"]');await p.click('[data-pv=wall][data-v="1"]');await p.waitForTimeout(500);
let m=await msg('#sp-send');for(const t of['مطعم بيت الكباب النجفي','نيون فليكس','أحمر','عريض','خشبي'])A(m.includes(t),t);
const fit=await p.evaluate(()=>{const s=document.querySelector('#sp-sign'),q=s.parentNode;return[s.offsetWidth,q.clientWidth]});A(fit[0]<=fit[1],'overflow '+fit);
const st=p.locator('#sp-stage');await st.screenshot({path:out+'/p1.png'});await p.fill('#sp-name','ورد');await p.click('[data-pv=type][data-v="1"]');await p.click('[data-pv=color][data-v="4"]');await p.click('[data-pv=wall][data-v="2"]');await p.click('[data-pv=font][data-v="3"]');await p.waitForTimeout(400);await st.screenshot({path:out+'/p2.png'});await p.click('#sp-light');await p.waitForTimeout(400);await st.screenshot({path:out+'/p3.png'});
await p.fill('#sp-name','<img src=x onerror=alert(1)>');A.equal(await p.locator('#sp-sign img').count(),0);
// direct load == prerendered, then every handler still works
await p.goto(base+'/calculator');A.equal(await p.locator('.calc-row').count(),1);await p.fill('#c-l1','4');await p.fill('#c-h1','٧٠');A((await p.innerText('#c-total')).startsWith('5'),'calc');
await p.goto(base+'/quote');await p.click('[data-send]');A((await p.innerText('.notice')).includes('أكمل'));await p.fill('#q-name','تجربة');await p.selectOption('#q-svc',{index:1});m=await msg('[data-send]');A(m.includes('تجربة'));
await p.goto(base+'/service/lit-signs?p=almasa');A((await p.innerText('.seen')).includes('حلويات'));
await p.goto(base+'/works?s=facades');A.equal(await p.locator('#wgrid .work').count(),5);await p.click('[data-sec=""]');A.equal(await p.locator('#wgrid .work').count(),26);
await p.click('#wgrid .work >> nth=0');await p.waitForURL('**/work/**');await p.click('.pd-main-btn');A(await p.isVisible('#lb'));await p.keyboard.press('Escape');await p.goBack();A((await p.title()).includes('أعمالنا'));
await p.goto(base+'/');await p.click('#light-switch');A(await p.locator('#hero-photo.off').count()==1);
await p.goto(base+'/nope/x');A((await p.innerText('h1')).includes('غير موجودة'));
// menu fits between 1100 and 1240
for(const w of[1100,1180,1280]){await p.setViewportSize({width:w,height:700});await p.goto(base+'/');const o=await p.evaluate(()=>[document.documentElement.scrollWidth-innerWidth,Math.max(...[...document.querySelectorAll('.links a')].map(a=>a.offsetHeight))]);A(o[0]<=0&&o[1]<52,w+' '+o)}
// layout shift + LCP on a phone
const ph=await b.newContext({viewport:{width:390,height:844}});for(const u of['/','/works','/service/lit-signs']){const g=await ph.newPage();await g.goto(base+u);const r=await g.evaluate(()=>new Promise(z=>{let cls=0,l=0;new PerformanceObserver(x=>x.getEntries().forEach(e=>{if(!e.hadRecentInput)cls+=e.value})).observe({type:'layout-shift',buffered:true});new PerformanceObserver(x=>x.getEntries().forEach(e=>l=e.startTime)).observe({type:'largest-contentful-paint',buffered:true});setTimeout(()=>z([cls.toFixed(3),Math.round(l)]),1200)}));console.log(u,'CLS',r[0],'LCP',r[1])}
A.deepEqual(errs,[]);console.log('E2E OK');await b.close()})().catch(e=>{console.error('FAIL',e.message);process.exit(1)})
