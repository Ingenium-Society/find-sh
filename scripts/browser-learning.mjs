// CI-only browser harness; Playwright is installed outside the application.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import path from 'node:path';
const tools = process.env.FIND_SH_BROWSER_TOOLS;
if (!tools) throw new Error('Set FIND_SH_BROWSER_TOOLS to the temporary Playwright install directory');
const requireTools = createRequire(path.join(tools,'package.json'));
const { chromium } = requireTools('playwright');
const browser = await chromium.launch(process.env.FIND_SH_BUNDLED_BROWSER === '1' ? {} : {channel:'chrome'});
const origin = process.env.FIND_SH_ORIGIN || 'http://127.0.0.1:3100';
const errors = [];
const metrics = [];
try {
  for (const viewport of [{width:1280,height:800},{width:390,height:844}]) {
    const context = await browser.newContext({viewport,colorScheme:viewport.width<500?'dark':'light',reducedMotion:'reduce'});
    const page = await context.newPage();
    page.on('pageerror',error => errors.push(error.message));
    page.on('console',message => {
      if (message.type()==='error' && /hydration|hydrated|react error/i.test(message.text())) errors.push(message.text());
    });
    const unexpected = [];
    let watch = false;
    page.on('request',request => {
      if (watch) unexpected.push(request.method()+' '+request.url());
    });
    async function visit(route) {
      watch = false;
      await page.goto(origin+'/tutorials/'+route,{waitUntil:'networkidle'});
      await page.locator('article').waitFor();
      const measurement = await page.evaluate(() => {
        const resources = performance.getEntriesByType('resource');
        const navigation = performance.getEntriesByType('navigation')[0];
        return {
          transferBytes: (navigation?.transferSize || 0) + resources.reduce((n,r)=>n+(r.transferSize||0),0),
          jsTransferBytes: resources.filter(r=>r.initiatorType==='script' || new URL(r.name).pathname.endsWith('.js')).reduce((n,r)=>n+(r.transferSize||0),0),
          resources: resources.length,
          viewportWidth: innerWidth,
          documentWidth: document.documentElement.scrollWidth,
        };
      });
      metrics.push({route,viewport:viewport.width,...measurement});
      assert.ok(measurement.documentWidth<=measurement.viewportWidth+1,'Document overflows '+route);
      unexpected.length=0;
      watch=true;
    }
    const panel = name => page.locator('article section[data-prompt-skip]').filter({has:page.getByRole('heading',{name,exact:true})});
    const click = async (scope,name) => scope.getByRole('button',{name,exact:true}).click();
    async function contains(scope,text) { await scope.getByText(text,{exact:false}).first().waitFor({state:'visible'}); }
    async function noRequests() { watch=false; assert.deepEqual(unexpected,[],'Simulator triggered network requests'); }

    await visit('computing-fundamentals/computer-hardware');
    let p=panel('Computer simulator');
    await click(p,'Open file');
    await click(p,'Add “Club”');
    await click(p,'Simulate power loss');
    await contains(p,'Simulated power loss');
    await click(p,'Open file');
    await click(p,'Add “Club”');
    await click(p,'Save');
    await click(p,'Simulate power loss');
    await click(p,'Open file');
    await contains(p,'Hello Ingenium Club');
    await click(p,'Reset');
    await noRequests();

    await visit('computing-fundamentals/program-execution');
    p=panel('Program stepper');
    const next=p.getByRole('button',{name:'Next instruction'});
    await next.focus();
    await next.press('Enter');
    await contains(p,'Step 1 of 3');
    await next.click();
    await next.click();
    await contains(p,'Printed the value 5');
    await p.getByRole('button',{name:/Misspelled variable/}).click();
    await next.click();await next.click();
    await contains(p,'ReferenceError');
    await noRequests();

    await visit('computing-fundamentals/operating-systems');
    const fs=page.locator('article div[data-prompt-skip]').filter({has:page.getByText('You are here',{exact:true})}).first();
    await fs.getByRole('button',{name:'cd notes',exact:true}).click();
    await contains(fs,'/Users/you/notes');
    await click(fs,'Reset filesystem');
    await noRequests();

    await visit('computing-fundamentals/communication');
    p=panel('Localhost simulator');
    await click(p,'Send request');await contains(p,'Connection refused');
    await click(p,'Start server');await click(p,'Send request');await contains(p,'200 OK');
    await p.getByLabel('Resource').selectOption('/missing');
    await click(p,'Send request');await contains(p,'404 Not Found');
    await p.getByLabel('Browser port').selectOption('3001');
    await click(p,'Send request');await contains(p,'Connection refused');
    await noRequests();

    for (const [route,title,button,expected] of [
      ['foundations/setup','Development environment explorer',/WSL in Linux home/,'/home/you/projects'],
      ['foundations/dependencies','Project dependency explorer',/npm ci/,'node_modules ready'],
      ['foundations/github-collaboration','Git contribution explorer',/Push & review/,'Awaiting review'],
    ]) {
      await visit(route);
      p=panel(title);
      await p.getByRole('button',{name:button}).click();
      await contains(p,expected);
      await noRequests();
    }

    await visit('software-engineering/http-and-apis');
    p=panel('API request playground');
    await click(p,'Send API request');await contains(p,'200 OK');
    await p.getByLabel('Method').selectOption('POST');
    await p.getByLabel('POST body').selectOption('empty');
    await click(p,'Send API request');await contains(p,'400 Bad Request');
    await p.getByLabel('POST body').selectOption('valid');
    await click(p,'Send API request');await contains(p,'201 Created');
    await noRequests();

    await visit('software-engineering/sql');
    p=panel('Database explorer');
    await p.getByLabel('New fictional task').fill('Browser test task');
    await click(p,'Create task');
    await click(p,'Toggle Browser test task');
    await p.getByRole('button',{name:/Documents/}).click();
    await contains(p,'Browser test task');
    await click(p,'Delete Browser test task');
    await click(p,'Reset database');
    await noRequests();

    await visit('computing-fundamentals/checkpoint');
    p=panel('Computing Fundamentals quiz');
    assert.equal(await p.getByRole('button',{name:'Check answers'}).isDisabled(),true);
    const answers=[1,0,1,2,0,1];
    for (let i=0;i<answers.length;i++) await p.locator('fieldset').nth(i).getByRole('radio').nth(answers[i]).check();
    await click(p,'Check answers');
    await contains(p,'6 / 6 correct');
    await click(p,'Try again');
    assert.equal(await p.getByRole('button',{name:'Check answers'}).isDisabled(),true);
    await noRequests();

    if (viewport.width<500) {
      await page.getByRole('button',{name:'Open Menu'}).click();
      await page.getByRole('navigation',{name:'Tutorial navigation'}).getByRole('link',{name:'Curriculum overview'}).click();
      await page.waitForURL(origin+'/tutorials');
      assert.equal(await page.getByRole('button',{name:'Open Menu'}).getAttribute('aria-expanded'),'false');
    }
    await context.close();
  }
  assert.deepEqual(errors,[]);
  console.log('Browser interactions passed on desktop and mobile emulation.');
  console.log('Local transfer observations (not a Vercel bill or pre-change baseline):');
  console.log(JSON.stringify(metrics,null,2));
} finally { await browser.close(); }
