/*
  File JavaScript khusus halaman Server.
  Dulu semua fungsi ini tercampur di 1 file script.js besar,
  sekarang tiap halaman cuma membawa fungsi yang dia pakai saja.
*/
/*
  Cara kerja file ini (server.js):
  - Tombol "Cek Status Server" memanggil cekServer().
  - Data 4 node server disimpan di array 'servers' (nama, latensi, status, load).
  - Setelah jeda 1,2 detik (setTimeout, pura-puranya sedang memeriksa),
    array itu diloop dan hasilnya ditulis jadi HTML di kotak #serverOutput,
    lengkap dengan jam pemeriksaan dalam WIB.
*/

/* ====== TOMBOL HAMBURGER (MENU DI HP) ======
   Bagian ini ada di semua file JS halaman, karena navbar-nya sama. */
// Ambil tombol hamburger (ikon garis tiga) dari navbar
const hamburger = document.getElementById('hamburger');

// Kalau tombolnya ketemu, pasang pendengar klik
if (hamburger) {
  hamburger.addEventListener('click', () => {
    // Tambah/hapus class 'open' di daftar menu:
    // kalau 'open' ada menu ditampilkan (diatur di CSS), kalau tidak menu sembunyi
    document.getElementById('navMenu').classList.toggle('open');
  });
}

/* ============================================================
   CEK STATUS SERVER INDONESIA
   ============================================================ */
function cekServer() {
  const out = document.getElementById('serverOutput');
  if (!out) return;

  out.classList.add('show');
  out.innerHTML = '⏳ Memeriksa status 4 node server Indonesia...';

  const servers = [
    { nama: 'ID-JKT-01 (Jakarta)',   latensi: 12, status: 'Online', load: 92 },
    { nama: 'ID-SUB-02 (Surabaya)',  latensi: 25, status: 'Online', load: 88 },
    { nama: 'ID-MKS-03 (Makassar)',  latensi: 35, status: 'Online', load: 85 },
    { nama: 'ID-DPS-04 (Denpasar)',  latensi: 28, status: 'Online', load: 90 },
  ];

  setTimeout(() => {
    let html = '<strong>🇮🇩 Status Lab Server Indonesia:</strong><br><br>';
    servers.forEach(s => {
      const dot = s.status === 'Online' ? '🟢' : '🔴';
      html += `${dot} <b>${s.nama}</b><br>`;
      html += `&nbsp;&nbsp;&nbsp;Latensi: <span style="color:#00d4ff">${s.latensi} ms</span> • `;
      html += `Load: <span style="color:#00ff88">${s.load}%</span> • `;
      html += `Status: <span style="color:#00ff88">${s.status}</span><br><br>`;
    });
    html += `<em>✅ Semua node beroperasi normal. Dicek pada ${new Date().toLocaleString('id-ID', { timeZone: 'Asia/Jakarta' })} WIB.</em>`;
    out.innerHTML = html;
  }, 1200);
}

/* Daftarkan fungsi ke window supaya bisa dipanggil dari onclick di HTML */
window.cekServer = cekServer;
