import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
const mode = process.argv[2];
assert.ok(['before','after'].includes(mode));
await mkdir('evidence',{recursive:true});
const browser = await chromium.launch({headless:true});
try {
  for (const viewport of [{width:390,height:844},{width:1280,height:800}]) {
    const page = await browser.newPage({viewport});
    page.on('pageerror', error => console.error('Browser error:', error.message));
    const response = await page.goto('http://127.0.0.1:8080/', {waitUntil:'networkidle'});
    assert.equal(response.status(),200);
    const hero = page.locator('.elementor-element.sintara-demo-hero');
    try {
      await hero.waitFor({state:'visible',timeout:10000});
    } catch (error) {
      await writeFile('evidence/'+mode+'-'+viewport.width+'-failure.html', await page.content());
      await page.screenshot({path:'evidence/'+mode+'-'+viewport.width+'-failure.png',fullPage:true});
      console.error('Elementor elements:',await page.locator('[data-element_type]').evaluateAll(els=>els.map(e=>({type:e.getAttribute('data-element_type'),id:e.getAttribute('data-id'),class:e.className}))));
      throw error;
    }
    await page.screenshot({path:'evidence/'+mode+'-'+viewport.width+'.png',fullPage:true});
    await writeFile('evidence/'+mode+'-'+viewport.width+'.html', await page.content());
    assert.equal(await page.locator('#sintara-layout-demo-css').getAttribute('data-repair'), mode, 'correct CSS mode actually loaded');
    assert.equal(await hero.locator('.elementor-widget-heading h1').innerText(),'Northline Studio');
    assert.equal(await hero.locator('.elementor-widget-button a').innerText(),'Explore services');
    assert.equal(await page.locator('.elementor-element.sintara-demo-services#services').count(),1);
    const content = hero.locator('.elementor-widget-text-editor p').first();
    await content.waitFor({state:'visible'});
    assert.match(await content.innerText(), /Web design and digital operations/);
    const measure = await content.evaluate(el => {
      const r = el.getBoundingClientRect();
      const css = getComputedStyle(el);
      return {width:r.width,left:r.left,right:r.right,viewport:innerWidth,scrollWidth:document.documentElement.scrollWidth,cssWidth:css.width,minWidth:css.minWidth,maxWidth:css.maxWidth,flexShrink:css.flexShrink,display:css.display,whiteSpace:css.whiteSpace,clientWidth:el.clientWidth,contentScrollWidth:el.scrollWidth};
    });
    const result = {mode,viewport:viewport.width,...measure};
    console.log(JSON.stringify(result));
    await writeFile('evidence/'+mode+'-'+viewport.width+'.json',JSON.stringify(result,null,2));
    if (viewport.width===390 && mode==='before') {
      assert.ok(measure.right > measure.viewport + 100 && measure.width >= 950,'must reproduce real off-screen layout');
    } else {
      assert.ok(measure.left >= -1 && measure.right <= measure.viewport+1,'text content fits viewport');
      assert.ok(measure.scrollWidth <= measure.viewport+1,'no horizontal overflow');
      await hero.locator('.elementor-widget-button a').click();
      assert.equal(new URL(page.url()).hash,'#services');
      assert.ok(await page.locator('#services').isVisible());
      await page.evaluate(()=>window.scrollTo(0,0));
    }
    await page.screenshot({path:'evidence/'+mode+'-'+viewport.width+'.png',fullPage:true});
    await page.close();
  }
} finally { await browser.close(); }
