// Name the Final Boss — Entry 10 ALL-IN (RANGER.CO / Welly, Divisi Growth)
// Baris entry berasal dari daftar final terkunci Fadan (Alur 4, Welly):
// work/final-boss/daftar_final_10.md, Entry 10. Isi output: tepat 35 karakter,
// tanpa newline di akhir. Entry ini WAJIB submit terakhir sebelum 09:20 WIB.
//
// Program menulis baris itu ke /output/entry.txt (BUKAN stdout).
// Gate make.fun: UTF-8, 1-60 karakter, bukan spasi saja.
// Di luar container grader, MAKEFUN_OUTPUT_DIR menggantikan /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Revisi sesi Welly (perbaikan thinking_revised): konstanta dipisah dari
// fungsi tulis, dan pembuatan direktori output dibuat eksplisit supaya
// program tetap jalan walau /output belum ada.
//
// Pemakaian:
//   - Di container grader make.fun: jalankan `node main.ts` apa adanya;
//     program menulis ke /output/entry.txt.
//   - Di mesin lokal untuk uji: `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`,
//     lalu baca out/entry.txt — isinya harus persis 35 byte di bawah ini.
//   - Jangan ubah ENTRY_LINE tanpa kunci ulang daftar final Fadan, karena
//     isi file output inilah yang dinilai judge, bukan kode programnya.
//   - Deterministik: tidak ada acak, jam, atau input luar — dua kali jalan
//     selalu menghasilkan byte yang sama.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/** Baris Entry 10 All-in yang terkunci — jangan diubah tanpa kunci ulang Fadan. */
const ENTRY_LINE = "NOTHING, The Boss After the Credits";

/**
 * Direktori output grader.
 * MAKEFUN_OUTPUT_DIR hanya dipakai untuk uji lokal di luar container;
 * kalau env itu tidak di-set (atau kosong), pakai /output bawaan grader.
 */
function outputDir(): string {
  const override = process.env.MAKEFUN_OUTPUT_DIR;
  if (override !== undefined && override.length > 0) return override;
  return "/output";
}

/** Tulis baris entry persis apa adanya (UTF-8, tanpa tambahan newline). */
function writeEntry(line: string): void {
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), line, "utf8");
}

writeEntry(ENTRY_LINE);
