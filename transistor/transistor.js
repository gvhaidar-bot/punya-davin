/*
  File JavaScript khusus halaman Transistor.
  Dulu semua fungsi ini tercampur di 1 file script.js besar,
  sekarang tiap halaman cuma membawa fungsi yang dia pakai saja.
*/
/*
  Cara kerja file ini (transistor.js):
  - Tombol "Simulasi Output Transistor" memanggil simulasi('transistor').
  - Kotak hasil diisi tulisan "memproses..." dulu, lalu setTimeout
    menunda 1 detik (seolah-olah server sedang memproses sinyal)
    sebelum hasil simulasinya ditampilkan.
  - Fungsinya sama persis dengan di tabung.js, beda di cabang hasilnya saja.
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
   SIMULASI OUTPUT TABUNG & TRANSISTOR
   ============================================================ */
function simulasi(jenis) {
  const outId = jenis === 'tabung' ? 'outputTabung' : 'outputTransistor';
  const box = document.getElementById(outId);
  if (!box) return;

  box.classList.add('show');
  box.innerHTML = '⏳ Memproses sinyal melalui server ID-JKT-01...';

  setTimeout(() => {
    if (jenis === 'tabung') {
      box.innerHTML = `
        <strong>🎵 Output Simulasi Tabung Vakum:</strong><br>
        Input   : 1 kHz Sine, 0.5V<br>
        Output  : 12V (gain 24x)<br>
        THD     : 2.4% (even harmonics dominan)<br>
        Karakter: Hangat, smooth, kompresi natural<br>
        Server  : ID-JKT-01 (12 ms)<br>
        <span style="color:#ff8c00">▶ Suara: "Warm & Vintage"</span>
      `;
    } else {
      box.innerHTML = `
        <strong>🎵 Output Simulasi Transistor:</strong><br>
        Input   : 1 kHz Sine, 0.5V<br>
        Output  : 20V (gain 40x)<br>
        THD     : 0.02% (sangat rendah)<br>
        Karakter: Bersih, detail, presisi<br>
        Server  : ID-JKT-01 (12 ms)<br>
        <span style="color:#00d4ff">▶ Suara: "Clean & Modern"</span>
      `;
    }
  }, 1000);
}

/* Daftarkan fungsi ke window supaya bisa dipanggil dari onclick di HTML */
window.simulasi = simulasi;
