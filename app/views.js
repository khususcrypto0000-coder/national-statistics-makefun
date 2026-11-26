/* DataNusa — perender halaman.
   Setiap halaman adalah fungsi yang mengembalikan HTML, lalu menggambar
   grafiknya ke kanvas begitu HTML terpasang di dokumen. */

var VIEWS = (function () {
  "use strict";

  /* Kartu angka utama: nilai besar, label, dan keterangan sumber. */
  function kartuKpi(nilai, label, keterangan) {
    return '<article class="kpi"><div class="kpi-nilai">' + nilai + '</div>' +
      '<div class="kpi-label">' + label + '</div>' +
      '<div class="kpi-ket">' + keterangan + '</div></article>';
  }

  /* Catatan sumber di bawah tiap blok angka. */
  function sumber(teks) {
    return '<p class="sumber">Sumber: ' + teks + '</p>';
  }

  /* Judul seksi di dalam halaman. */
  function judulSeksi(judul, deskripsi) {
    return '<h2>' + judul + '</h2>' +
      (deskripsi ? '<p class="deskripsi">' + deskripsi + '</p>' : '');
  }

  /* Tabel yang bisa diurutkan: klik tajuk kolom untuk mengurutkan naik/turun. */
  function tabelUrut(id, kolom, baris, kunciAwal) {
    var keadaan = { kunci: kunciAwal, naik: true };
    function gambar() {
      var tersusun = baris.slice().sort(function (a, b) {
        var va = a[keadaan.kunci], vb = b[keadaan.kunci];
        if (typeof va === "number" && typeof vb === "number") {
          return keadaan.naik ? va - vb : vb - va;
        }
        return keadaan.naik
          ? String(va).localeCompare(String(vb), "id")
          : String(vb).localeCompare(String(va), "id");
      });
      var html = '<table class="tabel"><thead><tr>';
      kolom.forEach(function (k) {
        var panah = k.kunci === keadaan.kunci ? (keadaan.naik ? " ▲" : " ▼") : "";
        html += '<th data-kunci="' + k.kunci + '">' + k.judul + panah + '</th>';
      });
      html += '</tr></thead><tbody>';
      tersusun.forEach(function (r) {
        html += '<tr>';
        kolom.forEach(function (k) {
          /* Selalu urutkan dan tampilkan dari nilai mentah; kolom boleh
             membawa fungsi format supaya angka tampil rapi (mis. "50,35"). */
          var nilai = r[k.kunci];
          var tampil = k.format ? k.format(nilai) : nilai;
          html += '<td class="' + (k.angka ? 'angka' : '') + '">' + tampil + '</td>';
        });
        html += '</tr>';
      });
      html += '</tbody></table>';
      document.getElementById(id).innerHTML = html;
      var wadah = document.getElementById(id);
      wadah.querySelectorAll("th").forEach(function (th) {
        th.addEventListener("click", function () {
          var kunci = th.getAttribute("data-kunci");
          if (keadaan.kunci === kunci) { keadaan.naik = !keadaan.naik; }
          else { keadaan.kunci = kunci; keadaan.naik = true; }
          gambar();
        });
      });
    }
    gambar();
  }

  /* ---------- 1. Beranda / Dashboard ---------- */
  function beranda() {
    var d = DATANUSA;
    var penduduk2024 = d.pendudukTahunan[4];
    var pdb2024 = d.pdb[4];
    var tptTerbaru = d.ketenagakerjaan[d.ketenagakerjaan.length - 1];
    var miskinTerbaru = d.kemiskinan[d.kemiskinan.length - 1];
    var html = '<section class="hero">' +
      '<h1>Statistik Indonesia, satu tempat.</h1>' +
      '<p>Angka resmi Badan Pusat Statistik (BPS) tentang penduduk, ekonomi, ' +
      'pekerjaan, harga, dan kemiskinan — diringkas supaya gampang dibaca, ' +
      'dengan sumber dan tahun yang jelas di setiap angka.</p>' +
      '<p class="hero-meta">Data terakhir: Februari–Maret 2025 &nbsp;·&nbsp; ' +
      'Diperbarui November 2026</p></section>' +

      '<div class="kpi-grid">' +
      kartuKpi(CHARTS.fmt(penduduk2024.penduduk, 2) + " jt", "Jumlah penduduk", "2024 · BPS, pertengahan tahun") +
      kartuKpi("Rp" + CHARTS.fmt(pdb2024.nominal, 0) + " T", "PDB harga berlaku", "2024 · tumbuh " + CHARTS.fmt(pdb2024.tumbuh, 2) + "%") +
      kartuKpi(CHARTS.fmt(tptTerbaru.tpt, 2) + "%", "Pengangguran terbuka (TPT)", "Feb 2025 · BPS Sakernas") +
      kartuKpi(CHARTS.fmt(miskinTerbaru.persen, 2) + "%", "Penduduk miskin", "Mar 2025 · " + CHARTS.fmt(miskinTerbaru.jumlah, 2) + " jt jiwa") +
      '</div>' +

      '<div class="panel-grid">' +
      '<section class="panel"><h2>Pertumbuhan ekonomi dan inflasi</h2>' +
      '<p class="deskripsi">PDB tumbuh di atas 5% selama tiga tahun berturut-turut, ' +
      'sementara inflasi kembali ke 1,57% pada 2024.</p>' +
      '<canvas id="grafik-utama" aria-label="Grafik garis pertumbuhan ekonomi dan inflasi 2020 sampai 2024"></canvas>' +
      sumber("BPS, Pertumbuhan Ekonomi 2024 dan Berita Resmi Statistik Inflasi") +
      '</section>' +
      '<section class="panel"><h2>Provinsi terpadat</h2>' +
      '<p class="deskripsi">Tiga provinsi di Jawa menampung lebih dari 130 juta jiwa — ' +
      'hampir separuh penduduk Indonesia.</p>' +
      '<canvas id="grafik-provinsi" aria-label="Grafik batang lima provinsi terpadat 2024"></canvas>' +
      sumber("BPS, Jumlah Penduduk menurut Provinsi, pertengahan 2024") +
      '</section></div>' +

      '<section class="panel"><h2>Jelajahi datanya</h2>' +
      '<div class="tautan-cepat">' +
      '<a href="#/penduduk">Kependudukan — 281,6 juta jiwa pada 2024</a>' +
      '<a href="#/ekonomi">Ekonomi — PDB Rp22.139 triliun, tumbuh 5,03%</a>' +
      '<a href="#/tenaga-kerja">Ketenagakerjaan — TPT 4,76% (Feb 2025)</a>' +
      '<a href="#/harga">Harga &amp; Inflasi — 1,57% pada 2024</a>' +
      '<a href="#/sosial">Sosial &amp; Kemiskinan — 8,47% (Mar 2025)</a>' +
      '</div></section>';

    return {
      html: html,
      pasang: function () {
        CHARTS.garis(document.getElementById("grafik-utama"), {
          kategori: ["2020", "2021", "2022", "2023", "2024"],
          seri: [
            { nama: "Pertumbuhan PDB (%)", nilai: DATANUSA.pdb.map(function (r) { return r.tumbuh; }), warna: "#0b5fa5" },
            { nama: "Inflasi (% y-on-y)", nilai: DATANUSA.inflasiTahunan.map(function (r) { return r.inflasi; }), warna: "#d97706" }
          ],
          desimal: 2, satuanY: "%", tinggi: 260
        });
        var lima = DATANUSA.pendudukProvinsi.slice(0, 5);
        CHARTS.batangHorizontal(document.getElementById("grafik-provinsi"), {
          label: lima.map(function (r) { return r.provinsi; }),
          nilai: lima.map(function (r) { return r.penduduk; }),
          desimal: 2
        });
      }
    };
  }

  /* ---------- 2. Kependudukan ---------- */
  function penduduk() {
    var d = DATANUSA;
    var terakhir = d.pendudukTahunan[d.pendudukTahunan.length - 1];
    var html = '<h1>Kependudukan</h1>' +
      '<p class="deskripsi">Indonesia adalah negara berpenduduk terbesar keempat di dunia. ' +
      'Halaman ini menampilkan jumlah penduduk, pertumbuhannya, dan sebarannya menurut provinsi dan pulau.</p>' +
      '<div class="kpi-grid">' +
      kartuKpi(CHARTS.fmt(terakhir.penduduk, 2) + " jt", "Penduduk 2024", "BPS, pertengahan tahun") +
      kartuKpi("+" + CHARTS.fmt(terakhir.tumbuh, 2) + "%", "Laju tumbuh 2024", "BPS, dari tahun sebelumnya") +
      kartuKpi(CHARTS.fmt(d.pendudukTahunan[0].penduduk, 2) + " jt", "Penduduk 2020", "Sensus Penduduk 2020") +
      kartuKpi("56,0%", "Tinggal di Jawa", "Perkiraan BPS 2024") +
      '</div>' +

      '<section class="panel">' + judulSeksi("Jumlah penduduk 2020–2024",
        "Penduduk bertambah sekitar 2,8–3,5 juta jiwa setiap tahun.") +
      '<canvas id="grafik-penduduk"></canvas>' +
      sumber("BPS, Proyeksi Penduduk Indonesia 2020–2024 (pertengahan tahun)") +
      '</section>' +

      '<section class="panel">' + judulSeksi("Penduduk menurut provinsi, 2024",
        "Pilih berapa provinsi yang ditampilkan dan urutan tampilannya.") +
      '<div class="kontrol">' +
      '<label>Tampilkan <select id="pilih-jumlah-provinsi">' +
      '<option value="5">5 teratas</option>' +
      '<option value="10" selected>10 teratas</option>' +
      '<option value="12">Semua (12)</option></select></label>' +
      '<label>Urutan <select id="pilih-urut-provinsi">' +
      '<option value="turun" selected>Terbanyak dulu</option>' +
      '<option value="naik">Tersedikit dulu</option></select></label>' +
      '</div>' +
      '<canvas id="grafik-provinsi-besar"></canvas>' +
      sumber("BPS, Jumlah Penduduk menurut Provinsi, pertengahan 2024") +
      '<div id="tabel-provinsi"></div>' +
      '<p class="petunjuk">Klik tajuk kolom tabel untuk mengurutkan.</p>' +
      '</section>' +

      '<section class="panel">' + judulSeksi("Sebaran menurut pulau, 2024",
        "Lebih dari separuh penduduk tinggal di Pulau Jawa.") +
      '<canvas id="grafik-pulau"></canvas>' +
      sumber("BPS, perkiraan sebaran penduduk menurut pulau, 2024") +
      '</section>';

    return {
      html: html,
      pasang: function () {
        CHARTS.garis(document.getElementById("grafik-penduduk"), {
          kategori: DATANUSA.pendudukTahunan.map(function (r) { return String(r.tahun); }),
          seri: [{ nama: "Penduduk (juta jiwa)", nilai: DATANUSA.pendudukTahunan.map(function (r) { return r.penduduk; }) }],
          desimal: 2, tinggi: 260
        });
        function gambarProvinsi() {
          var jumlah = parseInt(document.getElementById("pilih-jumlah-provinsi").value, 10);
          var urut = document.getElementById("pilih-urut-provinsi").value;
          var data = DATANUSA.pendudukProvinsi.slice().sort(function (a, b) {
            return urut === "turun" ? b.penduduk - a.penduduk : a.penduduk - b.penduduk;
          }).slice(0, jumlah);
          CHARTS.batangHorizontal(document.getElementById("grafik-provinsi-besar"), {
            label: data.map(function (r) { return r.provinsi; }),
            nilai: data.map(function (r) { return r.penduduk; }),
            desimal: 2
          });
        }
        document.getElementById("pilih-jumlah-provinsi").addEventListener("change", gambarProvinsi);
        document.getElementById("pilih-urut-provinsi").addEventListener("change", gambarProvinsi);
        gambarProvinsi();
        CHARTS.batangHorizontal(document.getElementById("grafik-pulau"), {
          label: DATANUSA.pendudukPulau.map(function (r) { return r.pulau; }),
          nilai: DATANUSA.pendudukPulau.map(function (r) { return r.persen; }),
          desimal: 1
        });
        tabelUrut("tabel-provinsi", [
          { kunci: "provinsi", judul: "Provinsi" },
          { kunci: "penduduk", judul: "Penduduk (juta jiwa)", angka: true, format: function (v) { return CHARTS.fmt(v, 2); } },
          { kunci: "pangsa", judul: "Pangsa nasional", angka: true, format: function (v) { return CHARTS.fmt(v, 2) + "%"; } }
        ], DATANUSA.pendudukProvinsi.map(function (r) {
          return {
            provinsi: r.provinsi,
            penduduk: r.penduduk,
            pangsa: (r.penduduk / 281.60) * 100
          };
        }), "penduduk");
      }
    };
  }

  /* ---------- 3. Ekonomi ---------- */
  function ekonomi() {
    var d = DATANUSA;
    var pdb2024 = d.pdb[4];
    var dagang2024 = d.perdagangan[4];
    var html = '<h1>Ekonomi</h1>' +
      '<p class="deskripsi">PDB Indonesia 2024 mencapai Rp22.139 triliun dengan pertumbuhan 5,03%. ' +
      'Gunakan tab di bawah untuk beralih antara PDB, pertumbuhan, dan perdagangan luar negeri.</p>' +
      '<div class="kpi-grid">' +
      kartuKpi("Rp" + CHARTS.fmt(pdb2024.nominal, 0) + " T", "PDB 2024", "Harga berlaku · BPS") +
      kartuKpi("+" + CHARTS.fmt(pdb2024.tumbuh, 2) + "%", "Pertumbuhan 2024", "y-on-y · BPS") +
      kartuKpi("Rp" + CHARTS.fmt(pdb2024.perKapita, 2) + " jt", "PDB per kapita 2024", "BPS") +
      kartuKpi("US$" + CHARTS.fmt(dagang2024.ekspor - dagang2024.impor, 2) + " M", "Surplus dagang 2024", "Ekspor US$" + CHARTS.fmt(dagang2024.ekspor, 2) + " M") +
      '</div>' +

      '<section class="panel">' +
      '<div class="tab" role="tablist">' +
      '<button class="tab-aktif" data-tab="pdb">PDB nominal</button>' +
      '<button data-tab="tumbuh">Pertumbuhan</button>' +
      '<button data-tab="dagang">Ekspor &amp; impor</button>' +
      '</div>' +
      '<div id="panel-tab-pdb"><h2>PDB harga berlaku, 2020–2024</h2>' +
      '<canvas id="grafik-pdb"></canvas>' +
      sumber("BPS, PDB Indonesia 2024 (harga berlaku)") + '</div>' +
      '<div id="panel-tab-tumbuh" hidden><h2>Pertumbuhan ekonomi, 2020–2024</h2>' +
      '<canvas id="grafik-tumbuh"></canvas>' +
      '<p class="deskripsi">Ekonomi terkontraksi 2,07% pada 2020 karena pandemi, lalu pulih dan ' +
      'tumbuh di atas 5% sejak 2022.</p>' +
      sumber("BPS, Pertumbuhan Ekonomi Indonesia 2020–2024") + '</div>' +
      '<div id="panel-tab-dagang" hidden><h2>Ekspor dan impor, 2020–2024</h2>' +
      '<canvas id="grafik-dagang"></canvas>' +
      sumber("BPS, Statistik Perdagangan Luar Negeri 2024") + '</div>' +
      '</section>' +

      '<section class="panel">' + judulSeksi("Tabel PDB 2020–2024",
        "Klik tajuk kolom untuk mengurutkan.") +
      '<div id="tabel-pdb"></div>' +
      sumber("BPS, PDB Indonesia 2024") +
      '</section>';

    return {
      html: html,
      pasang: function () {
        var tahun = DATANUSA.pdb.map(function (r) { return String(r.tahun); });
        CHARTS.garis(document.getElementById("grafik-pdb"), {
          kategori: tahun,
          seri: [{ nama: "PDB (Rp triliun)", nilai: DATANUSA.pdb.map(function (r) { return r.nominal; }) }],
          desimal: 0, tinggi: 260
        });
        CHARTS.batang(document.getElementById("grafik-tumbuh"), {
          kategori: tahun,
          nilai: DATANUSA.pdb.map(function (r) { return r.tumbuh; }),
          desimal: 2, satuanY: "%", tinggi: 260,
          warna: DATANUSA.pdb.map(function (r) { return r.tumbuh < 0 ? "#b91c1c" : "#0b5fa5"; })
        });
        CHARTS.batangKelompok(document.getElementById("grafik-dagang"), {
          kategori: tahun,
          seri: [
            { nama: "Ekspor (US$ M)", nilai: DATANUSA.perdagangan.map(function (r) { return r.ekspor; }), warna: "#0b5fa5" },
            { nama: "Impor (US$ M)", nilai: DATANUSA.perdagangan.map(function (r) { return r.impor; }), warna: "#d97706" }
          ],
          desimal: 0, tinggi: 280
        });
        document.querySelectorAll(".tab button").forEach(function (btn) {
          btn.addEventListener("click", function () {
            document.querySelectorAll(".tab button").forEach(function (b) { b.classList.remove("tab-aktif"); });
            btn.classList.add("tab-aktif");
            ["pdb", "tumbuh", "dagang"].forEach(function (nama) {
              document.getElementById("panel-tab-" + nama).hidden = (nama !== btn.getAttribute("data-tab"));
            });
          });
        });
        tabelUrut("tabel-pdb", [
          { kunci: "tahun", judul: "Tahun", angka: true },
          { kunci: "nominal", judul: "PDB (Rp triliun)", angka: true, format: function (v) { return CHARTS.fmt(v, 2); } },
          { kunci: "tumbuh", judul: "Tumbuh (%)", angka: true, format: function (v) { return CHARTS.fmt(v, 2) + "%"; } },
          { kunci: "perKapita", judul: "Per kapita (Rp juta)", angka: true, format: function (v) { return CHARTS.fmt(v, 2); } }
        ], DATANUSA.pdb.map(function (r) {
          return {
            tahun: r.tahun,
            nominal: r.nominal,
            tumbuh: r.tumbuh,
            perKapita: r.perKapita
          };
        }), "tahun");
      }
    };
  }

  /* ---------- 4. Ketenagakerjaan ---------- */
  function tenagaKerja() {
    var d = DATANUSA;
    var terakhir = d.ketenagakerjaan[d.ketenagakerjaan.length - 1];
    var html = '<h1>Ketenagakerjaan</h1>' +
      '<p class="deskripsi">Tingkat pengangguran terbuka (TPT) terus turun sejak 2021 dan mencapai 4,76% ' +
      'pada Februari 2025 — terendah dalam lima tahun terakhir. Data berasal dari Survei Angkatan Kerja Nasional (Sakernas) BPS.</p>' +
      '<div class="kpi-grid">' +
      kartuKpi(CHARTS.fmt(terakhir.tpt, 2) + "%", "TPT Feb 2025", "BPS Sakernas") +
      kartuKpi(CHARTS.fmt(terakhir.angkatanKerja, 2) + " jt", "Angkatan kerja", "Feb 2025 · BPS") +
      kartuKpi(CHARTS.fmt(terakhir.penganggur, 2) + " jt", "Penganggur", "Feb 2025 · BPS") +
      kartuKpi("−1,50 poin", "Penurunan TPT", "Feb 2021 (6,26%) → Feb 2025") +
      '</div>' +

      '<section class="panel">' + judulSeksi("Tingkat pengangguran terbuka",
        "Pilih periode survei yang ditampilkan: Februari saja, Agustus saja, atau semua.") +
      '<div class="kontrol">' +
      '<label>Periode <select id="pilih-periode-tpt">' +
      '<option value="semua" selected>Semua (Feb &amp; Agu)</option>' +
      '<option value="Feb">Februari saja</option>' +
      '<option value="Agu">Agustus saja</option></select></label>' +
      '</div>' +
      '<canvas id="grafik-tpt"></canvas>' +
      sumber("BPS, Survei Angkatan Kerja Nasional (Sakernas), Feb 2021–Feb 2025") +
      '</section>' +

      '<section class="panel">' + judulSeksi("Angkatan kerja dan penganggur",
        "Jumlah penganggur turun dari 9,10 juta (Agu 2021) menjadi 7,28 juta (Feb 2025).") +
      '<canvas id="grafik-penganggur"></canvas>' +
      sumber("BPS Sakernas, Feb 2021–Feb 2025") +
      '<div id="tabel-kerja"></div>' +
      '<p class="petunjuk">Klik tajuk kolom tabel untuk mengurutkan.</p>' +
      '</section>';

    return {
      html: html,
      pasang: function () {
        function gambarTpt() {
          var pilihan = document.getElementById("pilih-periode-tpt").value;
          var data = DATANUSA.ketenagakerjaan.filter(function (r) {
            return pilihan === "semua" || r.periode.indexOf(pilihan) === 0;
          });
          CHARTS.garis(document.getElementById("grafik-tpt"), {
            kategori: data.map(function (r) { return r.periode; }),
            seri: [{ nama: "TPT (%)", nilai: data.map(function (r) { return r.tpt; }) }],
            desimal: 2, satuanY: "%", tinggi: 260
          });
        }
        document.getElementById("pilih-periode-tpt").addEventListener("change", gambarTpt);
        gambarTpt();
        CHARTS.batangKelompok(document.getElementById("grafik-penganggur"), {
          kategori: DATANUSA.ketenagakerjaan.map(function (r) { return r.periode; }),
          seri: [
            { nama: "Angkatan kerja (jt)", nilai: DATANUSA.ketenagakerjaan.map(function (r) { return r.angkatanKerja; }), warna: "#0b5fa5" },
            { nama: "Penganggur (jt)", nilai: DATANUSA.ketenagakerjaan.map(function (r) { return r.penganggur; }), warna: "#d97706" }
          ],
          desimal: 2, tinggi: 280
        });
        tabelUrut("tabel-kerja", [
          { kunci: "periode", judul: "Periode" },
          { kunci: "tpt", judul: "TPT (%)", angka: true, format: function (v) { return CHARTS.fmt(v, 2) + "%"; } },
          { kunci: "angkatanKerja", judul: "Angkatan kerja (jt)", angka: true, format: function (v) { return CHARTS.fmt(v, 2); } },
          { kunci: "penganggur", judul: "Penganggur (jt)", angka: true, format: function (v) { return CHARTS.fmt(v, 2); } }
        ], DATANUSA.ketenagakerjaan.map(function (r) {
          return {
            periode: r.periode, tpt: r.tpt,
            angkatanKerja: r.angkatanKerja,
            penganggur: r.penganggur
          };
        }), "periode");
      }
    };
  }

  /* ---------- 5. Harga dan inflasi ---------- */
  function harga() {
    var d = DATANUSA;
    var inflasi2024 = d.inflasiTahunan[4];
    var html = '<h1>Harga &amp; Inflasi</h1>' +
      '<p class="deskripsi">Inflasi Indonesia 2024 tercatat 1,57% (y-on-y, Desember) — terendah sejak 2020 ' +
      'dan berada dalam sasaran Bank Indonesia. Gunakan tab untuk melihat tren tahunan atau per bulan selama 2024.</p>' +
      '<div class="kpi-grid">' +
      kartuKpi(CHARTS.fmt(inflasi2024.inflasi, 2) + "%", "Inflasi 2024", "y-on-y Des 2024 · BPS") +
      kartuKpi("3,05%", "Tertinggi 2024", "Maret 2024 (y-on-y)") +
      kartuKpi("1,55%", "Terendah 2024", "November 2024 (y-on-y)") +
      kartuKpi("5,51%", "Inflasi 2022", "Tertinggi 5 tahun terakhir") +
      '</div>' +

      '<section class="panel">' +
      '<div class="tab" role="tablist">' +
      '<button class="tab-aktif" data-tab="tahunan">Tahunan</button>' +
      '<button data-tab="bulanan">Bulanan 2024</button>' +
      '</div>' +
      '<div id="panel-tab-tahunan"><h2>Inflasi tahunan, 2020–2024</h2>' +
      '<canvas id="grafik-inflasi-tahunan"></canvas>' +
      '<p class="deskripsi">Lonjakan 2022 dipicu penyesuaian harga BBM bersubsidi pada September 2022.</p>' +
      sumber("BPS, Berita Resmi Statistik Inflasi, Desember 2020–2024") + '</div>' +
      '<div id="panel-tab-bulanan" hidden><h2>Inflasi bulanan 2024 (y-on-y)</h2>' +
      '<canvas id="grafik-inflasi-bulanan"></canvas>' +
      '<p class="deskripsi">Inflasi melandai sepanjang 2024, dari 3,05% pada Maret menjadi 1,57% pada Desember.</p>' +
      sumber("BPS, Berita Resmi Statistik Inflasi 2024") + '</div>' +
      '</section>' +

      '<section class="panel">' + judulSeksi("Tabel inflasi bulanan 2024",
        "Klik tajuk kolom untuk mengurutkan.") +
      '<div id="tabel-inflasi"></div>' +
      sumber("BPS, Berita Resmi Statistik Inflasi 2024") +
      '</section>';

    return {
      html: html,
      pasang: function () {
        CHARTS.garis(document.getElementById("grafik-inflasi-tahunan"), {
          kategori: DATANUSA.inflasiTahunan.map(function (r) { return String(r.tahun); }),
          seri: [{ nama: "Inflasi (% y-on-y)", nilai: DATANUSA.inflasiTahunan.map(function (r) { return r.inflasi; }), warna: "#d97706" }],
          desimal: 2, satuanY: "%", tinggi: 260
        });
        CHARTS.batang(document.getElementById("grafik-inflasi-bulanan"), {
          kategori: DATANUSA.inflasiBulanan2024.map(function (r) { return r.bulan; }),
          nilai: DATANUSA.inflasiBulanan2024.map(function (r) { return r.inflasi; }),
          desimal: 2, satuanY: "%", tinggi: 260
        });
        document.querySelectorAll(".tab button").forEach(function (btn) {
          btn.addEventListener("click", function () {
            document.querySelectorAll(".tab button").forEach(function (b) { b.classList.remove("tab-aktif"); });
            btn.classList.add("tab-aktif");
            ["tahunan", "bulanan"].forEach(function (nama) {
              document.getElementById("panel-tab-" + nama).hidden = (nama !== btn.getAttribute("data-tab"));
            });
          });
        });
        tabelUrut("tabel-inflasi", [
          { kunci: "bulan", judul: "Bulan 2024" },
          { kunci: "inflasi", judul: "Inflasi y-on-y (%)", angka: true, format: function (v) { return CHARTS.fmt(v, 2) + "%"; } }
        ], DATANUSA.inflasiBulanan2024.map(function (r) {
          return { bulan: r.bulan, inflasi: r.inflasi };
        }), "bulan");
      }
    };
  }

  /* ---------- 6. Sosial dan kemiskinan ---------- */
  function sosial() {
    var d = DATANUSA;
    var miskin = d.kemiskinan[d.kemiskinan.length - 1];
    var ipm2024 = d.ipm[d.ipm.length - 1];
    var giniTerbaru = d.gini[d.gini.length - 1];
    var html = '<h1>Sosial &amp; Kemiskinan</h1>' +
      '<p class="deskripsi">Tingkat kemiskinan turun ke 8,47% pada Maret 2025 — terendah sepanjang sejarah. ' +
      'IPM naik ke 75,02 pada 2024 dan ketimpangan (rasio gini) membaik ke 0,375.</p>' +
      '<div class="kpi-grid">' +
      kartuKpi(CHARTS.fmt(miskin.persen, 2) + "%", "Penduduk miskin", "Mar 2025 · BPS") +
      kartuKpi(CHARTS.fmt(miskin.jumlah, 2) + " jt", "Jumlah penduduk miskin", "Mar 2025 · BPS") +
      kartuKpi("Rp" + CHARTS.fmt(miskin.garis, 0), "Garis kemiskinan", "Per kapita/bulan · Mar 2025") +
      kartuKpi(CHARTS.fmt(ipm2024.ipm, 2), "IPM 2024", "Kategori tinggi · BPS") +
      '</div>' +

      '<section class="panel">' + judulSeksi("Tingkat kemiskinan, 2021–2025",
        "Beralih antara tingkat kemiskinan dan IPM dengan pengalih di bawah.") +
      '<div class="kontrol">' +
      '<label>Tampilkan <select id="pilih-seri-sosial">' +
      '<option value="miskin" selected>Tingkat kemiskinan (%)</option>' +
      '<option value="ipm">IPM</option></select></label>' +
      '</div>' +
      '<canvas id="grafik-sosial"></canvas>' +
      sumber("BPS, Profil Kemiskinan di Indonesia dan Indeks Pembangunan Manusia 2024") +
      '</section>' +

      '<section class="panel">' + judulSeksi("Ketimpangan (rasio gini)",
        "Rasio gini 0 berarti pemerataan sempurna; 1 berarti ketimpangan total. " +
        "Gini Maret 2025 sebesar " + CHARTS.fmt(giniTerbaru.gini, 3) + ", membaik dari 0,379 pada Maret 2024.") +
      '<canvas id="grafik-gini"></canvas>' +
      sumber("BPS, Tingkat Ketimpangan Pengeluaran Penduduk Indonesia, Maret 2025") +
      '<div id="tabel-sosial"></div>' +
      '<p class="petunjuk">Klik tajuk kolom tabel untuk mengurutkan.</p>' +
      '</section>';

    return {
      html: html,
      pasang: function () {
        function gambarSosial() {
          var pilihan = document.getElementById("pilih-seri-sosial").value;
          if (pilihan === "miskin") {
            CHARTS.garis(document.getElementById("grafik-sosial"), {
              kategori: DATANUSA.kemiskinan.map(function (r) { return r.periode; }),
              seri: [{ nama: "Penduduk miskin (%)", nilai: DATANUSA.kemiskinan.map(function (r) { return r.persen; }), warna: "#b91c1c" }],
              desimal: 2, satuanY: "%", tinggi: 260
            });
          } else {
            CHARTS.garis(document.getElementById("grafik-sosial"), {
              kategori: DATANUSA.ipm.map(function (r) { return String(r.tahun); }),
              seri: [{ nama: "IPM", nilai: DATANUSA.ipm.map(function (r) { return r.ipm; }), warna: "#0e7a5f" }],
              desimal: 2, tinggi: 260
            });
          }
        }
        document.getElementById("pilih-seri-sosial").addEventListener("change", gambarSosial);
        gambarSosial();
        CHARTS.garis(document.getElementById("grafik-gini"), {
          kategori: DATANUSA.gini.map(function (r) { return r.periode; }),
          seri: [{ nama: "Rasio gini", nilai: DATANUSA.gini.map(function (r) { return r.gini; }), warna: "#7c3aed" }],
          desimal: 3, tinggi: 240
        });
        tabelUrut("tabel-sosial", [
          { kunci: "periode", judul: "Periode" },
          { kunci: "persen", judul: "Miskin (%)", angka: true, format: function (v) { return CHARTS.fmt(v, 2) + "%"; } },
          { kunci: "jumlah", judul: "Jumlah (jt jiwa)", angka: true, format: function (v) { return CHARTS.fmt(v, 2); } },
          { kunci: "garis", judul: "Garis kemiskinan (Rp)", angka: true, format: function (v) { return CHARTS.fmt(v, 0); } }
        ], DATANUSA.kemiskinan.map(function (r) {
          return {
            periode: r.periode, persen: r.persen,
            jumlah: r.jumlah,
            garis: r.garis
          };
        }), "periode");
      }
    };
  }

  return {
    beranda: beranda,
    penduduk: penduduk,
    ekonomi: ekonomi,
    tenagaKerja: tenagaKerja,
    harga: harga,
    sosial: sosial
  };
})();
