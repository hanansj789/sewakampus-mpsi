async (page) => {
  const BOARD = 'https://trello.com/b/S52XMkBA/sewakampus-mvp-pilot-kelompok-1';
  const JOBS = [
    { c: '1.6.1', to: 'Done', note: 'Charter dan rencana selesai: Team Charter bertanda tangan 23 Nov 2026, DoD, ADR-001 tech stack disetujui CEO. Bukti: 06_Governance/P13-Team-Charter.pdf, P13-Definition-of-Done.md, ADR-001-tech-stack.md.' },
    { c: '1.1.3', to: 'Review', note: 'Seed data 30 barang / 30 kategori / 30 user terverifikasi di MySQL 8.0.43. Bukti: 07_Evidence/PR14-04-DDL-Run-Log.md, 08_Source/database/seeders.' },
    { c: '1.2.1', to: 'Review', note: 'SSO Keycloak 26 (OIDC + PKCE) berjalan; tema login Laravel dan Keycloak diselaraskan (commit fabea6b). Suite 80 tes / 252 assertion. Bukti: 07_Evidence/PR14-06-Local-Login-Role-Run-Log.md, P15-Login-Theme.md.' },
    { c: '1.2.3', to: 'Review', note: 'Role dibaca dari MySQL + middleware pemisah dashboard; ADMIN ditolak 403 saat membuka dashboard STUDENT. Bukti: 07_Evidence/PR14-06-Local-Login-Role-Run-Log.md.' },
    { c: '1.3.1', to: 'Review', note: 'M1 katalog: grid, filter kategori, CRUD listing. PR #20, 11 tes M1 lulus (37 assertion). Bukti: 07_Evidence/P14-M1-Run.md.' },
    { c: '1.3.2', to: 'Review', note: 'M2 kalender ketersediaan + endpoint /items/{item}/availability (booking aktif + blokir pemilik). PR #22, 10 tes lulus. Bukti: 07_Evidence/P14-M2-Run.md.' }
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
