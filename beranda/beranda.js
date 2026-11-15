/*
  File JavaScript khusus halaman Beranda.
  Dulu semua fungsi ini tercampur di 1 file script.js besar,
  sekarang tiap halaman cuma membawa fungsi yang dia pakai saja.
*/
/*
  Cara kerja file ini (beranda.js):
  1. Jam di kotak info server diperbarui tiap 1 detik (setInterval),
     diambil dari jam perangkat pengunjung tapi ditampilkan dalam zona WIB.
  2. Angka statistik (koleksi, analisis, pengunjung, uptime) dianimasikan
     naik dari 0 sampai angka target pas halaman selesai dimuat (event load).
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
   JAM WIB REALTIME DI HERO
   ============================================================ */
function updateJamWIB() {
  const el = document.getElementById('serverInfo');
  if (!el) return;
  const now = new Date();
  const jam = now.toLocaleTimeString('id-ID', {
    timeZone: 'Asia/Jakarta',
    hour12: false
  });
  el.innerHTML = `🖥️ Server: Jakarta • ⏱️ Latensi: ~12 ms • 🕐 WIB: <b>${jam}</b> • 🌐 Domain: <code>audioamp-lab.id</code>`;
}
setInterval(updateJamWIB, 1000);
updateJamWIB();

/* ============================================================
   ANIMASI STATISTIK COUNT-UP
   ============================================================ */
function countUp(el, target, suffix = '') {
  if (!el) return;
  let current = 0;
  const step = Math.max(1, Math.floor(target / 50));
  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = current + suffix;
  }, 30);
}

function animasiStatistik() {
  countUp(document.getElementById('statKoleksi'), 50);
  countUp(document.getElementById('statAnalisis'), 128);
  countUp(document.getElementById('statPengunjung'), 1340);
  countUp(document.getElementById('statUptime'), 99, '%');
}

/* Jalankan saat halaman pertama load */
window.addEventListener('load', () => {
  animasiStatistik();

  // Log status server di console
  console.log('%c🇮🇩 AudioAmp Lab — Lab Server Indonesia', 'color:#ff8c00; font-weight:bold; font-size:14px;');
  console.log('  🟢 ID-JKT-01 (Jakarta)  — 12 ms');
  console.log('  🟢 ID-SUB-02 (Surabaya) — 25 ms');
  console.log('  🟢 ID-MKS-03 (Makassar) — 35 ms');
  console.log('  🟢 ID-DPS-04 (Denpasar) — 28 ms');
  console.log('%c✅ Semua sistem beroperasi normal.', 'color:#00ff88; font-weight:bold;');
});
