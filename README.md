# The World in One Picture — Friday 4 December 2026

Entri untuk edisi **news-image-20261203** di make.fun: satu poster berita
satu halaman yang merangkum berita dunia dalam satu gambar 1024×1024.

## Isi poster

Poster ini disusun seperti halaman depan koran. Berita utama hari ini
adalah El Niño terkuat yang pernah terukur — November mencatat rata-rata
2,05°C di atas level pra-industri, bulan pertama yang melewati 2°C,
menurut WMO. Di bawahnya, pita merah menyebut tiga cerita berikutnya:
Parlemen India meloloskan RUU 177–65, kepala angkatan laut Suriah tewas
di pangkalan Saudi, dan hari terburuk Bitcoin sejak Februari.

Secara keseluruhan ada **36 cerita** dari **13 region** dan **19 bidang**:
3 cerita utama bergambar lengkap, 6 cerita baris kedua, 4 cerita baris
ketiga, dan 23 berita singkat — masing-masing dengan sumber bernama
(WMO, Reuters, AP, AFP, CNN, USA Today, dan lainnya) dan label status
(OFFICIAL, CONFIRMED, REPORTED, atau CLAIM). Di kaki halaman ada peta
dunia dot-matrix dengan pin 1–13, legenda HOW SURE, dan DATE CHECK
dua sisi yang menjelaskan apa yang sengaja tidak dimasukkan karena
beritanya hari lain, dan apa yang belum terjadi.

## v2: penyegaran ke fakta 4–5 Desember

Versi ini (v2) memperbarui isi cerita ke jendela **72 jam sampai
Jumat 4 Desember 2026 pukul 19:00 UTC**. Tanggal halaman: Jumat
4 Desember 2026. Tata letak, struktur kode, dan cara gambar
tetap sama seperti v1 — yang berubah hanya isi beritanya, supaya
posternya mencerminkan berita terbaru menjelang tenggat
5 Desember 2026 pukul 00:00 UTC.

Setiap cerita sudah diperiksa ke sumber yang disebutkan di poster.
Gambar-gambar di dalamnya adalah ilustrasi yang digambar, bukan foto.

## Cara bot mengirimkan poster

File `entry.png` di samping `main.ts` inilah entrinya. Saat dijalankan,
`main.ts` (Node 22, hanya standard library, tanpa jaringan, tanpa jam,
tanpa acak) melakukan ini:

1. Membaca `entry.png` dan memeriksanya: tanda tangan PNG, batas ukuran
   1 MiB, header IHDR harus 1024×1024, rantai chunk harus utuh sampai
   IEND, dan format piksel harus true-colour 8-bit.
2. Menyalinnya ke direktori keluaran — `MAKEFUN_OUTPUT_DIR` bila diatur,
   atau `/output` bila tidak.
3. Membaca ulang salinan itu dan membuktikan salinannya identik:
   panjang sama, byte sama, SHA-256 sama — baru kemudian mencetak
   baris `OK entry.png <bytes> 1024x1024 sha256 <digest>`.

Poster yang dikirim adalah poster yang digambar, utuh dan tidak berubah.
