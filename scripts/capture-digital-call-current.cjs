// Run against an isolated current checkout; no production data is changed.
const { spawn } = require('node:child_process');
const path = require('node:path');
const fs = require('node:fs/promises');
const source = process.env.DIGITAL_CALL_REPO;
if (!source || !process.env.CAPTURE_CHROMIUM_MODULE) throw Error('Set DIGITAL_CALL_REPO and CAPTURE_CHROMIUM_MODULE');
const proc = spawn(process.execPath, [path.join(source,'node_modules/next/dist/bin/next'),'dev','--port','3103','--hostname','127.0.0.1'], {cwd:source,stdio:['ignore','pipe','pipe']});
let started=false;
proc.stderr.on('data',d=>process.stderr.write(d));
proc.stdout.on('data',async data=>{
 process.stdout.write(data);
 if(started || !data.toString().includes('Ready')) return;
 started=true;
 let browser;
 try {
  const {default:c}=await import(process.env.CAPTURE_CHROMIUM_MODULE);
  browser=await require('playwright').chromium.launch({executablePath:await c.executablePath(),args:c.args,headless:true});
  const page=await browser.newPage({viewport:{width:1440,height:1000},timezoneId:'Europe/Prague',locale:'cs-CZ',reducedMotion:'reduce'});
  await page.addInitScript(()=>{localStorage.setItem('digital-call-theme','light');localStorage.setItem('digital-call-typeface','poppins')});
  await page.goto('http://127.0.0.1:3103',{waitUntil:'networkidle'});
  await page.evaluate(() => document.fonts.ready);
  await page.addStyleTag({ content: 'nextjs-portal { display: none !important; }' });
  const dest=path.join(__dirname,'../public/digital-call/2026-12');
  await fs.mkdir(dest,{recursive:true});
  const sharp=require('sharp');
  const capture=async name=>{if(name!=='detail') await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));await sharp(await page.screenshot({animations:'disabled'})).webp({quality:92}).toFile(path.join(dest,name+'.webp'));console.log('Captured',name)};
  await capture('queue');
  await page.locator('.queue-timeline-row').filter({hasText:'Anna Novotná'}).click();
  await page.getByRole('dialog').waitFor();
  await capture('detail');
  await page.keyboard.press('Escape');
  await page.getByRole('button',{name:'Proces',exact:true}).click();
  await capture('process');
  await page.getByRole('button',{name:'Nové kontakty',exact:true}).click();
  await capture('new-contacts');
 } catch(e){ console.error(e);process.exitCode=1; }
 finally {await browser?.close();proc.kill('SIGTERM');setTimeout(()=>process.exit(process.exitCode||0),1000)}
});
