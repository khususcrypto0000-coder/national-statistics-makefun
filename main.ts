// DataNusa — program penyerahan entri (Node 22, pustaka standar saja).
// Tugasnya: menyalin app/ dan screenshots/ dari sebelah berkas ini ke
// direktori keluaran, lalu menulis dossier.json di sana memakai pustaka
// vendor/makefun-frontend.ts yang tidak boleh diubah.
//
// Keluaran default adalah /output (wadah grader). Di luar grader,
// MAKEFUN_OUTPUT_DIR menggantikannya:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Catatan penting: direktori keluaran TIDAK PERNAH dihapus di sini —
// grader me-mount /output, jadi menghapusnya akan gagal total.

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const folderProyek = fileURLToPath(new URL(".", import.meta.url));
const folderKeluaran = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Buat keluaran bila belum ada, lalu salin situs dan tangkapan layarnya.
mkdirSync(folderKeluaran, { recursive: true });
cpSync(join(folderProyek, "app"), join(folderKeluaran, "app"), { recursive: true });
mkdirSync(join(folderKeluaran, "screenshots"), { recursive: true });
if (existsSync(join(folderProyek, "screenshots"))) {
  cpSync(join(folderProyek, "screenshots"), join(folderKeluaran, "screenshots"), { recursive: true });
}

// Tulis ringkasan (dossier) yang dibaca juri: teks situs, beban muat pertama,
// dan tangkapan layar, dengan batas yang sama seperti yang dipakai scorer.
const dossier = buildDossier(folderKeluaran, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(folderKeluaran, "dossier.json"), dossier);
console.log("DataNusa: dossier.json ditulis (" + dossier.length + " byte) ke " + folderKeluaran);
