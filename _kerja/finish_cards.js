async (page) => {
  const BOARD = 'https://trello.com/b/S52XMkBA/sewakampus-mvp-pilot-kelompok-1';
  const DATA = [
    { t: '1.1.1 - Finalisasi Scope Pilot dan Backlog', l: ['Kritis', 'PM', 'Dokumen'], d: '11/16/2026', i: ['Kunci daftar fitur MVP dan out-of-scope', 'Prioritaskan 21 paket kerja', 'Sign-off scope oleh sponsor'] },
    { t: '1.1.2 - Setup Repo, CI/CD, dan Environment', l: ['Backend', 'Setup'], d: '11/17/2026', i: ['Buat repo dan branch protection', 'Konfigurasi CI lint dan test', 'Siapkan staging dan variabel lingkungan'] },
    { t: '1.1.3 - Penyiapan Data Kampus, Kategori, dan Barang Contoh', l: ['Kritis', 'Konten', 'Setup'], d: '11/17/2026', i: ['Kumpulkan 20 barang contoh', 'Isi kategori, deskripsi, dan harga sewa', 'Validasi foto dan data pemilik'] },
    { t: '1.2.1 - Modul SSO Keycloak dan Sesi', l: ['Backend', 'Modul'], d: '11/19/2026', i: ['Konfigurasi realm dan client OIDC', 'Implementasi Authorization Code + PKCE', 'Uji login, logout, dan sesi kedaluwarsa'] },
    { t: '1.2.2 - Modul KTM Fallback dan Verifikasi Admin', l: ['Backend', 'Modul'], d: '11/23/2026', i: ['Buat formulir unggah KTM', 'Buat antrean verifikasi admin', 'Uji 10 pengajuan KTM'] },
    { t: '1.2.3 - Modul Profil dan Peran', l: ['Backend', 'Modul'], d: '11/20/2026', i: ['Buat halaman profil mahasiswa', 'Petakan lima peran', 'Uji akses per peran'] },
    { t: '1.3.1 - Modul Katalog Barang dan Pencarian', l: ['Kritis', 'Frontend', 'Modul'], d: '11/19/2026', i: ['Buat grid katalog dan filter kategori', 'Implementasi pencarian kata kunci', 'Uji 20 barang contoh'] },
    { t: '1.3.2 - Modul Kalender Ketersediaan', l: ['Kritis', 'Backend', 'Modul'], d: '11/24/2026', i: ['Tampilkan kalender per barang', 'Blokir tanggal dari booking aktif', 'Uji 20 kasus tanggal'] },
    { t: '1.3.3 - Modul Unggah Foto dan Detail Barang', l: ['Frontend', 'Modul'], d: '11/20/2026', i: ['Unggah hingga lima foto', 'Kompresi dan validasi ukuran', 'Buat halaman detail barang'] },
    { t: '1.6.1 - Project Charter dan Rencana', l: ['PM', 'Dokumen'], d: '11/16/2026', i: ['Susun project charter', 'Kunci baseline jadwal dan biaya', 'Distribusikan rencana ke tim'] },
    { t: '1.6.2 - Monitoring dan Laporan Mingguan', l: ['PM', 'Dokumen'], d: '11/18/2026', i: ['Jalankan rapat mingguan', 'Perbarui progres dan EVM', 'Eskalasi hambatan'] },
    { t: '1.6.3 - Pengelolaan Risiko dan Penutupan', l: ['PM', 'Dokumen'], d: '11/17/2026', i: ['Review risk register', 'Perbarui contingency', 'Arsipkan dokumen penutupan'] },
    { t: '1.2.4 - Audit Log dan MFA Admin', l: ['Backend', 'Modul'], d: '11/24/2026', i: ['Catat aksi admin dan login', 'Aktifkan MFA untuk admin', 'Uji jejak audit'] },
    { t: '1.4.1 - Modul Booking dan Persetujuan Pemilik', l: ['Kritis', 'Backend', 'Modul'], d: '11/26/2026', i: ['Buat formulir tanggal sewa', 'Kirim permintaan ke pemilik', 'Sediakan aksi setujui dan tolak'] },
    { t: '1.4.2 - Modul Deposit Simulasi', l: ['Kritis', 'Backend', 'Modul'], d: '11/27/2026', i: ['Hitung deposit dari harga sewa', 'Catat status deposit', 'Uji pengembalian deposit'] },
    { t: '1.5.2 - Security Check OWASP dan Uji Peran', l: ['QA', 'Test'], d: '11/26/2026', i: ['Uji OWASP API Top 10 dasar', 'Uji 20 kasus akses negatif', 'Review audit log dan perbaikan'] },
    { t: '1.4.3 - Modul Serah Terima OUT/RETURN', l: ['Kritis', 'Backend', 'Modul'], d: '12/2/2026', i: ['Buat formulir handover OUT', 'Buat formulir RETURN dengan foto kondisi', 'Uji 10 skenario handover'] },
    { t: '1.4.4 - Modul Review dan Rating', l: ['Kritis', 'Frontend', 'Modul'], d: '12/3/2026', i: ['Buat review setelah RETURN', 'Simpan rating 1–5 dan komentar', 'Sediakan moderasi review admin'] },
    { t: '1.5.1 - Unit dan Integration Test', l: ['Kritis', 'QA', 'Test'], d: '12/7/2026', i: ['Jalankan unit test modul inti', 'Jalankan integration test alur booking', 'Catat dan tutup defect'] },
    { t: '1.5.3 - UAT 5 Mahasiswa dan 1 Admin', l: ['Kritis', 'PM', 'Test'], d: '12/9/2026', i: ['Siapkan skenario UAT', 'Jalankan lima sesi mahasiswa dan satu admin', 'Kumpulkan sign-off pengguna'] },
    { t: '1.5.4 - Perbaikan Cacat, Deployment, dan Serah Terima', l: ['Kritis', 'Backend', 'Deploy'], d: '12/11/2026', i: ['Perbaiki cacat prioritas', 'Deploy ke produksi', 'Serah terima dan dokumentasi'] }
  ];

  await page.goto(BOARD, { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(2000);
  await page.locator('a[data-testid="card-name"]').first().waitFor({ state: 'visible', timeout: 25000 });
  await page.waitForTimeout(1200);
  const hrefs = new Map(await page.evaluate(() => {
    const arr = [];
    document.querySelectorAll('a[data-testid="card-name"]').forEach(a => arr.push([a.innerText.trim(), a.getAttribute('href')]));
    return arr;
  }));

  const log = [];
  const t0 = Date.now();

  for (const d of DATA) {
    if (Date.now() - t0 > 52000) { log.push('WAKTU HABIS'); break; }
    const href = hrefs.get(d.t);
    if (!href) { log.push('NOFIND ' + d.t); continue; }

    await page.goto('https://trello.com' + href, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(2200);

    let state = null;
    for (let k = 0; k < 12; k++) {
      state = await page.evaluate(() => {
        const labels = Array.from(document.querySelectorAll('[data-testid="card-label"]')).map(e => e.innerText.trim());
        const dueEl = document.querySelector('[data-testid="due-date-badge-with-date-range-picker"]');
        const secs = Array.from(document.querySelectorAll('[data-testid="checklist-section"]'));
        const withItems = secs.filter(s => s.querySelectorAll('[data-testid="check-item-name"]').length > 0);
        const itemNames = withItems.length ? Array.from(withItems[0].querySelectorAll('[data-testid="check-item-name"]')).map(e => e.innerText.trim()) : [];
        return {
          ready: !!document.querySelector('[data-testid="card-back-labels-container"]'),
          labels, due: dueEl ? dueEl.innerText.trim().split('\n')[0] : null,
          sections: secs.length, withItems: withItems.length, itemNames,
          emptyIndexes: secs.map((s, i) => s.querySelectorAll('[data-testid="check-item-name"]').length === 0 ? i : -1).filter(i => i >= 0)
        };
      });
      if (state.ready) break;
      await page.waitForTimeout(500);
    }
    if (!state || !state.ready) { log.push('NOTLOADED ' + d.t); continue; }

    const wantL = [...d.l].sort().join('|');
    const gotL = [...state.labels].sort().join('|');
    const dueOk = !!state.due && state.due.startsWith(d.d.split('/')[0] === '11' ? 'Nov' : 'Dec') && state.due.replace(/[^0-9]/g, '').startsWith(String(parseInt(d.d.split('/')[1], 10)));
    const itemsOk = state.itemNames.length >= 3;
    let did = [];

    // 1. hapus checklist kosong
    let guard = 0;
    while (guard++ < 10) {
      const idx = await page.evaluate(() => {
        const secs = Array.from(document.querySelectorAll('[data-testid="checklist-section"]'));
        for (let i = secs.length - 1; i >= 0; i--) if (secs[i].querySelectorAll('[data-testid="check-item-name"]').length === 0) return i;
        return -1;
      });
      if (idx < 0) break;
      const sec = page.locator('[data-testid="checklist-section"]').nth(idx);
      await sec.locator('[data-testid="checklist-delete-button"]').click({ force: true });
      await page.waitForTimeout(700);
      const confirmBtn = page.getByRole('button', { name: /^(Delete|Delete checklist)$/ });
      if (await confirmBtn.count()) { try { await confirmBtn.last().click({ force: true }); } catch (e) {} }
      await page.waitForTimeout(1200);
      did.push('-empty');
    }

    // 2. label
    if (gotL !== wantL) {
      const labelsBtn = page.getByRole('button', { name: 'Labels', exact: true });
      if (await labelsBtn.count()) await labelsBtn.first().click({ force: true });
      else await page.getByRole('button', { name: 'Add a label' }).first().click({ force: true });
      await page.waitForTimeout(1000);
      const dlg = page.locator('[role="dialog"]').last();
      const more = dlg.getByRole('button', { name: 'Show more labels' });
      if (await more.count()) { await more.click({ force: true }); await page.waitForTimeout(700); }
      const items = await dlg.locator('li').evaluateAll(els => els.map(li => {
        const cb = li.querySelector('input[type=checkbox]');
        return { name: li.innerText.split('\n')[0].trim(), checked: cb ? cb.getAttribute('aria-checked') === 'true' : null };
      }));
      for (const l of d.l) {
        const f = items.find(x => x.name === l);
        if (f && f.checked === false) { await dlg.locator('li').filter({ hasText: l }).first().click({ force: true }); await page.waitForTimeout(400); did.push('+' + l); }
      }
      await page.getByRole('button', { name: 'Close popover' }).last().click({ force: true });
      await page.waitForTimeout(700);
    }

    // 3. checklist + item
    if (!itemsOk) {
      // pastikan ada checklist (bila belum ada sama sekali)
      let hasSection = await page.locator('[data-testid="checklist-section"]').count();
      if (!hasSection) {
        await page.getByRole('button', { name: 'Checklist', exact: true }).first().click({ force: true });
        await page.waitForTimeout(1000);
        await page.locator('input#id-checklist').fill('Checklist');
        await page.waitForTimeout(400);
        await page.locator('[data-testid="checklist-add-button"]').click({ force: true });
        await page.waitForTimeout(2200);
        did.push('+checklist');
      }
      for (const it of d.i) {
        const body = await page.evaluate(() => document.body.innerText);
        if (body.includes(it)) continue;
        const ta = page.locator('textarea[placeholder="Add an item"]').last();
        await ta.click({ force: true });
        await page.waitForTimeout(300);
        await page.keyboard.type(it);
        await page.waitForTimeout(200);
        await page.keyboard.press('Enter');
        await page.waitForTimeout(900);
        did.push('+item');
      }
    }

    // 4. due
    if (!dueOk) {
      const datesBtn = page.getByRole('button', { name: 'Dates', exact: true });
      if (await datesBtn.count()) {
        await datesBtn.first().click({ force: true });
        await page.waitForTimeout(1000);
        const din = page.locator('input[aria-label="Due date"]').last();
        await din.click({ force: true });
        await page.keyboard.press('Control+a');
        await page.keyboard.type(d.d);
        await page.waitForTimeout(400);
        await page.keyboard.press('Tab');
        await page.waitForTimeout(300);
        await page.mouse.move(5, 5);
        await page.locator('[data-testid="save-date-button"]').click({ force: true });
        await page.waitForTimeout(1500);
        did.push('+due');
      } else did.push('NO-DATES-BTN');
    }

    log.push((did.length ? did.join(',') : 'OK') + ' :: ' + d.t.slice(0, 22));
  }

  return log.join(' || ');
}
