async (page) => {
  const BOARD = 'https://trello.com/b/S52XMkBA/sewakampus-mvp-pilot-kelompok-1';
  const DATA = [
    { c: '1.6.3', t: '1.6.3 - Pengelolaan Risiko dan Penutupan', l: ['PM', 'Dokumen'], d: '11/17/2026', i: ['Review risk register', 'Perbarui contingency', 'Arsipkan dokumen penutupan'] },
    { c: '1.2.4', t: '1.2.4 - Audit Log dan MFA Admin', l: ['Backend', 'Modul'], d: '11/24/2026', i: ['Catat aksi admin dan login', 'Aktifkan MFA untuk admin', 'Uji jejak audit'] },
    { c: '1.4.1', t: '1.4.1 - Modul Booking dan Persetujuan Pemilik', l: ['Kritis', 'Backend', 'Modul'], d: '11/26/2026', i: ['Buat formulir tanggal sewa', 'Kirim permintaan ke pemilik', 'Sediakan aksi setujui dan tolak'] }
  ];

  await page.goto(BOARD, { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(2500);
  await page.locator('a[data-testid="card-name"]').first().waitFor({ state: 'visible', timeout: 25000 });
  await page.waitForTimeout(1500);
  const cards = new Map(await page.evaluate(() => {
    const arr = [];
    document.querySelectorAll('a[data-testid="card-name"]').forEach(a => arr.push([a.innerText.trim(), a.getAttribute('href')]));
    return arr;
  }));

  const log = [];
  const t0 = Date.now();

  for (const d of DATA) {
    if (Date.now() - t0 > 85000) { log.push('STOP'); break; }
    const href = cards.get(d.t);
    if (!href) { log.push('NOFIND ' + d.c); continue; }

    await page.goto('https://trello.com' + href, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(2500);
    try {
      await page.locator('[data-testid="description-button"]').first().waitFor({ state: 'visible', timeout: 20000 });
    } catch (e) { log.push('NOLOAD ' + d.c); continue; }
    await page.waitForTimeout(3000);
    await page.evaluate(() => {
      document.querySelectorAll('div').forEach(x => { if (x.scrollHeight > x.clientHeight + 40 && x.clientHeight > 200) x.scrollTop = x.scrollHeight; });
    });
    await page.waitForTimeout(1000);

    const did = [];

    // LABELS
    const labels = await page.evaluate(() => Array.from(document.querySelectorAll('[data-testid="card-label"]')).map(e => e.innerText.trim()));
    const want = [...d.l].sort().join('|');
    if ([...labels].sort().join('|') !== want) {
      const lb = page.getByRole('button', { name: 'Labels', exact: true });
      if (await lb.count()) await lb.first().click({ force: true });
      else await page.getByRole('button', { name: 'Add a label' }).first().click({ force: true });
      await page.waitForTimeout(1200);
      const dlg = page.locator('[role="dialog"]').last();
      const more = dlg.getByRole('button', { name: 'Show more labels' });
      if (await more.count()) { await more.click({ force: true }); await page.waitForTimeout(800); }
      const items = await dlg.locator('li').evaluateAll(els => els.map(li => {
        const cb = li.querySelector('input[type=checkbox]');
        return { name: li.innerText.split('\n')[0].trim(), checked: cb ? cb.getAttribute('aria-checked') === 'true' : null };
      }));
      for (const l of d.l) {
        const f = items.find(x => x.name === l);
        if (f && f.checked === false) {
          await dlg.locator('li').filter({ hasText: l }).first().click({ force: true });
          await page.waitForTimeout(450);
          did.push('+' + l);
        }
      }
      await page.getByRole('button', { name: 'Close popover' }).last().click({ force: true });
      await page.waitForTimeout(800);
    }

    // DUE
    const hasDue = await page.evaluate(() => !!document.querySelector('[data-testid="due-date-badge-with-date-range-picker"]'));
    if (!hasDue) {
      const db = page.getByRole('button', { name: 'Dates', exact: true });
      if (await db.count()) {
        await db.first().click({ force: true });
        await page.waitForTimeout(1200);
        const din = page.locator('input[aria-label="Due date"]').last();
        await din.click({ force: true });
        await page.keyboard.press('Control+a');
        await page.keyboard.type(d.d);
        await page.waitForTimeout(400);
        await page.keyboard.press('Tab');
        await page.waitForTimeout(400);
        await page.mouse.move(5, 5);
        await page.locator('[data-testid="save-date-button"]').click({ force: true });
        await page.waitForTimeout(1800);
        did.push('+due');
      } else did.push('NODATESBTN');
    }

    // CHECKLIST => exactly one with 3 items
    const st = await page.evaluate(() => {
      const secs = Array.from(document.querySelectorAll('[data-testid="checklist-section"]'));
      return { count: secs.length, items: secs.map(s => s.querySelectorAll('[data-testid="check-item-name"]').length) };
    });
    if (!(st.count === 1 && st.items[0] === 3)) {
      for (let g = 0; g < 10; g++) {
        const n = await page.locator('[data-testid="checklist-section"]').count();
        if (n === 0) break;
        await page.locator('[data-testid="checklist-section"]').last().locator('[data-testid="checklist-delete-button"]').click({ force: true });
        await page.waitForTimeout(700);
        const cb = page.getByRole('button', { name: /^(Delete|Delete checklist)$/ });
        if (await cb.count()) { try { await cb.last().click({ force: true }); } catch (e) {} }
        await page.waitForTimeout(1300);
      }
      await page.getByRole('button', { name: 'Checklist', exact: true }).first().click({ force: true });
      await page.waitForTimeout(1200);
      await page.locator('input#id-checklist').fill('Checklist');
      await page.waitForTimeout(500);
      await page.locator('[data-testid="checklist-add-button"]').click({ force: true });
      await page.waitForTimeout(2500);
      for (const it of d.i) {
        const ta = page.locator('textarea[placeholder="Add an item"]').last();
        await ta.click({ force: true });
        await page.waitForTimeout(350);
        await page.keyboard.type(it);
        await page.waitForTimeout(250);
        await page.keyboard.press('Enter');
        await page.waitForTimeout(1000);
      }
      const after = await page.evaluate(() => Array.from(document.querySelectorAll('[data-testid="checklist-section"]')).map(s => s.querySelectorAll('[data-testid="check-item-name"]').length));
      did.push('checklist=' + after.length + '/' + after.join('-'));
    }

    log.push(d.c + ':' + (did.length ? did.join(',') : 'OK'));
  }

  return log.join(' | ');
}
