import { chromium } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs';

// Browser QA against a running production server (npm run build && npm start).
const base = 'http://localhost:3000';
const outputDir = process.env.PORTFOLIO_QA_OUTPUT || 'test-results';
fs.mkdirSync(outputDir, { recursive: true });
const axe = async page => (await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()).violations.map(v => ({ id: v.id, nodes: v.nodes.map(n => n.target) }));
// Sections fade in as they scroll into view, so scroll each page through once before checking
// or screenshotting it, then wait for the reveal animations to finish.
const revealAll = async page => {
  await page.evaluate(async () => {
    // `instant`: the site scrolls smoothly, which would cut each jump short.
    for (let y = 0; y <= document.documentElement.scrollHeight; y += innerHeight / 2) { scrollTo({ top: y, behavior: 'instant' }); await new Promise(r => setTimeout(r, 60)); }
    scrollTo({ top: 0, behavior: 'instant' });
  });
  await page.waitForFunction(() => [...document.querySelectorAll('[data-reveal]')].every(e => e.classList.contains('in')));
  await page.waitForTimeout(1500);
};
// Unpublished study figures: content.test.mjs keeps them out of the source; this also checks the
// rendered pages, where generated markup (e.g. SVG coordinates) could reproduce them.
const withheld = ['95.42', '97.5', '0.63', '7,545', '7545', '695803', '696k', '97.08', '1.37', '510', 'MobileNetV3', 'Gurage'];
const routes = ['/', '/research', '/projects', '/projects/mot-tracker', '/projects/edge-anomaly-inspector', '/projects/hope-lounge', '/projects/internship-hub', '/projects/saasforge', '/projects/taskflow', '/projects/password-generator', '/privacy'];

