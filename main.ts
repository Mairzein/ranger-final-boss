// Name the Final Boss — Entry 1 (RANGER.CO / Welly, Divisi Growth)
// Baris entry berasal dari daftar final terkunci Fadan (Alur 4, Welly):
// work/final-boss/daftar_final_10.md, Entry 1. Isi output TIDAK berubah
// dari versi pertama: tepat 44 karakter, tanpa newline di akhir.
//
// Program menulis baris itu ke /output/entry.txt (BUKAN stdout).
// Gate make.fun: UTF-8, 1-60 karakter, bukan spasi saja.
// Di luar container grader, MAKEFUN_OUTPUT_DIR menggantikan /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Revisi sesi Welly (perbaikan thinking_revised): konstanta dipisah dari
// fungsi tulis, dan pembuatan direktori output dibuat eksplisit supaya
// program tetap jalan walau /output belum ada.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/** Baris Entry 1 yang terkunci — jangan diubah tanpa kunci ulang Fadan. */
const ENTRY_LINE = "MALACHAR, Devourer of a Thousand Final Saves";

/** Direktori output grader; env hanya untuk uji lokal di luar container. */
function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

/** Tulis baris entry persis apa adanya (UTF-8, tanpa tambahan newline). */
function writeEntry(line: string): void {
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), line, "utf8");
}

writeEntry(ENTRY_LINE);
