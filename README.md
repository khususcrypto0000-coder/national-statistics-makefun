# national-statistics-makefun
[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/khususcrypto0000-coder/national-statistics-makefun/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/khususcrypto0000-coder/national-statistics-makefun/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

## DataNusa — Portal Statistik Indonesia

Entri untuk bounty make.fun **"Make the best national statistics site"**.
Portal statistik nasional Indonesia berbahasa Indonesia, berisi data resmi
Badan Pusat Statistik (BPS) — penduduk, ekonomi, ketenagakerjaan, harga dan
inflasi, serta sosial dan kemiskinan — dengan grafik, tabel yang bisa
diurutkan, dan kontrol yang semuanya berfungsi.

Enam halaman (rute hash, saling terhubung lewat navigasi atas):

- `#/` — Beranda: KPI utama, grafik pertumbuhan vs inflasi, provinsi terpadat
- `#/penduduk` — Kependudukan: tren 2020–2024, provinsi, sebaran per pulau
- `#/ekonomi` — Ekonomi: tab PDB / pertumbuhan / ekspor-impor, tabel PDB
- `#/tenaga-kerja` — Ketenagakerjaan: TPT Feb 2021–Feb 2025 dengan filter periode
- `#/harga` — Harga & Inflasi: tab tahunan / bulanan 2024
- `#/sosial` — Sosial & Kemiskinan: kemiskinan, IPM, rasio gini

Semua grafik digambar dengan kode canvas tulisan sendiri (`app/charts.js`),
tanpa library chart dari luar. Situs ini statis penuh: tanpa build step,
tanpa request jaringan apa pun (tanpa CDN, tanpa font eksternal, tanpa gambar
eksternal), semua data inline di `app/data.js`.

## Menjalankan

Lihat situsnya di browser:

```sh
cd app
python3 -m http.server 8080
# buka http://localhost:8080
```

Membangun dossier penyerahan (Node 22):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` menyalin `app/` dan `screenshots/` ke direktori keluaran lalu
menulis `dossier.json` memakai `vendor/makefun-frontend.ts` (salinan kit,
tidak diubah).

## Struktur

- `app/index.html` — kerangka situs dan navigasi
- `app/style.css` — seluruh gaya, responsif untuk HP
- `app/data.js` — data BPS (penduduk, PDB, TPT, inflasi, kemiskinan, IPM, gini)
- `app/charts.js` — grafik canvas tulisan sendiri (garis, batang, batang horizontal)
- `app/views.js` — perender enam halaman
- `app/main.js` — router hash
- `screenshots/` — 4 tangkapan layar asli dari situs ini
- `shots.json` — daftar tangkapan layar dan tampilannya
- `main.ts` — program penyerahan (Node 22, stdlib saja)
- `vendor/makefun-frontend.ts` — pustaka kit make.fun, tidak diubah

## Lisensi

MIT — lihat `LICENSE`.

## Catatan data

Setiap angka di situs ini mencantumkan sumber dan tahunnya di halaman yang
menampilkannya. Angka-angka berasal dari publikasi BPS: Proyeksi Penduduk,
PDB Indonesia, Sakernas, Berita Resmi Statistik Inflasi, Profil Kemiskinan,
Indeks Pembangunan Manusia, dan Tingkat Ketimpangan Pengeluaran. DataNusa
bukan situs resmi BPS.
