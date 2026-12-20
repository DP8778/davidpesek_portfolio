// Regression: expanded images must fit desktop and mobile without cropping.
const { spawn } = require('node:child_process');
const assert = require('node:assert/strict');
const path = require('node:path');
(async()=>{
 const {default:c}=await import(process.env.CAPTURE_CHROMIUM_MODULE);
 const server=spawn(process.execPath,[path.join(__dirname,'serve-export.cjs'),'--port','3104']);
 await new Promise((resolve,reject)=>{server.stdout.once('data',resolve);server.once('error',reject)});
 let browser;
 try {
  browser=await require('playwright').chromium.launch({executablePath:await c.executablePath(),args:c.args,headless:true});
  for(const viewport of [{width:1440,height:1000},{width:1366,height:768},{width:390,height:844}]){
   const context=await browser.newContext({viewport});
   const page=await context.newPage();
   for(const slug of ['Projekt-no8','Lens']){
    await page.goto(`http://127.0.0.1:3104/Portfolio/${slug}?lang=cs`,{waitUntil:'networkidle'});
    const buttons=page.getByRole('button',{name:/^Zvětšit:/});
    assert.equal(await buttons.count(),4);
    for(let i=0;i<4;i++){
     await buttons.nth(i).click();
     const dialog=page.getByRole('dialog');await dialog.waitFor();
     await dialog.locator('img').evaluate(img=>img.decode());
     const bounds=await dialog.evaluate(d=>{const r=d.getBoundingClientRect();const img=d.querySelector('img');const ir=img.getBoundingClientRect();return {top:r.top,bottom:r.bottom,left:r.left,right:r.right,height:innerHeight,width:innerWidth,scroll:d.scrollHeight,client:d.clientHeight,imgTop:ir.top,imgBottom:ir.bottom,fit:getComputedStyle(img).objectFit}});
     assert(bounds.top>=0&&bounds.bottom<=bounds.height+1&&bounds.left>=0&&bounds.right<=bounds.width+1,JSON.stringify(bounds));
     assert(bounds.scroll<=bounds.client+1,JSON.stringify(bounds));
     assert(bounds.imgTop>=bounds.top&&bounds.imgBottom<=bounds.bottom+1);
     assert.equal(bounds.fit,'contain');
     await page.keyboard.press('Escape');
     assert.equal(await dialog.count(),0);
     assert(await buttons.nth(i).evaluate(b=>b===document.activeElement));
    }
    console.log(slug,viewport.width+'×'+viewport.height,'4 dialogs fit; Escape and focus restored');
   }
   await context.close();
  }
 }finally{await browser?.close();server.kill('SIGTERM')}
})().catch(e=>{console.error(e);process.exitCode=1});
