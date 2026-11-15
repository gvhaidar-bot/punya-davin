# AudioAmp Lab

Website museum digital & analisis penguat sinyal audio (tabung vakum vs transistor), di-host di Lab Server Indonesia. Buka `index.html` di browser, nanti otomatis diarahkan ke halaman Beranda.

## Struktur

Setiap halaman punya folder sendiri berisi HTML, CSS, dan JS-nya masing-masing, supaya gampang dirawat dan gampang dijelaskan bagian per bagian. Semua file sudah dikasih komentar berbahasa Indonesia.

```
punya-davin/
├── index.html            → pengalihan ke beranda/beranda.html
├── beranda/
│   ├── beranda.html      → hero + statistik animasi + kartu unggulan
│   ├── beranda.css
│   └── beranda.js        → jam WIB realtime + animasi angka statistik naik (count-up)
├── museum/
│   ├── museum.html       → 4 koleksi penguat bersejarah, klik kartu untuk detail
│   ├── museum.css
│   └── museum.js         → menampilkan detail koleksi yang diklik
├── tabung/
│   ├── tabung.html       → penjelasan penguat tabung vakum + simulasi output
│   ├── tabung.css
│   └── tabung.js         → simulasi output tabung (jeda 1 detik pakai setTimeout)
├── transistor/
│   ├── transistor.html   → penjelasan penguat transistor + simulasi output
│   ├── transistor.css
│   └── transistor.js     → simulasi output transistor
├── analisis/
│   ├── analisis.html     → perbandingan tabung vs transistor + tabel parameter
│   ├── analisis.css
│   └── analisis.js       → data perbandingan dalam objek + batang persen
├── server/
│   ├── server.html       → 4 node Lab Server Indonesia
│   ├── server.css
│   └── server.js         → cek status semua node (simulasi)
├── kontak/
│   ├── kontak.html       → form nama, email, pesan
│   ├── kontak.css
│   └── kontak.js         → kirim pesan (simulasi) + pesan sukses
└── davin/
    ├── davin.html        → program deret bilangan (terpisah dari web utama)
    ├── davin.css
    └── davin.js          → hitung bilangan yang habis dibagi 2 dan 3
```

## Halaman

| # | Halaman | Folder | Isi |
|---|---------|--------|-----|
| 1 | Beranda | `beranda/` | Hero, statistik, produk unggulan |
| 2 | Museum | `museum/` | Koleksi penguat audio bersejarah |
| 3 | Tabung | `tabung/` | Penguat tabung vakum + simulasi |
| 4 | Transistor | `transistor/` | Penguat transistor + simulasi |
| 5 | Analisis | `analisis/` | Perbandingan teknis + tabel |
| 6 | Server | `server/` | Node Lab Server Indonesia |
| 7 | Kontak | `kontak/` | Form kontak |

Warna: latar `#0d1117`, aksen oranye `#ff8c00`, aksen biru `#00d4ff`. Font: Orbitron (judul) + Poppins (isi).

## Cara kerja singkat (buat bahan presentasi)

- **HTML** = isi & struktur halaman (judul, paragraf, gambar, tombol, form).
- **CSS** = tampilan (warna, ukuran, tata letak). Aturan bersama (navbar, footer, tombol) ada di semua file CSS; aturan khusus cuma ada di file CSS halamannya.
- **JavaScript** = interaksi. Contohnya: menu hamburger di HP, detail museum pas kartu diklik, simulasi output, analisis interaktif, cek status server, form kontak, jam WIB, dan animasi angka statistik.
- Dulu website ini 1 file HTML besar dengan sistem SPA (ganti halaman pakai JavaScript tanpa pindah file). Sekarang tiap halaman file sendiri-sendiri dan link navbar menuju file halaman lain (`../museum/museum.html`, dst.), jadi strukturnya lebih gampang diikuti.
- Angka latensi, status server, dan pengiriman pesan kontak sifatnya **simulasi** (datanya ditulis di JavaScript, belum dari server beneran).

## Catatan perubahan

- `style.css` lama terpotong di tengah aturan footer, jadi aturan footer (`.footer-grid`, `.copyright`, dll.) dilengkapi di struktur baru ini sekalian ditambah tampilan menu HP (`@media max-width 768px`) yang sebelumnya belum ada.
