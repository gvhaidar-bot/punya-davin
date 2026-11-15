/*
  File JavaScript untuk program deret bilangan (davin.html).

  Cara kerja programnya:
  1. User dikasih 2x prompt: nilai awal dan nilai akhir.
  2. Program berjalan dari awal ke akhir (bisa maju, bisa mundur
     kalau nilai awalnya lebih besar dari nilai akhir).
  3. Bilangan yang habis dibagi 2 DAN habis dibagi 3 dikumpulkan,
     lalu ditampilkan beserta jumlah bilangan dan jumlah nilainya.
*/

// Fungsi utama, dipanggil pas tombol "Mulai Program" diklik
function hitungDeret() {

    // Minta nilai awal & akhir dari user pakai prompt,
    // parseInt mengubah teks ketikan user jadi bilangan bulat
    let awal = parseInt(prompt("Masukkan Nilai Awal:"));
    let akhir = parseInt(prompt("Masukkan Nilai Akhir:"));

    // Kalau salah satu isiannya bukan angka (isNaN = is Not a Number),
    // kasih peringatan lalu berhenti, tidak usah lanjut menghitung
    if (isNaN(awal) || isNaN(akhir)) {
        alert("Masukkan angka yang benar!");
        return;
    }

    // deret = tempat menampung bilangan yang memenuhi syarat
    // jumlah = total nilai semua bilangan yang ketemu
    let deret = [];
    let jumlah = 0;

    // Tentukan arah jalan loop-nya:
    // maju (+1) kalau awal <= akhir, mundur (-1) kalau awal > akhir
    let langkah = awal <= akhir ? 1 : -1;

    // Loop dari nilai awal sampai nilai akhir mengikuti arah tadi
    for (let i = awal; langkah > 0 ? i <= akhir : i >= akhir; i += langkah) {

        // Syaratnya: habis dibagi 2 (sisa bagi % == 0) dan juga habis dibagi 3
        if (i % 2 === 0 && i % 3 === 0) {
            deret.push(i);   // masukkan bilangannya ke daftar deret
            jumlah += i;     // tambahkan nilainya ke total jumlah
        }
    }

    // Tampilkan hasilnya ke kotak #hasil di HTML pakai innerHTML.
    // Kalau deretnya kosong, tulis "Tidak ada".
    document.getElementById("hasil").innerHTML = `
        <b>Nilai Awal:</b> ${awal}<br>
        <b>Nilai Akhir:</b> ${akhir}<br>
        <b>Deret yang tampil:</b> ${deret.length ? deret.join(", ") : "Tidak ada"}<br>
        <b>Jumlah deret bilangan:</b> ${deret.length} bilangan<br>
        <b>Jumlah nilai bilangan tersebut:</b> ${jumlah}
    `;
}
