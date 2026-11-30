async (page) => {
  const BOARD = 'https://trello.com/b/S52XMkBA/sewakampus-mvp-pilot-kelompok-1';
  const CODES = ['1.3.1', '1.3.3'];

  const cards = await (async () => {
    await page.goto(BOARD, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(2500);
    await page.locator('a[data-testid="card-name"]').first().waitFor({ state: 'visible', timeout: 25000 });
    await page.waitForTimeout(1200);
    return page.evaluate(() => {
      const arr = [];
      document.querySelectorAll('a[data-testid="card-name"]').forEach(a => arr.push([a.innerText.trim(), a.getAttribute('href')]));
      return arr;
    });
  })();

  const log = [];
  const t0 = Date.now();
  for (const code of CODES) {
    if (Date.now() - t0 > 95000) { log.push('STOP'); break; }
    const found = cards.find(([t]) => t.startsWith(code + ' - '));
    if (!found) { log.push(code + ':NOTFOUND'); continue; }

    await page.goto('https://trello.com' + found[1], { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(2500);
    try { await page.locator('[data-testid="description-button"]').first().waitFor({ state: 'visible', timeout: 18000 }); }
    catch (e) { log.push(code + ':NOLOAD'); continue; }
    await page.waitForTimeout(1500);

    const before = await page.evaluate(() => {
      const p = document.querySelector('[data-testid="checklist-progress-percentage"]');
      return p ? p.innerText.trim() : null;
    });

    const sec = page.locator('[data-testid="checklist-section"]').first();
    const items = sec.locator('[data-testid="check-item-container"]');
    const n = await items.count();
    for (let i = 0; i < n; i++) {
      const item = items.nth(i);
      const checked = await item.locator('input[type="checkbox"]').evaluate(el => el.getAttribute('aria-checked') === 'true').catch(() => false);
      if (checked) continue;
      const cb = item.locator('[data-testid="clickable-checkbox"]').first();
      if (await cb.count()) await cb.click({ force: true });
      else await item.locator('input[type="checkbox"]').click({ force: true });
      await page.waitForTimeout(600);
    }

    const after = await page.evaluate(() => {
      const p = document.querySelector('[data-testid="checklist-progress-percentage"]');
      return p ? p.innerText.trim() : null;
    });
    log.push(code + ':' + before + '->' + after);
  }
  return log.join(' | ');
}
