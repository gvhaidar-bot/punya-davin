/*
  File JavaScript khusus halaman Kontak.
  Dulu semua fungsi ini tercampur di 1 file script.js besar,
  sekarang tiap halaman cuma membawa fungsi yang dia pakai saja.
*/
/*
  Cara kerja file ini (kontak.js):
  - Form di kontak.html memakai onsubmit="kirimPesan(event)".
  - e.preventDefault() mencegah halaman reload (perilaku bawaan form),
    lalu isi nama/email/pesan dibaca dari kotak isiannya.
  - Setelah jeda 1,2 detik, pesan sukses ditampilkan dan form dikosongkan
    pakai e.target.reset(). Ini masih simulasi, belum terkirim ke server beneran.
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
   FORM KONTAK
   ============================================================ */
function kirimPesan(e) {
  e.preventDefault();
  const nama = document.getElementById('nama').value;
  const email = document.getElementById('email').value;
  const pesan = document.getElementById('pesan').value;
  const out = document.getElementById('kontakOutput');
  if (!out) return;

  out.classList.add('show');
  out.innerHTML = '⏳ Mengirim pesan ke admin@audioamp-lab.id...';

  setTimeout(() => {
    out.innerHTML = `
      ✅ <strong>Pesan Terkirim!</strong><br>
      Terima kasih <b>${nama}</b> (${email}).<br>
      Pesan Anda: "${pesan}"<br>
      <em>Tim AudioAmp Lab akan membalas dalam 1×24 jam (WIB).</em>
    `;
    e.target.reset();
  }, 1200);
}

/* Daftarkan fungsi ke window supaya bisa dipanggil dari onsubmit di HTML */
window.kirimPesan = kirimPesan;
