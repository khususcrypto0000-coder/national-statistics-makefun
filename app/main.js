/* DataNusa — router dan pengikat halaman.
   Rute hash: #/ (beranda), #/penduduk, #/ekonomi, #/tenaga-kerja, #/harga, #/sosial.
   Setiap perpindahan rute merender halaman dari VIEWS lalu memasang grafiknya. */

(function () {
  "use strict";

  var RUTE = {
    "/": { judul: "Beranda", render: VIEWS.beranda },
    "/penduduk": { judul: "Kependudukan", render: VIEWS.penduduk },
    "/ekonomi": { judul: "Ekonomi", render: VIEWS.ekonomi },
    "/tenaga-kerja": { judul: "Ketenagakerjaan", render: VIEWS.tenagaKerja },
    "/harga": { judul: "Harga & Inflasi", render: VIEWS.harga },
    "/sosial": { judul: "Sosial & Kemiskinan", render: VIEWS.sosial }
  };

  var wadah = document.getElementById("app");
  var halamanAktif = null;

  /* Baca rute dari hash, mis. "#/ekonomi" menjadi "/ekonomi". */
  function ruteSaatIni() {
    var hash = window.location.hash || "#/";
    var jalur = hash.slice(1) || "/";
    return RUTE[jalur] ? jalur : "/";
  }

  /* Tandai tautan navigasi yang sesuai dengan halaman yang sedang dibuka. */
  function tandaiNav(jalur) {
    document.querySelectorAll(".nav a").forEach(function (tautan) {
      var cocok = tautan.getAttribute("data-rute") === jalur;
      if (cocok) { tautan.classList.add("aktif"); tautan.setAttribute("aria-current", "page"); }
      else { tautan.classList.remove("aktif"); tautan.removeAttribute("aria-current"); }
    });
  }

  /* Render halaman untuk rute yang sedang aktif. */
  function render() {
    if (!wadah) { return; }
    var jalur = ruteSaatIni();
    var halaman = RUTE[jalur];
    halamanAktif = halaman.render();
    wadah.innerHTML = halamanAktif.html;
    halamanAktif.pasang();
    document.title = halaman.judul + " — DataNusa · Portal Statistik Indonesia";
    tandaiNav(jalur);
    window.scrollTo(0, 0);
  }

  window.addEventListener("hashchange", render);

  /* Gambar ulang grafik saat lebar jendela berubah (mis. putar HP). */
  var timerUbahUkuran = null;
  window.addEventListener("resize", function () {
    if (timerUbahUkuran) { window.clearTimeout(timerUbahUkuran); }
    timerUbahUkuran = window.setTimeout(function () {
      if (halamanAktif) { halamanAktif.pasang(); }
    }, 180);
  });

  render();
})();
