async (page) => {
  const BOARD = 'https://trello.com/b/S52XMkBA/sewakampus-mvp-pilot-kelompok-1';
  const LABELS = ['Kritis', 'Backend', 'Frontend', 'QA', 'PM', 'Konten', 'Dokumen', 'Setup', 'Modul', 'Test', 'Deploy'];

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

  const collect = () => page.evaluate((names) => {
    const out = [];
    document.querySelectorAll('a[data-testid="card-name"]').forEach((a) => {
      const card = a.closest('[data-testid="trello-card"]');
      const text = card ? card.innerText : '';
      const hasLabel = names.some(n => text.split('\n').map(s => s.trim()).includes(n));
      const hasDue = /\b(Nov|Dec)\s+\d{1,2}\b/.test(text);
      const hasChecklist = /\b\d+\/3\b/.test(text);
      out.push({ title: a.innerText.trim(), href: a.getAttribute('href'), complete: hasDue && hasChecklist });
    });
    return out;
  }, LABELS);

  const configure = async (d, url) => {
    const res = { title: d.t, steps: [] };
    try {
      await page.goto('https://trello.com' + url, { waitUntil: 'domcontentloaded' });
      await page.waitForTimeout(2000);
      await page.getByRole('button', { name: 'Checklist', exact: true }).first().waitFor({ state: 'visible', timeout: 20000 });
      await page.waitForTimeout(600);
      const labelsBtn = page.getByRole('button', { name: 'Labels', exact: true });
      if (await labelsBtn.count()) await labelsBtn.first().click({ force: true });
      else await page.getByRole('button', { name: 'Add a label' }).first().click({ force: true });
      await page.waitForTimeout(1200);
      const dlg = page.locator('[role="dialog"]').last();
      const more = dlg.getByRole('button', { name: 'Show more labels' });
      if (await more.count()) { await more.click({ force: true }); await page.waitForTimeout(700); }
      const st = await dlg.locator('li').evaluateAll(els => els.map(li => {
        const cb = li.querySelector('input[type=checkbox]');
        return { name: li.innerText.split('\n')[0].trim(), checked: cb ? cb.getAttribute('aria-checked') === 'true' : null };
      }));
      for (const l of d.l) {
        const found = st.find(x => x.name === l);
        if (found && found.checked === false) {
          await dlg.locator('li').filter({ hasText: l }).first().click({ force: true });
          await page.waitForTimeout(450);
          res.steps.push('label:' + l);
        }
      }
      await page.getByRole('button', { name: 'Close popover' }).last().click({ force: true });
      await page.waitForTimeout(700);
      let hasItemBox = await page.locator('textarea[placeholder="Add an item"]').count();
      if (!hasItemBox) {
        await page.getByRole('button', { name: 'Checklist', exact: true }).first().click({ force: true });
        await page.waitForTimeout(1000);
        await page.locator('input#id-checklist').fill('Checklist');
        await page.waitForTimeout(400);
        await page.locator('[data-testid="checklist-add-button"]').click({ force: true });
        await page.waitForTimeout(2000);
        hasItemBox = await page.locator('textarea[placeholder="Add an item"]').count();
        res.steps.push(hasItemBox ? 'checklist-created' : 'checklist-create-failed');
      }
      if (hasItemBox) {
        let bodyText = await page.evaluate(() => document.body.innerText);
        for (const it of d.i) {
          if (bodyText.includes(it)) continue;
          const ta = page.locator('textarea[placeholder="Add an item"]').last();
          await ta.click({ force: true });
          await page.waitForTimeout(300);
          await page.keyboard.type(it);
          await page.waitForTimeout(200);
          await page.keyboard.press('Enter');
          await page.waitForTimeout(900);
          bodyText += ' ' + it;
        }
        res.steps.push('items');
      }
      const datesBtn = page.getByRole('button', { name: 'Dates', exact: true });
      if (await datesBtn.count()) {
        await datesBtn.first().click({ force: true });
        await page.waitForTimeout(1100);
        const din = page.locator('input[aria-label="Due date"]').last();
        await din.click({ force: true });
        await page.keyboard.press('Control+a');
        await page.keyboard.type(d.d);
        await page.waitForTimeout(400);
        await page.keyboard.press('Tab');
        await page.waitForTimeout(400);
        await page.mouse.move(5, 5);
        await page.locator('[data-testid="save-date-button"]').click({ force: true });
        await page.waitForTimeout(1600);
        res.steps.push('due:' + d.d);
      } else res.steps.push('due-present');
    } catch (e) {
      res.error = String(e).slice(0, 200).replace(/\n/g, ' ');
    }
    return res;
  };

  await page.goto(BOARD, { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(3000);

  const byTitle = new Map();
  const merge = (arr) => arr.forEach(c => { if (!byTitle.has(c.title)) byTitle.set(c.title, c); else if (c.complete) byTitle.set(c.title, c); });
  merge(await collect());
  for (let step = 0; step < 10; step++) {
    await page.evaluate(() => {
      document.querySelectorAll('[data-testid="list"]').forEach(list => {
        const sc = Array.from(list.querySelectorAll('div')).find(d => d.scrollHeight > d.clientHeight + 20 && d.clientHeight > 100);
        if (sc) sc.scrollTop = sc.scrollTop + 400;
      });
    });
    await page.waitForTimeout(500);
    merge(await collect());
  }

  const state = DATA.map(d => {
    const c = byTitle.get(d.t);
    return { title: d.t, href: c ? c.href : null, complete: c ? c.complete : false };
  });

  const pending = state.filter(s => !s.complete && s.href);
  const todo = pending.slice(0, 3);
  const done = [];
  for (const p of todo) {
    const d = DATA.find(x => x.t === p.title);
    done.push(await configure(d, p.href));
  }

  return JSON.stringify({
    totalCards: byTitle.size,
    completeBefore: state.filter(s => s.complete).length,
    pendingBefore: pending.length,
    processed: done,
    missing: state.filter(s => !s.href).map(s => s.title),
    remaining: pending.length - todo.length
  });
}
