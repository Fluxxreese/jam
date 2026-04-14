
function tampilJam() {
    let sekarang = new Date();

    let jam = sekarang.getHours();
    let menit = sekarang.getMinutes();
    let detik = sekarang.getSeconds();

    let hari = sekarang.getDay();
    let tanggal = sekarang.getDate();
    let bulan = sekarang.getMonth();
    let tahun = sekarang.getFullYear();

    let namaHari = ["Minggu","Senin","Selasa","Rabu","Kamis","Jumat","Sabtu"];
    let namaBulan = ["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"];

    let pasaran = ["Wage","Kliwon","Legi","Pahing","Pon"];

    let selisihHari = Math.floor(sekarang.getTime() / (1000 * 60 * 60 * 24));
    let namaPasaran = pasaran[selisihHari % 5];

    if (jam < 10) jam = "0" + jam;
    if (menit < 10) menit = "0" + menit;
    if (detik < 10) detik = "0" + detik;

    document.getElementById("jam").innerHTML =
        jam + ":" + menit + ":" + detik;

    document.getElementById("tanggal").innerHTML =
        namaHari[hari] + " " + namaPasaran + ", " +
        tanggal + " " + namaBulan[bulan] + " " + tahun;
}

setInterval(tampilJam, 1000);

tampilJam();