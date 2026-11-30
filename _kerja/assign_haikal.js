async (page) => {
  const BOARD = 'https://trello.com/b/S52XMkBA/sewakampus-mvp-pilot-kelompok-1';
  const CODES = ['1.1.2', '1.2.1', '1.2.3', '1.3.1', '1.3.3', '1.4.2', '1.4.4', '1.5.4'];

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
    if (Date.now() - t0 > 85000) { log.push('STOP'); break; }
    const found = cards.find(([t]) => t.startsWith(code + ' - '));
    if (!found) { log.push(code + ':NOTFOUND'); continue; }

    await page.goto('https://trello.com' + found[1], { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(2500);
    try { await page.locator('[data-testid="description-button"]').first().waitFor({ state: 'visible', timeout: 18000 }); }
    catch (e) { log.push(code + ':NOLOAD'); continue; }
    await page.waitForTimeout(1500);

    let before = await page.locator('[data-testid="card-back-member-avatar"]').count();
    if (before > 0) { log.push(code + ':SUDAH(' + before + ')'); continue; }

    const mb = page.getByRole('button', { name: 'Members', exact: true });
    if (!(await mb.count())) { log.push(code + ':NOMEMBERSBTN'); continue; }
    await mb.first().click({ force: true });
    await page.waitForTimeout(1500);

    const dlg = page.locator('[role="dialog"]').last();
    const row = dlg.locator('li').filter({ hasText: 'Moch Haical' }).first();
    if (!(await row.count())) { log.push(code + ':NOMEMBERROW'); continue; }
    await row.click({ force: true });
    await page.waitForTimeout(1200);

    const closePop = page.getByRole('button', { name: 'Close popover' });
    if (await closePop.count()) { try { await closePop.last().click({ force: true }); } catch (e) {} }
    await page.waitForTimeout(1200);

    const after = await page.locator('[data-testid="card-back-member-avatar"]').count();
    log.push(code + ':' + (after > 0 ? 'OK' : 'GAGAL'));
  }
  return log.join(' | ');
}
