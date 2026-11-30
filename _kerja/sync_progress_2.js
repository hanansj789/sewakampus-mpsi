async (page) => {
  const BOARD = 'https://trello.com/b/S52XMkBA/sewakampus-mvp-pilot-kelompok-1';
  const JOBS = [
    { c: '1.3.3', to: 'Review', note: 'Unggah foto ke disk privat + rute foto ber-auth, halaman detail barang. PR #20 dan #22. Bukti: 07_Evidence/P14-M1-Run.md, P14-M2-Run.md.' },
    { c: '1.4.1', to: 'Review', note: 'M3 pengajuan sewa + persetujuan pemilik + row lock anti double booking. PR #26. Bukti: 07_Evidence/P14-M3-Run.md.' },
    { c: '1.4.2', to: 'Review', note: 'M4 deposit simulasi dan penyelesaian transaksi. PR #28. Bukti: 07_Evidence/P14-M4-Run.md.' },
    { c: '1.4.3', to: 'Review', note: 'M4 serah terima OUT/RETURN dengan foto kondisi. PR #28. Bukti: 07_Evidence/P14-M4-Run.md.' },
    { c: '1.4.4', to: 'Review', note: 'M5 rating dan ulasan; rata-rata barang dihitung ulang. PR #30. Bukti: 07_Evidence/P15-M5-Run.md.' },
    { c: '1.5.1', to: 'Review', note: 'Suite 80 tes / 252 assertion lulus (unit + feature). Bukti: 07_Evidence/P14-Test-Run.md, P14-QA-First-Features.md.' }
  ];

  async function openCard(code) {
    await page.goto(BOARD, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(2500);
    await page.locator('a[data-testid="card-name"]').first().waitFor({ state: 'visible', timeout: 25000 });
    const href = await page.evaluate((c) => {
      const a = Array.from(document.querySelectorAll('a[data-testid="card-name"]')).find(x => x.innerText.trim().startsWith(c + ' - '));
      return a ? a.getAttribute('href') : null;
    }, code);
    if (!href) return false;
    await page.goto('https://trello.com' + href, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(2500);
    await page.locator('[data-testid="description-button"]').first().waitFor({ state: 'visible', timeout: 20000 });
    await page.waitForTimeout(1200);
    return true;
  }

  async function moveTo(list) {
    await page.locator('button[aria-label*="currently in"]').first().click({ force: true });
    await page.waitForTimeout(1200);
    await page.locator('[data-testid="move-card-popover-select-list-destination-select--control"]').click({ force: true });
    await page.waitForTimeout(800);
    await page.getByRole('option', { name: list, exact: true }).click({ force: true });
    await page.waitForTimeout(600);
    await page.getByRole('button', { name: 'Move', exact: true }).last().click({ force: true });
    await page.waitForTimeout(2200);
    return page.evaluate(() => { const b = document.querySelector('button[aria-label*="currently in"]'); return b ? b.innerText.trim() : null; });
  }

  async function comment(text) {
    await page.getByRole('button', { name: /Write a comment/ }).first().click({ force: true });
    await page.waitForTimeout(1200);
    const ed = page.locator('[contenteditable="true"]').last();
    await ed.click({ force: true });
    await page.keyboard.type(text);
    await page.waitForTimeout(400);
    await page.keyboard.press('Control+Enter');
    await page.waitForTimeout(2000);
    return page.evaluate((t) => document.body.innerText.includes(t), text.slice(0, 40));
  }

  const log = [];
  const t0 = Date.now();
  for (const j of JOBS) {
    if (Date.now() - t0 > 95000) { log.push('STOP'); break; }
    if (!(await openCard(j.c))) { log.push(j.c + ':NOTFOUND'); continue; }
    const list = await moveTo(j.to);
    const ok = await comment(j.note);
    log.push(j.c + ' -> ' + list + (ok ? ' +komentar' : ' komentar?'));
  }
  return log.join(' | ');
}
