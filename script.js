/* ============================================================
   AUDIOAMP LAB — Script.js
   Sistem SPA: Setiap klik menu = tampil halaman penuh
   ============================================================ */

/* ====== STATE HALAMAN ====== */
const pages = ['beranda', 'museum', 'tabung', 'transistor', 'analisis', 'server', 'kontak'];
let currentPage = 'beranda';

/* ====== NAVIGASI ANTAR HALAMAN ====== */
function navigateTo(pageName) {
  if (!pages.includes(pageName)) return;

  // Sembunyikan semua halaman
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));

  // Tampilkan halaman target
  const target = document.getElementById('page-' + pageName);
  if (target) {
    target.classList.add('active');
    // Scroll ke atas saat ganti halaman
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Update tombol navigasi aktif
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.toggle('active', link.dataset.page === pageName);
  });

  // Tutup menu mobile
  document.getElementById('navMenu').classList.remove('open');

  currentPage = pageName;

  // Trigger animasi ulang
  if (target) {
    target.style.animation = 'none';
    void target.offsetWidth;
    target.style.animation = 'pageEnter 0.4s ease';
  }
}

/* ====== EVENT LISTENER NAVBAR ====== */
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    navigateTo(link.dataset.page);
  });
});

/* ====== HAMBURGER MENU (MOBILE) ====== */
const hamburger = document.getElementById('hamburger');
if (hamburger) {
  hamburger.addEventListener('click', () => {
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

/* ============================================================
   EXPOSE FUNGSI KE GLOBAL (untuk onclick di HTML)
   ============================================================ */
window.navigateTo = navigateTo;
window.showDetail = showDetail;
window.simulasi = simulasi;
window.tampilAnalisis = tampilAnalisis;
window.cekServer = cekServer;
window.kirimPesan = kirimPesan;