const browser = await chromium.launch({ channel: 'chrome', headless: true });
try {
  const errors = [];
  for (const colorScheme of ['light', 'dark']) {
    const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, colorScheme });
    const page = await context.newPage();
    page.on('pageerror', e => errors.push(e.message));
    page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
    for (const route of routes) {
      const response = await page.goto(base + route, { waitUntil: 'networkidle' });
      assert.equal(response.status(), 200, route);
      assert.equal(await page.locator('h1').count(), 1, 'one h1 on ' + route);
      // With no stored choice the site follows the system theme, so axe checks Day and Night.
      assert.equal(await page.evaluate(() => document.documentElement.dataset.theme), colorScheme, 'theme follows system on ' + route);
      const html = await page.content();
      for (const v of withheld) assert.ok(!html.includes(v), `withheld "${v}" rendered on ${route}`);
      await revealAll(page);
      assert.deepEqual(await axe(page), [], `axe ${colorScheme} ${route}`);
    }
    await page.goto(base, { waitUntil: 'networkidle' });
    await revealAll(page);
    await page.screenshot({ path: `${outputDir}/desktop-${colorScheme}.png`, fullPage: true });
    await context.close();
  }

  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
  const page = await context.newPage();
  page.on('pageerror', e => errors.push(e.message));
  await page.goto(base, { waitUntil: 'networkidle' });

  // Name and headline: colours pass slowly through the name, and the headline is the owner's own wording.
  assert.equal(await page.locator('h1').innerText(), 'Gashahun Demise');
  assert.equal(await page.locator('.headline').innerText(), 'Researcher @ EAII | AI/ML | RL & Frontier AI Evaluation | Full-stack Developer');
  const colours = () => page.locator('.name-color').evaluate(e => getComputedStyle(e).backgroundPositionX);
  const colourBefore = await colours();
  await page.waitForTimeout(300);
  assert.notEqual(await colours(), colourBefore, 'the colours of the name move');

  // Clock: in the top bar after "Email me", showing the time in Addis Ababa.
  const clockAt = await page.locator('.header-time').boundingBox(), ctaAt = await page.locator('.header-cta').boundingBox();
  assert.ok(clockAt.x >= ctaAt.x + ctaAt.width, 'the clock follows Email me');
  const addisTime = new Intl.DateTimeFormat('en-US', { timeZone: 'Africa/Addis_Ababa', hour: 'numeric', minute: '2-digit', hour12: true });
  const shownTime = await page.locator('.header-time .clock').innerText();
  assert.match(shownTime, /^\d{1,2}:\d\d (AM|PM)$/);
  assert.ok([0, 60000].some(ago => addisTime.format(Date.now() - ago) === shownTime), 'the clock shows the time in Addis Ababa');

  // Tool strip: moves left, keeps moving under the mouse, and a click pauses and restarts it.
  const stripMoves = async () => {
    const left = () => page.evaluate(() => document.querySelector('.strip-track').getBoundingClientRect().left);
    const before = await left();
    await page.waitForTimeout(400);
    return before - await left();
  };
  assert.ok(await stripMoves() > 10, 'tool strip moves');
  await page.locator('.strip').hover();
  assert.ok(await stripMoves() > 10, 'tool strip keeps moving under the mouse');
  // Names: with the mouse at rest, only the logo passing under it shows its name.
  const spot = await page.locator('.strip').boundingBox(), restX = spot.x + spot.width / 2;
  const seen = await page.evaluate(async x => {
    const names = [];
    for (let i = 0; i < 30; i++) {
      const on = [...document.querySelectorAll('.strip .named')], box = on[0]?.getBoundingClientRect();
      names.push(on.length === 1 && box.left <= x + 3 && box.right >= x - 3 ? on[0].textContent : null);
      await new Promise(r => setTimeout(r, 120));
    }
    return names;
  }, restX);
  assert.ok(!seen.includes(null), 'the logo under the mouse shows its name: ' + seen);
  assert.ok(new Set(seen).size > 1, 'the name follows the logos: ' + seen);
  await page.locator('.strip').click();
  assert.equal(await stripMoves(), 0, 'a click pauses the tool strip');
  await page.locator('.strip').click();
  assert.ok(await stripMoves() > 10, 'a second click restarts it');
  await page.mouse.move(restX, spot.y - 200);
  await page.waitForTimeout(100);
  assert.equal(await page.locator('.strip .named').count(), 0, 'no name once the mouse has left');
  const names = await page.locator('.strip ul:first-child span').allTextContents();
  assert.equal(new Set(names).size, 31, 'every logo has its own name');

  // Logos: every visible one loads, near-black marks swap with the theme, and the names are in the open toolkit.
  const shown = () => page.locator('.strip ul:first-child img:visible').evaluateAll(l => l.map(i => ({ src: i.getAttribute('src'), ok: i.complete && i.naturalWidth > 0 })));
  for (const theme of ['dark', 'light']) {
    await page.evaluate(t => { document.documentElement.dataset.theme = t; }, theme);
    const logos = await shown();
    assert.equal(logos.length, 31, 'one image per logo in ' + theme);
    assert.deepEqual(logos.filter(l => !l.ok), []);
    assert.equal(logos.filter(l => l.src.includes('-night')).length, theme === 'dark' ? 8 : 0);
  }
  assert.ok(await page.locator('.toolkit dd', { hasText: 'TensorFlow · Keras · PyTorch' }).isVisible());

  // Skill map: tours the areas by itself; choosing one shows it and stops the tour, Play resumes it.
  const area = () => page.locator('.map-groups button[aria-pressed="true"]').innerText();
  await page.locator('.map').scrollIntoViewIfNeeded();
  await page.locator('.map.touring').waitFor();
  assert.match(await area(), /^All areas/);
  await page.waitForFunction(() => document.querySelector('.map-groups button[aria-pressed="true"]').textContent.startsWith('Languages'), null, { timeout: 8000 });
  await page.getByRole('button', { name: /^Computer vision/ }).click();
  assert.match(await area(), /^Computer vision/);
  await page.waitForTimeout(4600);
  assert.match(await area(), /^Computer vision/, 'the tour stops once an area is chosen');
  await page.getByRole('button', { name: 'Play', exact: true }).click();
  await page.waitForFunction(() => document.querySelector('.map-groups button[aria-pressed="true"]').textContent.startsWith('AI evaluation'), null, { timeout: 8000 });

  // Section markers: the menu and the left rail follow the reader.
  await page.locator('#experience').evaluate(e => scrollTo({ top: e.offsetTop, behavior: 'instant' }));
  await page.waitForFunction(() => document.querySelector('.rail a[aria-current]')?.getAttribute('href') === '#experience');
  assert.equal(await page.locator('#main-nav a[aria-current]').innerText().then(t => t.toLowerCase()), 'experience');

  // Password generator demo: makes, changes and copies a password without any request.
  {
    const demoContext = await browser.newContext({ viewport: { width: 1440, height: 1000 }, permissions: ['clipboard-read', 'clipboard-write'] });
    const demo = await demoContext.newPage();
    demo.on('pageerror', e => errors.push(e.message));
    await demo.goto(base + '/projects/password-generator', { waitUntil: 'networkidle' });
    const password = () => demo.locator('#demo output').first().innerText();
    const requests = [];
    demo.on('request', r => requests.push(r.url()));
    const first = await password();
    assert.equal(first.length, 16);
    await demo.getByRole('button', { name: 'Generate' }).click();
    assert.notEqual(await password(), first);
    assert.equal(await demo.locator('.demo-history code').innerText(), first, 'the earlier password is listed');
    await demo.waitForTimeout(900);
    assert.equal(await demo.locator('.demo-password').innerText().then(t => t.replace(/\s/g, '')), await password(), 'the settled characters are the password');
    await demo.getByRole('button', { name: 'Copy', exact: true }).click();
    await demo.getByRole('button', { name: 'Copied' }).waitFor();
    assert.equal(await demo.evaluate(() => navigator.clipboard.readText()), await password());
    await demo.locator('#demo-length').fill('64');
    assert.equal((await password()).length, 64);
    for (const name of ['Uppercase', 'Lowercase', 'Symbols']) await demo.getByLabel(name).uncheck();
    assert.match(await password(), /^[0-9]{64}$/);
    assert.ok(await demo.getByLabel('Numbers').isDisabled(), 'the last character type stays on');
    await demo.getByRole('button', { name: 'Clear' }).click();
    assert.equal(await demo.locator('.demo-history').count(), 0);
    assert.deepEqual(requests, [], 'the demo sends nothing');
    assert.deepEqual(await demo.evaluate(() => Object.keys(localStorage).concat(Object.keys(sessionStorage)).filter(k => k !== 'theme')), [], 'the demo stores nothing');
    await demoContext.close();
  }

  // Day / Night switch: flips the theme, marks the pressed button, and survives a reload.
  const theme = () => page.evaluate(() => document.documentElement.dataset.theme);
  for (const [label, value] of [['Day', 'light'], ['Night', 'dark'], ['Day', 'light']]) {
    await page.getByRole('button', { name: label, exact: true }).click();
    assert.equal(await theme(), value, label);
    assert.equal(await page.getByRole('button', { name: label, exact: true }).getAttribute('aria-pressed'), 'true', label + ' pressed');
  }
  await page.reload({ waitUntil: 'networkidle' });
  assert.equal(await theme(), 'light', 'stored theme survives reload');
  assert.equal(await page.getByRole('button', { name: 'Day', exact: true }).getAttribute('aria-pressed'), 'true');
  await page.evaluate(() => localStorage.removeItem('theme'));

  // Contact and resume: email link present; resume is either a real PDF download or an email request.
  assert.ok(await page.locator('a[href="mailto:gashahundemise21@gmail.com"]').count() >= 1);
  const resume = page.getByRole('link', { name: /Download resume|Request resume/ }).first();
  const href = await resume.getAttribute('href');
  if (href.startsWith('/')) {
    const r = await page.request.get(base + href);
    assert.equal(r.status(), 200);
    assert.match(r.headers()['content-type'], /application\/pdf/);
  } else assert.match(href, /^mailto:gashahundemise21@gmail\.com/);

  // Every in-page anchor and internal link resolves.
  const hrefs = await page.$$eval('a[href^="/"], a[href^="#"]', as => [...new Set(as.map(a => a.getAttribute('href')))]);
  for (const h of hrefs) {
    const [path, hash] = h.split('#');
    if (path) assert.equal((await page.request.get(base + path)).status(), 200, h);
    if (hash) assert.equal(await page.locator('#' + hash).count(), 1, 'anchor ' + h);
  }

  // Old URLs redirect to their new homes.
  for (const [from, to, code] of [['/skills', '/#skills', 308], ['/experience', '/#experience', 308], ['/education', '/#education', 308], ['/projects/enset', '/#research', 307]]) {
    const r = await page.request.get(base + from, { maxRedirects: 0 });
    assert.equal(r.status(), code, from);
    assert.equal(r.headers().location, to, from);
  }

  // Unpublished research: the study controls show a "coming soon" popover instead of opening anything.
  await page.goto(base, { waitUntil: 'networkidle' });
  const study = page.getByRole('button', { name: /Paper coming soon/ });
  await study.click();
  await page.waitForFunction(() => [...document.querySelectorAll('.soon-pop.show')].some(e => e.textContent === 'It will be opened soon'));
  assert.equal(page.url(), base + '/');
  await page.keyboard.press('Escape');
  await page.waitForFunction(() => !document.querySelector('.soon-pop.show'));
  assert.equal(await page.locator('meta[name="robots"][content*="noindex"]').count(), 0);
  await page.goto(base + '/research');
  assert.equal(await page.locator('meta[name="robots"][content*="noindex"]').count(), 1);

  // Responsive widths without horizontal overflow, and the mobile menu.
  for (const width of [360, 390, 768, 1024]) {
    await page.setViewportSize({ width, height: 844 });
    for (const route of ['/', '/research', '/projects/hope-lounge']) {
      await page.goto(base + route, { waitUntil: 'networkidle' });
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, `overflow at ${width} on ${route}`);
    }
    if (width === 390) {
      await page.goto(base);
      await page.getByRole('button', { name: 'Open navigation' }).click();
      assert.equal(await page.getByRole('button', { name: 'Close navigation' }).getAttribute('aria-expanded'), 'true');
      await page.keyboard.press('Escape');
      assert.equal(await page.evaluate(() => document.activeElement.getAttribute('aria-label')), 'Open navigation');
      await page.getByRole('button', { name: 'Open navigation' }).click();
      await page.locator('#main-nav').getByRole('link', { name: 'Experience', exact: true }).click();
      await page.waitForFunction(() => location.hash === '#experience');
      assert.equal(await page.getByRole('button', { name: 'Open navigation' }).getAttribute('aria-expanded'), 'false');
      await page.goto(base, { waitUntil: 'networkidle' });
      await revealAll(page);
      await page.screenshot({ path: outputDir + '/mobile.png', fullPage: true });
      assert.deepEqual(await axe(page), [], 'axe mobile');
    }
  }

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(base, { waitUntil: 'networkidle' });
  assert.equal(await page.locator('.name-color').evaluate(e => getComputedStyle(e).animationName), 'none', 'the name is still under reduced motion');
  assert.equal(await page.evaluate(() => [...document.querySelectorAll('[data-reveal]')].every(e => getComputedStyle(e).opacity === '1')), true, 'reduced motion shows every section without scrolling');
  assert.equal(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior), 'auto');
  await page.locator('.map').scrollIntoViewIfNeeded();
  await page.waitForTimeout(5000);
  assert.match(await page.locator('.map-groups button[aria-pressed="true"]').innerText(), /^All areas/, 'no tour under reduced motion');
  assert.equal(await page.evaluate(() => getComputedStyle(document.querySelector('.step-dot')).animationName), 'none');
  const missing = await page.goto(base + '/missing-page');
  assert.equal(missing.status(), 404);
  await Promise.all([page.waitForURL(base + '/'), page.getByRole('link', { name: 'Return home' }).click()]);
  await page.goto(base);
  await page.keyboard.press('Tab');
  assert.equal(await page.evaluate(() => document.activeElement.textContent), 'Skip to content');
  const image = await page.request.get(base + '/opengraph-image');
  assert.equal(image.status(), 200);
  assert.match(image.headers()['content-type'], /image\/png/);
  fs.writeFileSync(outputDir + '/opengraph.png', await image.body());
  for (const route of ['/sitemap.xml', '/robots.txt', '/icon.svg']) assert.equal((await page.request.get(base + route)).status(), 200, route);
  assert.deepEqual(errors, []);
  console.log('PASS: 11 routes × Day/Night (system theme) with axe WCAG A/AA; theme switch and persistence; name colours and headline; clock in the top bar; tool strip and names on hover; logos; skill map tour; section markers; password generator demo; scroll reveal (and none under reduced motion); withheld figures absent from rendered pages; internal links and anchors; legacy redirects; resume/contact; 4 widths × 3 pages without overflow; mobile menu; reduced motion; 404; skip link; OG image; sitemap; robots; no page errors.');
} finally {
  await browser.close();
}
