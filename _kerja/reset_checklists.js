async (page) => {
  const BOARD = 'https://trello.com/b/S52XMkBA/sewakampus-mvp-pilot-kelompok-1';
  const ITEMS = {
    '1.1.1': ['Kunci daftar fitur MVP dan out-of-scope', 'Prioritaskan 21 paket kerja', 'Sign-off scope oleh sponsor'],
    '1.1.2': ['Buat repo dan branch protection', 'Konfigurasi CI lint dan test', 'Siapkan staging dan variabel lingkungan'],
    '1.1.3': ['Kumpulkan 20 barang contoh', 'Isi kategori, deskripsi, dan harga sewa', 'Validasi foto dan data pemilik'],
    '1.2.1': ['Konfigurasi realm dan client OIDC', 'Implementasi Authorization Code + PKCE', 'Uji login, logout, dan sesi kedaluwarsa'],
    '1.2.2': ['Buat formulir unggah KTM', 'Buat antrean verifikasi admin', 'Uji 10 pengajuan KTM'],
    '1.2.3': ['Buat halaman profil mahasiswa', 'Petakan lima peran', 'Uji akses per peran'],
    '1.3.1': ['Buat grid katalog dan filter kategori', 'Implementasi pencarian kata kunci', 'Uji 20 barang contoh'],
    '1.3.2': ['Tampilkan kalender per barang', 'Blokir tanggal dari booking aktif', 'Uji 20 kasus tanggal'],
    '1.3.3': ['Unggah hingga lima foto', 'Kompresi dan validasi ukuran', 'Buat halaman detail barang'],
    '1.6.1': ['Susun project charter', 'Kunci baseline jadwal dan biaya', 'Distribusikan rencana ke tim'],
    '1.6.2': ['Jalankan rapat mingguan', 'Perbarui progres dan EVM', 'Eskalasi hambatan'],
    '1.6.3': ['Review risk register', 'Perbarui contingency', 'Arsipkan dokumen penutupan'],
    '1.2.4': ['Catat aksi admin dan login', 'Aktifkan MFA untuk admin', 'Uji jejak audit'],
    '1.4.1': ['Buat formulir tanggal sewa', 'Kirim permintaan ke pemilik', 'Sediakan aksi setujui dan tolak'],
    '1.4.2': ['Hitung deposit dari harga sewa', 'Catat status deposit', 'Uji pengembalian deposit'],
    '1.5.2': ['Uji OWASP API Top 10 dasar', 'Uji 20 kasus akses negatif', 'Review audit log dan perbaikan'],
    '1.4.3': ['Buat formulir handover OUT', 'Buat formulir RETURN dengan foto kondisi', 'Uji 10 skenario handover'],
    '1.4.4': ['Buat review setelah RETURN', 'Simpan rating 1–5 dan komentar', 'Sediakan moderasi review admin'],
    '1.5.1': ['Jalankan unit test modul inti', 'Jalankan integration test alur booking', 'Catat dan tutup defect'],
    '1.5.3': ['Siapkan skenario UAT', 'Jalankan lima sesi mahasiswa dan satu admin', 'Kumpulkan sign-off pengguna'],
    '1.5.4': ['Perbaiki cacat prioritas', 'Deploy ke produksi', 'Serah terima dan dokumentasi']
  };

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

  for (const [title, href] of cards.slice(9)) {
    if (Date.now() - t0 > 80000) { log.push('STOP'); break; }
    const code = title.split(' - ')[0];
    const items = ITEMS[code];
    if (!items) { log.push('NO-ITEMS ' + code); continue; }

    await page.goto('https://trello.com' + href, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(2500);
    try {
      await page.locator('[data-testid="description-button"]').first().waitFor({ state: 'visible', timeout: 20000 });
    } catch (e) { log.push('NOLOAD ' + code); continue; }
    await page.waitForTimeout(3500);
    await page.evaluate(() => {
      document.querySelectorAll('div').forEach(d => { if (d.scrollHeight > d.clientHeight + 40 && d.clientHeight > 200) d.scrollTop = d.scrollHeight; });
    });
    await page.waitForTimeout(1200);

    const st = await page.evaluate(() => {
      const secs = Array.from(document.querySelectorAll('[data-testid="checklist-section"]'));
      const names = secs.map(s => Array.from(s.querySelectorAll('[data-testid="check-item-name"]')).map(e => e.innerText.trim()));
      return { count: secs.length, names };
    });

    const good = st.count === 1 && st.names[0].length === 3;
    if (good) { log.push('OK ' + code); continue; }

    // hapus semua checklist
    for (let g = 0; g < 12; g++) {
      const n = await page.locator('[data-testid="checklist-section"]').count();
      if (n === 0) break;
      const sec = page.locator('[data-testid="checklist-section"]').last();
      await sec.locator('[data-testid="checklist-delete-button"]').click({ force: true });
      await page.waitForTimeout(700);
      const confirmBtn = page.getByRole('button', { name: /^(Delete|Delete checklist)$/ });
      if (await confirmBtn.count()) { try { await confirmBtn.last().click({ force: true }); } catch (e) {} }
      await page.waitForTimeout(1300);
    }
    const left = await page.locator('[data-testid="checklist-section"]').count();
    if (left !== 0) { log.push('DELFAIL ' + code + ':' + left); continue; }

    await page.getByRole('button', { name: 'Checklist', exact: true }).first().click({ force: true });
    await page.waitForTimeout(1200);
    await page.locator('input#id-checklist').fill('Checklist');
    await page.waitForTimeout(500);
    await page.locator('[data-testid="checklist-add-button"]').click({ force: true });
    await page.waitForTimeout(2500);

    for (const it of items) {
      const ta = page.locator('textarea[placeholder="Add an item"]').last();
      await ta.click({ force: true });
      await page.waitForTimeout(350);
      await page.keyboard.type(it);
      await page.waitForTimeout(250);
      await page.keyboard.press('Enter');
      await page.waitForTimeout(1000);
    }
    const after = await page.evaluate(() => Array.from(document.querySelectorAll('[data-testid="checklist-section"]')).map(s => Array.from(s.querySelectorAll('[data-testid="check-item-name"]')).length));
    log.push('FIX ' + code + ' sections=' + after.length + ' items=' + after.join('/'));
  }

  return log.join(' | ');
}
