import fs from 'fs';
import path from 'path';

const songs = [
  { id: "tu-meri-rahe" },
  { id: "udi-udi" },
  { id: "banjaare-barsaat" },
  { id: "tere-nainon" },
  { id: "gulaab" },
  { id: "sajni-reprise" }
];

const coversDir = path.join(process.cwd(), 'public', 'covers');

async function main() {
  for (const song of songs) {
    const dest = path.join(coversDir, `${song.id}.jpg`);
    if (!fs.existsSync(dest)) {
      console.log(`Fetching placeholder for ${song.id}...`);
      // Use picsum with seed to get unique but consistent placeholder
      const url = `https://picsum.photos/seed/${song.id}/400/400`;
      try {
        const res = await fetch(url);
        const buffer = await res.arrayBuffer();
        fs.writeFileSync(dest, Buffer.from(buffer));
        console.log(`✅ Downloaded placeholder for ${song.id}`);
      } catch (err) {
        console.error(`Failed to fetch for ${song.id}:`, err);
      }
    }
  }
}
main();
