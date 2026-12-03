// Name the Final Boss — Entry 1 (RANGER.CO / Welly, Divisi Growth)
// Menulis tepat 1 baris nama final boss ke /output/entry.txt (BUKAN stdout).
// Gate make.fun: UTF-8, 1-60 karakter, bukan spasi saja. Baris ini 44 karakter.
// Di luar container grader, MAKEFUN_OUTPUT_DIR menggantikan /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE = "MALACHAR, Devourer of a Thousand Final Saves";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY_LINE, "utf8");
