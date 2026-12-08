import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import chromium from '@sparticuz/chromium';
import { chromium as pw } from 'playwright-core';

const server = spawn(process.execPath, ['node_modules/vite/bin/vite.js', 'preview', '--port', '4173', '--strictPort'], {stdio:'inherit'});
const root='http://localhost:4173';
let browser;
let checks=0;
const check=(value, label)=>{assert.ok(value,label);checks++;console.log('PASS '+label);};
try {
  for(let i=0;i<30;i++) {
    try{if((await fetch(root)).ok) break;}catch{}
    await new Promise(r=>setTimeout(r,250));
  }
  browser=await pw.launch({executablePath:await chromium.executablePath(),args:chromium.args,headless:true});
  for(const width of [320,390,768,1024,1440]){
    const p=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce',deviceScaleFactor:1});
    const exceptions=[];
    p.on('pageerror',e=>exceptions.push(e.message));
    await p.route('**/*',route=>route.request().url().startsWith(root)?route.continue():route.abort());
    await p.goto(root,{waitUntil:'networkidle'});
    check((await p.locator('h1').textContent()).includes('Rauković'),width+' heading');
    check(await p.evaluate(()=>document.documentElement.scrollWidth===innerWidth),width+' no page overflow');
    check(await p.locator('.coach-hero-photo img').evaluate(i=>i.complete&&i.naturalWidth>0),width+' hero photo');
    const cta=await p.locator('.coach-hero-actions').boundingBox();
    check(cta.y+cta.height<=800,width+' first-screen actions');
    for(const id of ['hero','about','tactics','experience','licenses','competencies','gallery','contact'])check(await p.locator('#'+id).count()===1,width+' section '+id);
    check(await p.locator('.coach-clubs img').evaluateAll(imgs=>imgs.every(i=>i.complete&&i.naturalWidth>0)),width+' all crests');
    if(width===390||width===1440){
      const snap=await p.screenshot({type:'jpeg',quality:29,clip:{x:0,y:0,width,height:720}});
      const s=snap.toString('base64');for(let i=0;i<s.length;i+=2800)console.log('CAPTURE '+width+' '+String(i).padStart(7,'0')+' '+s.slice(i,i+2800));
    }
    if(width<1021){
      const m=p.getByRole('button',{name:'Meni',exact:true});
      await m.click();check(await m.getAttribute('aria-expanded')==='true',width+' menu opens');
      await p.keyboard.press('Escape');check(await m.evaluate(e=>document.activeElement===e)&&await m.getAttribute('aria-expanded')==='false',width+' menu Escape');
      await m.click();await p.locator('#coach-mobile-nav').getByRole('link',{name:'Taktika'}).click();
    }else await p.locator('.coach-desktop-nav').getByRole('link',{name:'Taktika'}).click();
    check(new URL(p.url()).hash==='#tactics',width+' tactics anchor');
    for(const b of await p.locator('.formation-pill').all()){
      await b.click();check(await b.getAttribute('aria-pressed')==='true',width+' each formation');
    }
    for(const b of await p.locator('.phase-pill').all()){
      await b.click();check(await b.getAttribute('aria-pressed')==='true',width+' each tactics phase');
    }
    const player=p.locator('#tactics button[aria-label]').first();
    await player.focus();await p.keyboard.press('Enter');check(await player.getAttribute('aria-pressed')==='true',width+' keyboard player selection');
    const g=p.locator('.gallery-trigger').first();
    await g.click();const dialog=p.locator('.coach-lightbox');
    check(await dialog.isVisible(),width+' gallery opens');
    const before=await dialog.locator('img').getAttribute('src');
    await p.keyboard.press('ArrowRight');check(await dialog.locator('img').getAttribute('src')!==before,width+' gallery next key');
    await dialog.getByRole('button',{name:'Prethodna fotografija'}).click();check(await dialog.locator('img').getAttribute('src')===before,width+' gallery previous touch/click');
    await p.keyboard.press('Escape');await dialog.waitFor({state:'hidden'});check(await g.evaluate(e=>document.activeElement===e),width+' gallery focus returns');
    const cv=p.locator('.coach-hero-actions button');
    await cv.click();check(await p.locator('.coach-cv-dialog').isVisible(),width+' CV opens');
    await p.keyboard.press('Escape');await p.locator('.coach-cv-dialog').waitFor({state:'detached'});check(await cv.evaluate(e=>document.activeElement===e),width+' CV focus returns');
    await p.getByRole('button',{name:'Pripremite nacrt'}).click();
    check(await p.locator('.coach-inquiry :invalid').count()>0,width+' blank form rejected');
    await p.locator('input[name=name]').fill('QA Test');
    await p.locator('input[name=email]').fill('qa@example.test');
    await p.locator('input[name=subject]').fill('Tema & provera');
    await p.locator('textarea[name=message]').fill('Provera: čćž & plus+');
    await p.getByRole('button',{name:'Pripremite nacrt'}).click();
    const draft=await p.getByRole('link',{name:'Otvorite nacrt u e-pošti'}).getAttribute('href');
    check(draft.startsWith('mailto:')&&draft.includes('Tema%20%26')&&draft.includes('%2B'),width+' encoded draft');
    check((await p.locator('.coach-contact-status').textContent()).includes('poruka još nije poslata')||(await p.locator('.coach-contact-status').textContent()).includes('Poruka još nije poslata'),width+' no fake success');
    await p.locator('textarea[name=message]').fill('Izmena');
    check(await p.getByRole('link',{name:'Otvorite nacrt u e-pošti'}).count()===0,width+' stale draft cleared');
    await p.getByRole('button',{name:'Switch to English'}).click();
    check(await p.locator('html').getAttribute('lang')==='en'&&await p.getByRole('button',{name:'Prepare draft'}).count()===1,width+' English and language metadata');
    check(exceptions.length===0,width+' no page exceptions: '+exceptions.join(', '));
    await p.close();
  }
  console.log('SMOKE_TOTAL='+checks);
} finally {await browser?.close();server.kill();}
