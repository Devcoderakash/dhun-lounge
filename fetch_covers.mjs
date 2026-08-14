import fs from 'fs';
import path from 'path';

const songs = [
  { id: "zulfaaan", title: "Zulfaaan", artist: "SARRB" },
  { id: "tu-meri-rahe", title: "Tu Meri Rahe", artist: "Abdul Shaikh x Pranav Barange" },
  { id: "udi-udi", title: "UDI UDI", artist: "Aneesh Poojari" },
  { id: "zulfein", title: "Zulfein", artist: "Mehul Mahesh" },
  { id: "farak", title: "Farak", artist: "Taare" },
  { id: "meena-bazaar", title: "Meena Bazaar", artist: "Keshav Tyohar" },
  { id: "banjaare-barsaat", title: "Banjaare Barsaat", artist: "Brand New Day Edition" },
  { id: "noor", title: "Noor", artist: "Noor Khan" },
  { id: "tere-nainon", title: "Tere Nainon", artist: "Dhun Sessions" },
  { id: "barbaad", title: "Barbaad", artist: "Jubin Nautiyal" },
  { id: "woh", title: "Woh", artist: "Khatth" },
  { id: "dikshant", title: "Aankhon Se Batana", artist: "Dikshant" },
  { id: "gulaab", title: "Gulaab", artist: "AMR8 x Praagya" },
  { id: "kaafi-hai-na", title: "Kaafi Hai Na", artist: "Jonita Gandhi" },
  // New songs
  { id: "o-maahi", title: "O Maahi", artist: "Arijit Singh" },
  { id: "raanjhana", title: "Raanjhana", artist: "A.R. Rahman" }, // Also could be Arijit Singh but let's just search title
  { id: "sajni-reprise", title: "Sajni (Reprise)", artist: "Jalaluddin" }, // Or Ram Sampath/Arijit. 
  { id: "raabta", title: "Raabta", artist: "Arijit Singh" },
  { id: "agar-tum-saath-ho", title: "Agar Tum Saath Ho", artist: "Alka Yagnik & Arijit Singh" },
  { id: "channa-mereya", title: "Channa Mereya", artist: "Arijit Singh" },
  { id: "ilahi", title: "Ilahi", artist: "Arijit Singh" }
];

const coversDir = path.join(process.cwd(), 'public', 'covers');
if (!fs.existsSync(coversDir)) {
  fs.mkdirSync(coversDir, { recursive: true });
}

async function fetchCover(song) {
  const query = encodeURIComponent(`${song.title} ${song.artist}`);
  const url = `https://itunes.apple.com/search?term=${query}&entity=song&limit=1`;
  
  try {
    const res = await fetch(url);
    const data = await res.json();
    
    if (data.results && data.results.length > 0) {
      const coverUrl = data.results[0].artworkUrl100.replace('100x100bb', '600x600bb'); // high quality
      const imgRes = await fetch(coverUrl);
      const buffer = await imgRes.arrayBuffer();
      const dest = path.join(coversDir, `${song.id}.jpg`);
      fs.writeFileSync(dest, Buffer.from(buffer));
      console.log(`✅ Downloaded cover for ${song.title}`);
    } else {
      console.log(`❌ No cover found for ${song.title}`);
    }
  } catch (err) {
    console.error(`Error fetching cover for ${song.title}:`, err.message);
  }
}

async function main() {
  for (const song of songs) {
    await fetchCover(song);
    // Be nice to the API
    await new Promise(r => setTimeout(r, 1000));
  }
}

main();
