async (page) => {
  const BOARD = 'https://trello.com/b/S52XMkBA/sewakampus-mvp-pilot-kelompok-1';
  const CODES = ['1.2.2', '1.2.4', '1.3.2', '1.4.1', '1.4.3', '1.5.2', '1.5.1'];
  const TARGET = 'Fharel';

  await page.goto(BOARD, { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(2500);
  await page.locator('a[data-testid="card-name"]').first().waitFor({ state: 'visible', timeout: 25000 });
  await page.waitForTimeout(1500);
  const cards = await page.evaluate(() => {
    const arr = [];
    document.querySelectorAll('a[data-testid="card-name"]').forEach(a => arr.push([a.innerText.trim(), a.getAttribute('href')]));
    return arr;
  });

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

    const before = await page.evaluate(() => Array.from(document.querySelectorAll('[data-testid="card-back-member-avatar"]')).map(a => a.getAttribute('title')));
    if (before.some(t => (t || '').startsWith(TARGET + ' ('))) { log.push(code + ':SUDAH'); continue; }

    const mb = page.getByRole('button', { name: 'Members', exact: true });
    if (!(await mb.count())) { log.push(code + ':NOMEMBERSBTN'); continue; }
    await mb.first().click({ force: true });
    await page.waitForTimeout(1600);

    const idx = await page.evaluate((target) => {
      const dlg = Array.from(document.querySelectorAll('[role="dialog"]')).pop();
      if (!dlg) return -1;
      const lis = Array.from(dlg.querySelectorAll('li'));
      return lis.findIndex(li => li.innerText.trim().split('\n')[0].trim() === target);
    }, TARGET);

    if (idx < 0) { log.push(code + ':NOROW'); continue; }
    const dlg = page.locator('[role="dialog"]').last();
    await dlg.locator('li').nth(idx).click({ force: true });
    await page.waitForTimeout(1200);

    const closePop = page.getByRole('button', { name: 'Close popover' });
    if (await closePop.count()) { try { await closePop.last().click({ force: true }); } catch (e) {} }
    await page.waitForTimeout(1200);

    const after = await page.evaluate(() => Array.from(document.querySelectorAll('[data-testid="card-back-member-avatar"]')).map(a => a.getAttribute('title')));
    log.push(code + ':' + (after.some(t => (t || '').startsWith(TARGET + ' (')) ? 'OK' : 'GAGAL'));
  }
  return log.join(' | ');
}
