const {chromium}=require('playwright');const fs=require('fs');
const CSS='.toast,[data-demo],.demo,.lk-demo{display:none!important}';
module.exports=async function(opts={}){
const b=await chromium.launch();const p=await b.newPage({viewport:{width:opts.w||1280,height:opts.h||800},deviceScaleFactor:opts.dpr||1});
const html=fs.readFileSync(process.env.UI_HTML||'ui-reference.html');
await p.route('https://test.local/**',r=>r.fulfill({body:html,contentType:'text/html'}));
await p.goto('https://test.local/index.html');await p.waitForTimeout(1200);
await p.addStyleTag({content:CSS});
if(!opts.nosign){await p.click('[data-swu="0"]');await p.waitForTimeout(400);
await p.keyboard.type('123');await p.keyboard.press('Enter');await p.waitForTimeout(800);}
if(process.env.MODE)await p.evaluate(m=>document.documentElement.dataset.mode=m,process.env.MODE);await p.waitForTimeout(200);
p.hideDemo=async()=>{for(const f of p.frames()){try{await f.addStyleTag({content:CSS})}catch(e){}}if(process.env.MODE)await p.evaluate(m=>document.documentElement.dataset.mode=m,process.env.MODE);await p.waitForTimeout(300);};
return {b,p};}
