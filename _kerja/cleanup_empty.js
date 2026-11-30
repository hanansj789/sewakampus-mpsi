async (page) => {
  const BOARD = 'https://trello.com/b/S52XMkBA/sewakampus-mvp-pilot-kelompok-1';
  await page.goto(BOARD, { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(2000);
  await page.locator('a[data-testid="card-name"]').first().waitFor({ state: 'visible', timeout: 25000 });
  await page.waitForTimeout(1200);
  const hrefs = await page.evaluate(() => {
    const map = [];
    document.querySelectorAll('a[data-testid="card-name"]').forEach(a => map.push(a.getAttribute('href')));
    return map;
  });

  const deleted = [];
  const t0 = Date.now();
  let scanned = 0;

  for (const href of hrefs) {
    if (Date.now() - t0 > 45000) break;
    await page.goto('https://trello.com' + href, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(2500);
    // force render of lower sections
    await page.evaluate(() => {
      document.querySelectorAll('div').forEach(d => { if (d.scrollHeight > d.clientHeight + 40 && d.clientHeight > 200) d.scrollTop = d.scrollHeight; });
    });
    await page.waitForTimeout(1200);
    scanned++;

    let guard = 0;
    while (guard++ < 8) {
      const target = await page.evaluate(() => {
        const secs = Array.from(document.querySelectorAll('[data-testid="checklist-section"]'));
        for (let i = secs.length - 1; i >= 0; i--) {
          const items = secs[i].querySelectorAll('[data-testid="check-item-name"]').length;
          if (items === 0) return i;
        }
        return -1;
      });
      if (target < 0) break;
      const sec = page.locator('[data-testid="checklist-section"]').nth(target);
      await sec.locator('[data-testid="checklist-delete-button"]').click({ force: true });
      await page.waitForTimeout(600);
      // confirm if asked
      const confirmBtn = page.getByRole('button', { name: /^(Delete|Delete checklist)$/ });
      if (await confirmBtn.count()) { try { await confirmBtn.last().click({ force: true }); } catch (e) {} }
      await page.waitForTimeout(1200);
      deleted.push(href);
    }
  }
  return 'scanned=' + scanned + '/21 deletedEmpty=' + deleted.length;
}
