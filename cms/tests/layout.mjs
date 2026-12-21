import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
const mode = process.argv[2];
assert.ok(['before','after'].includes(mode));
await mkdir('evidence',{recursive:true});
const browser = await chromium.launch({headless:true});
try {
  for (const viewport of [{width:390,height:844},{width:1280,height:800}]) {
    const page = await browser.newPage({viewport});
    const response = await page.goto('http://127.0.0.1:8080/', {waitUntil:'networkidle'});
    assert.equal(response.status(),200);
    const hero = page.locator('.elementor-element.sintara-demo-hero');
    await hero.waitFor({state:'visible'});
    assert.equal(await hero.locator('.elementor-widget-heading h1').innerText(),'Northline Studio');
    assert.equal(await hero.locator('.elementor-widget-button a').innerText(),'Explore services');
    assert.ok(await page.locator('.elementor-element.sintara-demo-services').count());
    const measure = await hero.evaluate(el => {
      const r = el.getBoundingClientRect();
      return {width:r.width,left:r.left,right:r.right,viewport:innerWidth,scrollWidth:document.documentElement.scrollWidth};
    });
    console.log(JSON.stringify({mode,viewport:viewport.width,...measure}));
    if (viewport.width===390 && mode==='before') {
      assert.ok(measure.right > measure.viewport + 100,'must reproduce real off-screen layout');
    } else {
      assert.ok(measure.left >= -1 && measure.right <= measure.viewport+1,'hero fits viewport');
      assert.ok(measure.scrollWidth <= measure.viewport+1,'no horizontal overflow');
      await hero.locator('.elementor-widget-button a').click();
      assert.equal(new URL(page.url()).hash,'#services');
      await page.evaluate(()=>window.scrollTo(0,0));
    }
    await page.screenshot({path:'evidence/'+mode+'-'+viewport.width+'.png',fullPage:true});
    await page.close();
  }
} finally { await browser.close(); }
