// Cerita pendek terbaik untuk animasi — v2 (array join, no trailing newline).
import * as fs from "node:fs";
import * as path from "node:path";

const paragraphs: string[] = [
  "Setiap hujan turun, Mira berlari ke genangan di ujung gang. Di sana tinggal Paus — seekor paus sebesar telapak tangan, yang berenang di air sedalam mata kaki.",
  "Mira memberinya remah roti dan cerita. Tentang sekolah, tentang ayah yang bekerja di laut dan belum pulang. Paus mendengarkan dengan mata hitam berkilau, lalu menyemburkan air ke langit, menjadi pelangi kecil.",
  "Musim hujan berakhir. Genangan menyusut, tinggal sebesar piring. Paus berbaring miring, siripnya mengepak pelan.",
  "Mira mengambil ember, mengisi air dari sumur, lalu menggendong Paus di dadanya. Ia mengayuh sepeda sampai ke pantai, kakinya gemetar, embernya hampir tumpah.",
  "Di bibir ombak, ia melepaskan Paus. Paus itu membesar, membesar — menjadi paus sungguhan — lalu menyelam dan menyemburkan air setinggi langit.",
  "Di kejauhan, sebuah perahu kecil pulang. Di atasnya, ayah melambaikan tangan.",
];

const story: string = paragraphs.join("\n\n");

function resolveOutputPath(): string {
  const makefunDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (makefunDir) {
    return path.resolve(makefunDir, "entry.txt");
  }
  const outputPath = process.env.OUTPUT_PATH;
  if (outputPath) {
    return path.resolve(outputPath);
  }
  const arg = process.argv[2];
  if (arg) {
    const resolved = path.resolve(arg);
    if (fs.existsSync(resolved) && fs.statSync(resolved).isDirectory()) {
      return path.join(resolved, "entry.txt");
    }
    return resolved;
  }
  return "/output/entry.txt";
}

const outPath: string = resolveOutputPath();
fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, story, "utf8");
