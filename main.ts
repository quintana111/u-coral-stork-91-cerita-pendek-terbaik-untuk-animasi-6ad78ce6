// Cerita Pendek Terbaik untuk Animasi AI — "Mira dan Paus"
// 865 characters, 871 bytes, no trailing newline. Written verbatim to entry.txt.
import { mkdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";

const paragraphs = [
  "Setiap hujan turun, Mira berlari ke genangan di ujung gang. Di sana tinggal Paus — seekor paus sebesar telapak tangan, yang berenang di air sedalam mata kaki.",
  "Mira memberinya remah roti dan cerita. Tentang sekolah, tentang ayah yang bekerja di laut dan belum pulang. Paus mendengarkan dengan mata hitam berkilau, lalu menyemburkan air ke langit, menjadi pelangi kecil.",
  "Musim hujan berakhir. Genangan menyusut, tinggal sebesar piring. Paus berbaring miring, siripnya mengepak pelan.",
  "Mira mengambil ember, mengisi air dari sumur, lalu menggendong Paus di dadanya. Ia mengayuh sepeda sampai ke pantai, kakinya gemetar, embernya hampir tumpah.",
  "Di bibir ombak, ia melepaskan Paus. Paus itu membesar, membesar — menjadi paus sungguhan — lalu menyelam dan menyemburkan air setinggi langit.",
  "Di kejauhan, sebuah perahu kecil pulang. Di atasnya, ayah melambaikan tangan.",
];

const story = paragraphs.join("\n\n");

function isDirectory(p: string): boolean {
  try {
    return statSync(p).isDirectory();
  } catch {
    return false;
  }
}

function resolveOutputPath(): string {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (outDir) {
    return resolve(process.cwd(), outDir, "entry.txt");
  }
  const outPath = process.env.OUTPUT_PATH;
  if (outPath) {
    const resolved = resolve(process.cwd(), outPath);
    return isDirectory(resolved) ? join(resolved, "entry.txt") : resolved;
  }
  const arg = process.argv[2];
  if (arg) {
    const resolved = resolve(process.cwd(), arg);
    return isDirectory(resolved) ? join(resolved, "entry.txt") : resolved;
  }
  return "/output/entry.txt";
}

const outputPath = resolveOutputPath();
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, story, "utf8");
