import { mkdir, writeFile } from 'node:fs/promises';
import { resolve, join } from 'node:path';
import { pathToFileURL } from 'node:url';

export function scrollPositions(max, step = 5) {
  if (!Number.isFinite(max) || max < 0 || !Number.isInteger(step) || step < 1 || step > 100) throw new Error('Invalid scroll range or step');
  return [...new Set([...Array.from({length: Math.ceil(100 / step)}, (_, i) => Math.round(max * i * step / 100)), Math.round(max)])];
}

async function main() {
  const [raw, output, rawStep = '5', ...extra] = process.argv.slice(2);
  if (!raw || raw === '--help') { console.log('Usage: node scripts/visual-audit.mjs <http(s) URL> <new output directory> [step percent: 1–100]'); return; }
  if (!output || extra.length) throw new Error('Provide an explicit new output directory and optional step.');
  const url = new URL(raw);
  if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password) throw new Error('Use an HTTP(S) URL without embedded credentials.');
  const step = Number(rawStep); scrollPositions(100, step);
  let chromium;
  try { ({ chromium } = await import('playwright')); } catch { throw new Error('Playwright is not installed. See references/audit-script.md.'); }
  const out = resolve(output);
  await mkdir(out); // intentionally fail if output already exists
  const report = { url: url.origin + url.pathname, step, timestamp: new Date().toISOString(), runs: [], limitations: ['Chromium emulation, not real devices or field data.', 'Samples are screenshots; no Lighthouse, INP, frame pacing, accessibility or functional pass is inferred.', 'Dynamic pages, lazy loading and scroll controllers may affect sample positions. Review images manually.'] };
  let browser;
  try {
    browser = await chromium.launch();
    const profiles = [
      {name:'desktop', viewport:{width:1440,height:900}},
      {name:'mobile', viewport:{width:390,height:844}, isMobile:true, hasTouch:true, deviceScaleFactor:1},
      {name:'mobile-reduced-motion', viewport:{width:390,height:844}, isMobile:true, hasTouch:true, deviceScaleFactor:1, reducedMotion:'reduce'},
    ];
    for (const {name, ...options} of profiles) {
      const run = {name, viewport:options.viewport, screenshots:[], errors:[], warnings:[]};
      report.runs.push(run);
      let context;
      try {
        context = await browser.newContext(options);
        const page = await context.newPage();
        page.on('pageerror', e => run.errors.push(String(e.message).slice(0,500)));
        const response = await page.goto(url.href, {waitUntil:'domcontentloaded', timeout:30000});
        run.httpStatus = response?.status() ?? null;
        if (run.httpStatus >= 400) run.warnings.push('HTTP error status');
        await page.evaluate(() => Promise.race([document.fonts?.ready, new Promise(r => setTimeout(r, 2500))]));
        await page.waitForTimeout(1000);
        const size = await page.evaluate(() => ({height:document.scrollingElement.scrollHeight, viewport:innerHeight, width:document.scrollingElement.scrollWidth, viewportWidth:innerWidth}));
        run.initialSize = size;
        if (size.width > size.viewportWidth + 1) run.warnings.push('Possible horizontal overflow');
        const max = Math.max(0, size.height-size.viewport);
        for (const [i, y] of scrollPositions(max, step).entries()) {
          await page.evaluate(y => window.scrollTo({top:y, behavior:'instant'}), y);
          await page.waitForTimeout(300);
          const actual = await page.evaluate(() => ({y:scrollY, max:Math.max(0,document.scrollingElement.scrollHeight-innerHeight)}));
          const filename = `${name}-${String(i).padStart(3,'0')}.png`;
          await page.screenshot({path:join(out,filename), timeout:15000});
          run.screenshots.push({file:filename, requestedY:y, actualY:actual.y, maxY:actual.max});
          if (Math.abs(actual.y-y)>10 || Math.abs(actual.max-max)>10) run.warnings.push(`Scroll mismatch or changing document height at ${filename}`);
        }
      } catch (e) { run.errors.push(String(e.message).slice(0,500)); }
      finally { if(context) await context.close(); }
    }
  } catch(e) { report.fatal = String(e.message); }
  finally { if(browser) await browser.close(); await writeFile(join(out,'report.json'), JSON.stringify(report,null,2)+'\n'); }
  console.log(`Evidence saved to ${out}. Inspect captures and report.json; this is not a quality score.`);
  if(report.fatal || report.runs.some(r=>r.errors.length || r.httpStatus>=400)) process.exitCode=1;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) main().catch(e=>{console.error(e.message);process.exitCode=1;});
