/*
  File JavaScript khusus halaman Museum.
  Dulu semua fungsi ini tercampur di 1 file script.js besar,
  sekarang tiap halaman cuma membawa fungsi yang dia pakai saja.
*/
/*
  Cara kerja file ini (museum.js):
  - Setiap kartu koleksi di museum.html punya onclick yang memanggil
    showDetail(nama, deskripsi, harga, jenis) dengan data kartu itu sendiri.
  - Fungsi showDetail menulis data itu ke kotak detail (#museumDetail)
    pakai innerHTML, lalu menambahkan class 'show' supaya kotaknya muncul.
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
   MUSEUM: TAMPILKAN DETAIL SAAT KARTU DIKLIK
   ============================================================ */
function showDetail(nama, deskripsi, harga, jenis) {
  const box = document.getElementById('museumDetail');
  if (!box) return;

  box.innerHTML = `
    <h3>${nama}</h3>
    <p>${deskripsi}</p>
    <div class="meta">
      <span>💰 Harga: <b>${harga}</b></span>
      <span>⚙️ Jenis: <b>${jenis}</b></span>
      <span>📍 Arsip: <b>Server ID-JKT-01</b></span>
    </div>
  `;
  box.classList.add('show');
  box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

/* Daftarkan fungsi ke window supaya bisa dipanggil dari onclick di HTML */
window.showDetail = showDetail;
