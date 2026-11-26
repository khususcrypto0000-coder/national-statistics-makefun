/* DataNusa — grafik canvas tulisan sendiri.
   Tidak ada library chart dari luar: semua garis, batang, sumbu, dan label
   digambar langsung dengan Canvas 2D API. */

var CHARTS = (function () {
  "use strict";

  var WARNA = ["#0b5fa5", "#d97706", "#0e7a5f", "#7c3aed", "#b91c1c", "#0369a1"];
  var WARNA_GRID = "#e3e8ee";
  var WARNA_TEKSLABEL = "#5b6b7c";

  /* Siapkan kanvas: sesuaikan dengan ukuran tampilannya dan kepadatan piksel layar. */
  function siapkan(kanvas, tinggi) {
    var dpr = window.devicePixelRatio || 1;
    var lebar = kanvas.clientWidth || kanvas.parentElement.clientWidth || 600;
    kanvas.style.height = tinggi + "px";
    kanvas.width = Math.round(lebar * dpr);
    kanvas.height = Math.round(tinggi * dpr);
    var ctx = kanvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx: ctx, lebar: lebar, tinggi: tinggi };
  }

  /* Format angka Indonesia: koma desimal, titik ribuan. */
  function fmt(n, desimal) {
    return n.toLocaleString("id-ID", {
      minimumFractionDigits: desimal || 0,
      maximumFractionDigits: desimal || 0
    });
  }

  /* Hitung batas sumbu Y yang rapi dari nilai min dan maks data.
     Langkah sumbu dibulatkan ke 1, 2, 2.5, 5, atau 10 kali pangkat 10,
     supaya label sumbu selalu angka bulat yang mudah dibaca. */
  function batasSumbu(nilai) {
    var min = Math.min.apply(null, nilai);
    var maks = Math.max.apply(null, nilai);
    if (min === maks) { min -= 1; maks += 1; }
    var mentah = (maks - min) / 4;
    var pangkat = Math.pow(10, Math.floor(Math.log10(mentah)));
    var normal = mentah / pangkat;
    var langkah;
    if (normal <= 1) { langkah = 1; }
    else if (normal <= 2) { langkah = 2; }
    else if (normal <= 2.5) { langkah = 2.5; }
    else if (normal <= 5) { langkah = 5; }
    else { langkah = 10; }
    langkah *= pangkat;
    var bawah = Math.floor(min / langkah) * langkah;
    var atas = bawah + langkah * 4;
    if (atas < maks) { atas += langkah; }
    return { bawah: bawah, atas: atas };
  }

  /* Gambar sumbu Y (garis grid + label) dan sumbu X (label kategori). */
  function gambarSumbu(ctx, area, labelY, labelX, formatY) {
    var i, y;
    ctx.font = "11px system-ui, sans-serif";
    ctx.fillStyle = WARNA_TEKSLABEL;
    ctx.strokeStyle = WARNA_GRID;
    ctx.lineWidth = 1;
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    for (i = 0; i <= 4; i++) {
      y = area.y + (area.tinggi * i) / 4;
      var nilai = labelY.atas - ((labelY.atas - labelY.bawah) * i) / 4;
      ctx.beginPath();
      ctx.moveTo(area.x, y);
      ctx.lineTo(area.x + area.lebar, y);
      ctx.stroke();
      ctx.fillText(formatY(nilai), area.x - 8, y);
    }
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    labelX.forEach(function (teks, idx) {
      var x = area.x + ((idx + 0.5) * area.lebar) / labelX.length;
      ctx.fillText(teks, x, area.y + area.tinggi + 8);
    });
  }

  /* Grafik garis: satu atau beberapa seri di atas kategori yang sama. */
  function garis(kanvas, opsi) {
    var siap = siapkan(kanvas, opsi.tinggi || 260);
    var ctx = siap.ctx;
    var lebar = siap.lebar, tinggi = siap.tinggi;
    var padKiri = 56, padKanan = 14, padAtas = 14, padBawah = 48;
    var area = {
      x: padKiri, y: padAtas,
      lebar: lebar - padKiri - padKanan,
      tinggi: tinggi - padAtas - padBawah
    };
    var semuaNilai = [];
    opsi.seri.forEach(function (s) {
      s.nilai.forEach(function (v) { semuaNilai.push(v); });
    });
    var batas = batasSumbu(semuaNilai);
    if (opsi.mulaiNol) { batas.bawah = Math.min(0, batas.bawah); }

    gambarSumbu(ctx, area, batas, opsi.kategori, function (v) {
      return fmt(v, opsi.desimal || 0) + (opsi.satuanY || "");
    });

    opsi.seri.forEach(function (s, idxSeri) {
      var warna = s.warna || WARNA[idxSeri % WARNA.length];
      ctx.strokeStyle = warna;
      ctx.fillStyle = warna;
      ctx.lineWidth = 2.5;
      ctx.lineJoin = "round";
      ctx.beginPath();
      s.nilai.forEach(function (v, i) {
        var x = area.x + ((i + 0.5) * area.lebar) / s.nilai.length;
        var y = area.y + area.tinggi * (1 - (v - batas.bawah) / (batas.atas - batas.bawah));
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      });
      ctx.stroke();
      s.nilai.forEach(function (v, i) {
        var x = area.x + ((i + 0.5) * area.lebar) / s.nilai.length;
        var y = area.y + area.tinggi * (1 - (v - batas.bawah) / (batas.atas - batas.bawah));
        ctx.beginPath();
        ctx.arc(x, y, 3.5, 0, Math.PI * 2);
        ctx.fill();
      });
    });

    /* Legenda di bawah grafik, dengan jarak dari label sumbu X. */
    var lx = padKiri, ly = tinggi - 10;
    ctx.font = "12px system-ui, sans-serif";
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
    opsi.seri.forEach(function (s, idxSeri) {
      var warna = s.warna || WARNA[idxSeri % WARNA.length];
      ctx.fillStyle = warna;
      ctx.fillRect(lx, ly - 9, 14, 4);
      ctx.fillStyle = "#1f2a37";
      ctx.fillText(s.nama, lx + 20, ly);
      lx += 20 + ctx.measureText(s.nama).width + 22;
    });
  }

  /* Grafik batang vertikal: satu nilai per kategori. */
  function batang(kanvas, opsi) {
    var siap = siapkan(kanvas, opsi.tinggi || 260);
    var ctx = siap.ctx;
    var lebar = siap.lebar, tinggi = siap.tinggi;
    var padKiri = 56, padKanan = 14, padAtas = 14, padBawah = 30;
    var area = {
      x: padKiri, y: padAtas,
      lebar: lebar - padKiri - padKanan,
      tinggi: tinggi - padAtas - padBawah
    };
    var batas = batasSumbu(opsi.nilai);
    if (opsi.mulaiNol) { batas.bawah = 0; }
    gambarSumbu(ctx, area, batas, opsi.kategori, function (v) {
      return fmt(v, opsi.desimal || 0) + (opsi.satuanY || "");
    });
    var slot = area.lebar / opsi.nilai.length;
    var lebarBatang = Math.min(44, slot * 0.62);
    ctx.font = "11px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "bottom";
    opsi.nilai.forEach(function (v, i) {
      var x = area.x + slot * i + (slot - lebarBatang) / 2;
      var y = area.y + area.tinggi * (1 - (v - batas.bawah) / (batas.atas - batas.bawah));
      ctx.fillStyle = (opsi.warna && opsi.warna[i]) || WARNA[0];
      ctx.fillRect(x, y, lebarBatang, area.y + area.tinggi - y);
      ctx.fillStyle = "#1f2a37";
      ctx.fillText(fmt(v, opsi.desimal || 0), x + lebarBatang / 2, y - 4);
    });
  }

  /* Grafik batang horizontal: cocok untuk peringkat provinsi. */
  function batangHorizontal(kanvas, opsi) {
    var barisTinggi = 30;
    var siap = siapkan(kanvas, opsi.label.length * barisTinggi + 34);
    var ctx = siap.ctx;
    var lebar = siap.lebar, tinggi = siap.tinggi;
    var padKiri = 132, padKanan = 62, padAtas = 10, padBawah = 8;
    var area = {
      x: padKiri, y: padAtas,
      lebar: lebar - padKiri - padKanan,
      tinggi: tinggi - padAtas - padBawah
    };
    var maks = Math.max.apply(null, opsi.nilai) * 1.08;
    ctx.font = "12px system-ui, sans-serif";
    opsi.label.forEach(function (teks, i) {
      var y = area.y + i * barisTinggi;
      var panjang = (opsi.nilai[i] / maks) * area.lebar;
      ctx.fillStyle = WARNA[i % WARNA.length];
      ctx.fillRect(area.x, y + 4, panjang, 18);
      ctx.fillStyle = "#1f2a37";
      ctx.textAlign = "right";
      ctx.textBaseline = "middle";
      ctx.fillText(teks, area.x - 8, y + 13);
      ctx.textAlign = "left";
      ctx.fillText(fmt(opsi.nilai[i], opsi.desimal || 0), area.x + panjang + 8, y + 13);
    });
  }

  /* Grafik batang berkelompok: dua seri berdampingan per kategori. */
  function batangKelompok(kanvas, opsi) {
    var siap = siapkan(kanvas, opsi.tinggi || 280);
    var ctx = siap.ctx;
    var lebar = siap.lebar, tinggi = siap.tinggi;
    var padKiri = 56, padKanan = 14, padAtas = 14, padBawah = 48;
    var area = {
      x: padKiri, y: padAtas,
      lebar: lebar - padKiri - padKanan,
      tinggi: tinggi - padAtas - padBawah
    };
    var semua = [];
    opsi.seri.forEach(function (s) { s.nilai.forEach(function (v) { semua.push(v); }); });
    var batas = { bawah: 0, atas: Math.max.apply(null, semua) * 1.12 };
    gambarSumbu(ctx, area, batas, opsi.kategori, function (v) {
      return fmt(v, opsi.desimal || 0) + (opsi.satuanY || "");
    });
    var slot = area.lebar / opsi.kategori.length;
    var lebarBatang = Math.min(26, slot / (opsi.seri.length + 1));
    opsi.seri.forEach(function (s, idxSeri) {
      ctx.fillStyle = s.warna || WARNA[idxSeri % WARNA.length];
      s.nilai.forEach(function (v, i) {
        var x = area.x + slot * i + (slot - lebarBatang * opsi.seri.length) / 2 + idxSeri * lebarBatang;
        var y = area.y + area.tinggi * (1 - v / batas.atas);
        ctx.fillRect(x, y, lebarBatang, area.y + area.tinggi - y);
      });
    });
    var lx = padKiri, ly = tinggi - 10;
    ctx.font = "12px system-ui, sans-serif";
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
    opsi.seri.forEach(function (s, idxSeri) {
      var warna = s.warna || WARNA[idxSeri % WARNA.length];
      ctx.fillStyle = warna;
      ctx.fillRect(lx, ly - 9, 14, 4);
      ctx.fillStyle = "#1f2a37";
      ctx.fillText(s.nama, lx + 20, ly);
      lx += 20 + ctx.measureText(s.nama).width + 22;
    });
  }

  return { garis: garis, batang: batang, batangHorizontal: batangHorizontal, batangKelompok: batangKelompok, fmt: fmt };
})();
