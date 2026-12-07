// Boost-X daily 20261207 — entry program (Node 22, standard library only).
//
// The entry is four posts of the entrant's own on X, all from @Indraono1990,
// each a quote of a different @makefunai post of this bounty's pool (floor
// post 2129538928789303646 on): Aura, Comnyang, Rakazo and Orion AI.
// This program runs deterministically, so both grader runs write the same
// bytes. It does two things:
//   1. It copies POSTS.json from the repository root to /output/POSTS.json.
//      The house reads POSTS.json from the repository; nothing written here
//      is scored.
//   2. It writes the four ready-to-post quote texts to /output/entry.txt,
//      one per line, in the order Aura, Comnyang, Rakazo, Orion AI.
// Each text carries @makefunai, make.fun and the entrant's play code, in
// words of its own. PLAY_CODE below is a placeholder: the parent replaces
// it with the real code from GET /api/competitions/boost-x-daily-20261207-2000/play-code
// before the texts are handed to the person posting. Never post with the
// placeholder still in place — the house refuses an entry whose posts carry
// no play code of the entrant's.

import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// TODO(parent): replace with the real play code for this bounty.
const PLAY_CODE = "makefun-PLAY-CODE-HERE";

const QUOTES: string[] = [
  "Desainer + Claude bikin tool landing page dari satu prompt, tembus $50K MRR tanpa modal luar. Kalau satu prompt bisa jadi mesin uang segini, prompt apa yang kamu kirim hari ini? @makefunai make.fun " +
    PLAY_CODE,
  "Kucing piksel $3.90 yang ngingetin kamu stretching, cuan $4.551 di bulan pertama. Ide kecil, dieksekusi serius, hasilnya nyata. Kamu masih nunggu ide sempurna? @makefunai make.fun " +
    PLAY_CODE,
  "Sehari bangun aplikasi open-source buat AI bots, sebulan kemudian $5K MRR. Kecepatan eksekusi ngalahin alat tercanggih. Yang lambat cuma alasanmu. @makefunai make.fun " +
    PLAY_CODE,
  "Nggak bisa coding, tapi bangun CRM buat agen asuransi sampai $112K sebulan, lalu dijual. Alasan 'aku nggak bisa coding' resmi kedaluwarsa hari ini. @makefunai make.fun " +
    PLAY_CODE,
];

mkdirSync(OUTPUT_DIR, { recursive: true });

try {
  copyFileSync(join(BOT_DIR, "POSTS.json"), join(OUTPUT_DIR, "POSTS.json"));
} catch (err) {
  console.error(
    `POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`,
  );
  process.exit(1);
}

writeFileSync(join(OUTPUT_DIR, "entry.txt"), QUOTES.join("\n") + "\n", "utf8");

// The house refuses a POSTS.json that names no posts, so fail loudly here
// instead of handing the grader a silent bad copy. The check is lenient on
// purpose: any https address with /status/ passes, x.com or twitter.com.
let posts: unknown;
try {
  posts = JSON.parse(readFileSync(join(OUTPUT_DIR, "POSTS.json"), "utf8"));
} catch (err) {
  console.error(`POSTS.json could not be parsed: ${(err as Error).message}`);
  process.exit(1);
}
const list = (posts as { posts?: unknown }).posts;
if (
  !Array.isArray(list) ||
  list.length < 1 ||
  list.length > 4 ||
  list.some(
    (u) =>
      typeof u !== "string" ||
      !u.startsWith("https://") ||
      !u.includes("/status/"),
  )
) {
  console.error(
    "POSTS.json must hold a posts array of 1 to 4 https:// addresses with /status/",
  );
  process.exit(1);
}
