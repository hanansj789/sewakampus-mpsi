async (page) => {
  const BOARD = 'https://trello.com/b/S52XMkBA/sewakampus-mvp-pilot-kelompok-1';
  const DATA = [
    { t: '1.1.1 - Finalisasi Scope Pilot dan Backlog', list: 'Sprint 1', l: ['Kritis', 'PM', 'Dokumen'], d: 'Nov 16', i: ['Kunci daftar fitur MVP dan out-of-scope', 'Prioritaskan 21 paket kerja', 'Sign-off scope oleh sponsor'] },
    { t: '1.1.2 - Setup Repo, CI/CD, dan Environment', list: 'Sprint 1', l: ['Backend', 'Setup'], d: 'Nov 17', i: ['Buat repo dan branch protection', 'Konfigurasi CI lint dan test', 'Siapkan staging dan variabel lingkungan'] },
    { t: '1.1.3 - Penyiapan Data Kampus, Kategori, dan Barang Contoh', list: 'Sprint 1', l: ['Kritis', 'Konten', 'Setup'], d: 'Nov 17', i: ['Kumpulkan 20 barang contoh', 'Isi kategori, deskripsi, dan harga sewa', 'Validasi foto dan data pemilik'] },
    { t: '1.2.1 - Modul SSO Keycloak dan Sesi', list: 'Sprint 1', l: ['Backend', 'Modul'], d: 'Nov 19', i: ['Konfigurasi realm dan client OIDC', 'Implementasi Authorization Code + PKCE', 'Uji login, logout, dan sesi kedaluwarsa'] },
    { t: '1.2.2 - Modul KTM Fallback dan Verifikasi Admin', list: 'Sprint 1', l: ['Backend', 'Modul'], d: 'Nov 23', i: ['Buat formulir unggah KTM', 'Buat antrean verifikasi admin', 'Uji 10 pengajuan KTM'] },
    { t: '1.2.3 - Modul Profil dan Peran', list: 'Sprint 1', l: ['Backend', 'Modul'], d: 'Nov 20', i: ['Buat halaman profil mahasiswa', 'Petakan lima peran', 'Uji akses per peran'] },
    { t: '1.3.1 - Modul Katalog Barang dan Pencarian', list: 'Sprint 1', l: ['Kritis', 'Frontend', 'Modul'], d: 'Nov 19', i: ['Buat grid katalog dan filter kategori', 'Implementasi pencarian kata kunci', 'Uji 20 barang contoh'] },
    { t: '1.3.2 - Modul Kalender Ketersediaan', list: 'Sprint 1', l: ['Kritis', 'Backend', 'Modul'], d: 'Nov 24', i: ['Tampilkan kalender per barang', 'Blokir tanggal dari booking aktif', 'Uji 20 kasus tanggal'] },
    { t: '1.3.3 - Modul Unggah Foto dan Detail Barang', list: 'Sprint 1', l: ['Frontend', 'Modul'], d: 'Nov 20', i: ['Unggah hingga lima foto', 'Kompresi dan validasi ukuran', 'Buat halaman detail barang'] },
    { t: '1.6.1 - Project Charter dan Rencana', list: 'Sprint 1', l: ['PM', 'Dokumen'], d: 'Nov 16', i: ['Susun project charter', 'Kunci baseline jadwal dan biaya', 'Distribusikan rencana ke tim'] },
    { t: '1.6.2 - Monitoring dan Laporan Mingguan', list: 'Sprint 1', l: ['PM', 'Dokumen'], d: 'Nov 18', i: ['Jalankan rapat mingguan', 'Perbarui progres dan EVM', 'Eskalasi hambatan'] },
    { t: '1.6.3 - Pengelolaan Risiko dan Penutupan', list: 'Sprint 1', l: ['PM', 'Dokumen'], d: 'Nov 17', i: ['Review risk register', 'Perbarui contingency', 'Arsipkan dokumen penutupan'] },
    { t: '1.2.4 - Audit Log dan MFA Admin', list: 'Sprint 2', l: ['Backend', 'Modul'], d: 'Nov 24', i: ['Catat aksi admin dan login', 'Aktifkan MFA untuk admin', 'Uji jejak audit'] },
    { t: '1.4.1 - Modul Booking dan Persetujuan Pemilik', list: 'Sprint 2', l: ['Kritis', 'Backend', 'Modul'], d: 'Nov 26', i: ['Buat formulir tanggal sewa', 'Kirim permintaan ke pemilik', 'Sediakan aksi setujui dan tolak'] },
    { t: '1.4.2 - Modul Deposit Simulasi', list: 'Sprint 2', l: ['Kritis', 'Backend', 'Modul'], d: 'Nov 27', i: ['Hitung deposit dari harga sewa', 'Catat status deposit', 'Uji pengembalian deposit'] },
    { t: '1.5.2 - Security Check OWASP dan Uji Peran', list: 'Sprint 2', l: ['QA', 'Test'], d: 'Nov 26', i: ['Uji OWASP API Top 10 dasar', 'Uji 20 kasus akses negatif', 'Review audit log dan perbaikan'] },
    { t: '1.4.3 - Modul Serah Terima OUT/RETURN', list: 'Sprint 3', l: ['Kritis', 'Backend', 'Modul'], d: 'Dec 2', i: ['Buat formulir handover OUT', 'Buat formulir RETURN dengan foto kondisi', 'Uji 10 skenario handover'] },
    { t: '1.4.4 - Modul Review dan Rating', list: 'Sprint 3', l: ['Kritis', 'Frontend', 'Modul'], d: 'Dec 3', i: ['Buat review setelah RETURN', 'Simpan rating 1–5 dan komentar', 'Sediakan moderasi review admin'] },
    { t: '1.5.1 - Unit dan Integration Test', list: 'Sprint 3', l: ['Kritis', 'QA', 'Test'], d: 'Dec 7', i: ['Jalankan unit test modul inti', 'Jalankan integration test alur booking', 'Catat dan tutup defect'] },
    { t: '1.5.3 - UAT 5 Mahasiswa dan 1 Admin', list: 'Sprint 4', l: ['Kritis', 'PM', 'Test'], d: 'Dec 9', i: ['Siapkan skenario UAT', 'Jalankan lima sesi mahasiswa dan satu admin', 'Kumpulkan sign-off pengguna'] },
    { t: '1.5.4 - Perbaikan Cacat, Deployment, dan Serah Terima', list: 'Sprint 4', l: ['Kritis', 'Backend', 'Deploy'], d: 'Dec 11', i: ['Perbaiki cacat prioritas', 'Deploy ke produksi', 'Serah terima dan dokumentasi'] }
  ];

  await page.goto(BOARD, { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(2000);
  await page.locator('a[data-testid="card-name"]').first().waitFor({ state: 'visible', timeout: 25000 });
  await page.waitForTimeout(1500);
  const hrefs = await page.evaluate(() => {
    const map = {};
    document.querySelectorAll('a[data-testid="card-name"]').forEach(a => { map[a.innerText.trim()] = a.getAttribute('href'); });
    return map;
  });

  const problems = [];
  let ok = 0;
  for (const d of DATA) {
    const href = hrefs[d.t];
    if (!href) { problems.push('TIDAK ADA: ' + d.t); continue; }
    await page.goto('https://trello.com' + href, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(2500);
    try { await page.locator('[data-testid="description-button"]').first().waitFor({ state: 'visible', timeout: 20000 }); }
    catch (e) { problems.push('GAGAL MUAT: ' + d.t); continue; }
    await page.waitForTimeout(3000);
    await page.evaluate(() => { document.querySelectorAll('div').forEach(x => { if (x.scrollHeight > x.clientHeight + 40 && x.clientHeight > 200) x.scrollTop = x.scrollHeight; }); });
    await page.waitForTimeout(900);

    const got = await page.evaluate(() => {
      const labels = Array.from(document.querySelectorAll('[data-testid="card-label"]')).map(e => e.innerText.trim());
      const dueEl = document.querySelector('[data-testid="due-date-badge-with-date-range-picker"]');
      const secs = Array.from(document.querySelectorAll('[data-testid="checklist-section"]'));
      const items = [];
      secs.forEach(s => s.querySelectorAll('[data-testid="check-item-name"]').forEach(e => items.push(e.innerText.trim())));
      const listBtn = document.querySelector('button[aria-label*="currently in"]');
      return { labels, due: dueEl ? dueEl.innerText.trim().split('\n')[0] : null, sections: secs.length, items, list: listBtn ? listBtn.innerText.trim() : null };
    });

    const wantL = [...d.l].sort().join('|');
    const gotL = [...got.labels].sort().join('|');
    const wantI = [...d.i].sort().join('|');
    const gotI = [...got.items].sort().join('|');
    const okAll = got.list === d.list && gotL === wantL && !!got.due && got.due.startsWith(d.d) && got.sections === 1 && gotI === wantI;
    if (okAll) ok++;
    else problems.push([d.t.split(' - ')[0], 'list=' + got.list, 'labels=' + got.labels.join(','), 'due=' + got.due, 'cl=' + got.sections, 'items=' + got.items.length].join(';'));
  }
  return 'LENGKAP=' + ok + '/' + DATA.length + ' | GAGAL: ' + (problems.length ? problems.join(' || ') : '-');
}
