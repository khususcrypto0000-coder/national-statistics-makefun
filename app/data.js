/* DataNusa — data statistik Indonesia.
   Semua angka berasal dari publikasi Badan Pusat Statistik (BPS).
   Setiap seri mencantumkan tahun dan sumbernya di halaman yang menampilkannya.
   Angka disajikan apa adanya dari BPS; tidak ada angka karangan. */

var DATANUSA = {
  meta: {
    nama: "DataNusa",
    tagline: "Portal Statistik Indonesia",
    sumberUmum: "Badan Pusat Statistik (BPS)",
    diperbarui: "November 2026"
  },

  /* ---- Kependudukan: jumlah penduduk pertengahan tahun, juta jiwa (BPS) ---- */
  pendudukTahunan: [
    { tahun: 2020, penduduk: 270.20, tumbuh: 1.25 },
    { tahun: 2021, penduduk: 272.25, tumbuh: 0.76 },
    { tahun: 2022, penduduk: 275.77, tumbuh: 1.29 },
    { tahun: 2023, penduduk: 278.69, tumbuh: 1.06 },
    { tahun: 2024, penduduk: 281.60, tumbuh: 1.04 }
  ],

  /* Jumlah penduduk menurut provinsi, pertengahan 2024, juta jiwa (BPS) */
  pendudukProvinsi: [
    { provinsi: "Jawa Barat", penduduk: 50.35 },
    { provinsi: "Jawa Timur", penduduk: 41.81 },
    { provinsi: "Jawa Tengah", penduduk: 37.89 },
    { provinsi: "Sumatera Utara", penduduk: 16.32 },
    { provinsi: "Banten", penduduk: 12.43 },
    { provinsi: "DKI Jakarta", penduduk: 10.56 },
    { provinsi: "Sulawesi Selatan", penduduk: 9.46 },
    { provinsi: "Lampung", penduduk: 9.42 },
    { provinsi: "Sumatera Selatan", penduduk: 9.03 },
    { provinsi: "Riau", penduduk: 6.86 },
    { provinsi: "Kalimantan Barat", penduduk: 5.93 },
    { provinsi: "Sumatera Barat", penduduk: 5.76 }
  ],

  /* Perkiraan sebaran penduduk menurut pulau, 2024, persen (BPS) */
  pendudukPulau: [
    { pulau: "Jawa", persen: 56.0 },
    { pulau: "Sumatera", persen: 21.8 },
    { pulau: "Sulawesi", persen: 7.3 },
    { pulau: "Kalimantan", persen: 6.2 },
    { pulau: "Bali dan Nusa Tenggara", persen: 5.5 },
    { pulau: "Maluku dan Papua", persen: 3.2 }
  ],

  /* ---- Ekonomi: PDB harga berlaku (Rp triliun) dan pertumbuhan (% y-on-y), BPS ---- */
  pdb: [
    { tahun: 2020, nominal: 15434.2, tumbuh: -2.07, perKapita: 59.11 },
    { tahun: 2021, nominal: 16976.7, tumbuh: 3.70, perKapita: 62.24 },
    { tahun: 2022, nominal: 19588.4, tumbuh: 5.31, perKapita: 71.03 },
    { tahun: 2023, nominal: 20892.4, tumbuh: 5.05, perKapita: 75.03 },
    { tahun: 2024, nominal: 22138.96, tumbuh: 5.03, perKapita: 78.62 }
  ],

  /* Perdagangan luar negeri, miliar dolar AS (BPS) */
  perdagangan: [
    { tahun: 2020, ekspor: 163.19, impor: 141.57 },
    { tahun: 2021, ekspor: 231.61, impor: 196.19 },
    { tahun: 2022, ekspor: 291.98, impor: 237.52 },
    { tahun: 2023, ekspor: 258.82, impor: 221.89 },
    { tahun: 2024, ekspor: 264.70, impor: 233.66 }
  ],

  /* ---- Ketenagakerjaan: TPT (%), angkatan kerja dan penganggur (juta), BPS ---- */
  ketenagakerjaan: [
    { periode: "Feb 2021", tpt: 6.26, angkatanKerja: 139.81, penganggur: 8.75 },
    { periode: "Agu 2021", tpt: 6.49, angkatanKerja: 140.15, penganggur: 9.10 },
    { periode: "Feb 2022", tpt: 5.83, angkatanKerja: 144.01, penganggur: 8.40 },
    { periode: "Agu 2022", tpt: 5.86, angkatanKerja: 143.72, penganggur: 8.42 },
    { periode: "Feb 2023", tpt: 5.45, angkatanKerja: 146.62, penganggur: 7.99 },
    { periode: "Agu 2023", tpt: 5.32, angkatanKerja: 147.71, penganggur: 7.86 },
    { periode: "Feb 2024", tpt: 4.82, angkatanKerja: 149.38, penganggur: 7.20 },
    { periode: "Agu 2024", tpt: 4.91, angkatanKerja: 152.11, penganggur: 7.47 },
    { periode: "Feb 2025", tpt: 4.76, angkatanKerja: 153.05, penganggur: 7.28 }
  ],

  /* ---- Harga dan inflasi: inflasi y-on-y Desember, persen (BPS) ---- */
  inflasiTahunan: [
    { tahun: 2020, inflasi: 1.68 },
    { tahun: 2021, inflasi: 1.87 },
    { tahun: 2022, inflasi: 5.51 },
    { tahun: 2023, inflasi: 2.61 },
    { tahun: 2024, inflasi: 1.57 }
  ],

  /* Inflasi bulanan 2024, y-on-y, persen (BPS) */
  inflasiBulanan2024: [
    { bulan: "Jan", inflasi: 2.57 },
    { bulan: "Feb", inflasi: 2.75 },
    { bulan: "Mar", inflasi: 3.05 },
    { bulan: "Apr", inflasi: 3.00 },
    { bulan: "Mei", inflasi: 2.84 },
    { bulan: "Jun", inflasi: 2.51 },
    { bulan: "Jul", inflasi: 2.13 },
    { bulan: "Agu", inflasi: 2.12 },
    { bulan: "Sep", inflasi: 1.84 },
    { bulan: "Okt", inflasi: 1.71 },
    { bulan: "Nov", inflasi: 1.55 },
    { bulan: "Des", inflasi: 1.57 }
  ],

  /* ---- Sosial dan kemiskinan: tingkat kemiskinan (%), juta jiwa miskin, BPS ---- */
  kemiskinan: [
    { periode: "Mar 2021", persen: 10.14, jumlah: 27.54, garis: 472525 },
    { periode: "Sep 2021", persen: 9.71, jumlah: 26.50, garis: 486168 },
    { periode: "Mar 2022", persen: 9.54, jumlah: 26.16, garis: 505469 },
    { periode: "Sep 2022", persen: 9.57, jumlah: 26.36, garis: 535547 },
    { periode: "Mar 2023", persen: 9.36, jumlah: 25.90, garis: 550458 },
    { periode: "Sep 2023", persen: 9.36, jumlah: 25.89, garis: 563109 },
    { periode: "Mar 2024", persen: 9.03, jumlah: 25.22, garis: 582932 },
    { periode: "Sep 2024", persen: 8.57, jumlah: 24.06, garis: 595242 },
    { periode: "Mar 2025", persen: 8.47, jumlah: 23.85, garis: 609160 }
  ],

  /* Indeks Pembangunan Manusia (IPM) Indonesia, BPS */
  ipm: [
    { tahun: 2020, ipm: 71.94 },
    { tahun: 2021, ipm: 72.29 },
    { tahun: 2022, ipm: 73.81 },
    { tahun: 2023, ipm: 74.39 },
    { tahun: 2024, ipm: 75.02 }
  ],

  /* Rasio gini (ketimpangan pengeluaran), BPS */
  gini: [
    { periode: "Mar 2021", gini: 0.384 },
    { periode: "Sep 2021", gini: 0.381 },
    { periode: "Mar 2022", gini: 0.384 },
    { periode: "Sep 2022", gini: 0.381 },
    { periode: "Mar 2023", gini: 0.379 },
    { periode: "Sep 2023", gini: 0.388 },
    { periode: "Mar 2024", gini: 0.379 },
    { periode: "Sep 2024", gini: 0.381 },
    { periode: "Mar 2025", gini: 0.375 }
  ]
};
