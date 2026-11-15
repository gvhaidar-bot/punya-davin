/*
  File JavaScript khusus halaman Analisis.
  Dulu semua fungsi ini tercampur di 1 file script.js besar,
  sekarang tiap halaman cuma membawa fungsi yang dia pakai saja.
*/
/*
  Cara kerja file ini (analisis.js):
  - Semua data perbandingan disimpan di 1 objek bernama dataAnalisis,
    kuncinya: thd, efisiensi, harga, suara.
  - Klik tombol analisis memanggil tampilAnalisis(kunci), lalu fungsi itu
    mengambil judul + isi HTML dari objek dan menampilkannya di #analisisOutput.
  - Batang perbandingannya cuma div yang lebarnya diatur pakai persen.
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
   ANALISIS INTERAKTIF
   ============================================================ */
const dataAnalisis = {
  thd: {
    judul: 'Distorsi Harmonik Total (THD)',
    konten: `
      <p><b>Tabung Vakum:</b> THD 1–5% (even harmonics → terdengar "musikal")</p>
      <div class="bar" style="width:60%; background:linear-gradient(90deg,#ff8c00,#ffb347)"></div>
      <span class="bar-label">Tabung: 3%</span>
      <p style="margin-top:1rem"><b>Transistor:</b> THD 0.001–0.1% (odd harmonics → terdengar "kering")</p>
      <div class="bar" style="width:10%; background:linear-gradient(90deg,#00d4ff,#00ffcc)"></div>
      <span class="bar-label">Transistor: 0.02%</span>
    `
  },
  efisiensi: {
    judul: 'Efisiensi Daya',
    konten: `
      <p><b>Tabung Vakum:</b> 20–40% (banyak energi jadi panas)</p>
      <div class="bar" style="width:35%; background:linear-gradient(90deg,#ff8c00,#ffb347)"></div>
      <span class="bar-label">Tabung: ~35%</span>
      <p style="margin-top:1rem"><b>Transistor:</b> 50–80% (jauh lebih efisien)</p>
      <div class="bar" style="width:75%; background:linear-gradient(90deg,#00d4ff,#00ffcc)"></div>
      <span class="bar-label">Transistor: ~75%</span>
    `
  },
  harga: {
    judul: 'Biaya Produksi & Perawatan',
    konten: `
      <p><b>Tabung Vakum:</b> Mahal — tabung perlu diganti tiap 2000–5000 jam</p>
      <div class="bar" style="width:85%; background:linear-gradient(90deg,#ff8c00,#ffb347)"></div>
      <span class="bar-label">Biaya: Tinggi (Rp 5jt – 50jt)</span>
      <p style="margin-top:1rem"><b>Transistor:</b> Murah — komponen tahan lama</p>
      <div class="bar" style="width:30%; background:linear-gradient(90deg,#00d4ff,#00ffcc)"></div>
      <span class="bar-label">Biaya: Rendah (Rp 500rb – 10jt)</span>
    `
  },
  suara: {
    judul: 'Karakter Suara',
    konten: `
      <p><b>Tabung Vakum:</b> Hangat, smooth, "3D", distorsi natural saat overdrive</p>
      <div class="bar" style="width:90%; background:linear-gradient(90deg,#ff8c00,#ffb347)"></div>
      <span class="bar-label">Skor Kehangatan: 9/10</span>
      <p style="margin-top:1rem"><b>Transistor:</b> Bersih, detail, presisi, headroom besar</p>
      <div class="bar" style="width:85%; background:linear-gradient(90deg,#00d4ff,#00ffcc)"></div>
      <span class="bar-label">Skor Kejernihan: 8.5/10</span>
    `
  }
};

function tampilAnalisis(key) {
  const box = document.getElementById('analisisOutput');
  const data = dataAnalisis[key];
  if (!box || !data) return;

  box.innerHTML = `<h3>${data.judul}</h3>${data.konten}`;
  box.style.animation = 'none';
  void box.offsetWidth;
  box.style.animation = 'fadeIn 0.5s';
}

/* Daftarkan fungsi ke window supaya bisa dipanggil dari onclick di HTML */
window.tampilAnalisis = tampilAnalisis;
