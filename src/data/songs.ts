export type Song = {
  id: string;
  title: string;
  artist: string;
  /** Local file under /public/music. Keep configurable; null = not added yet. */
  audio: string | null;
  /** Local cover under /public/covers. Falls back to a warm gradient tile if missing. */
  cover?: string;
  hue: number;
};

/**
 * Add a new song by appending one object here — playlist, player, artwork,
 * next/previous and duration all pick it up automatically.
 */
export const songs: Song[] = [
  {
    id: "zulfaaan",
    title: "Zulfaaan",
    artist: "SARRB",
    audio: "/music/zulfaaan.mp3",
    cover: "/covers/zulfaaan.jpg",
    hue: 28,
  },
  {
    id: "tu-meri-rahe",
    title: "Tu Meri Rahe",
    artist: "Abdul Shaikh x Pranav Barange",
    audio: "/music/tu-meri-rahe.mp3",
    cover: "/covers/tu-meri-rahe.jpg",
    hue: 40,
  },
  {
    id: "udi-udi",
    title: "UDI UDI",
    artist: "Aneesh Poojari",
    audio: "/music/udi-udi.mp3",
    cover: "/covers/udi-udi.jpg",
    hue: 18,
  },
  {
    id: "zulfein",
    title: "Zulfein",
    artist: "Mehul Mahesh",
    audio: "/music/zulfein.mp3",
    cover: "/covers/zulfein.jpg",
    hue: 52,
  },
  {
    id: "farak",
    title: "Farak",
    artist: "Taare",
    audio: "/music/farak.mp3",
    cover: "/covers/farak.jpg",
    hue: 34,
  },
  {
    id: "meena-bazaar",
    title: "Meena Bazaar",
    artist: "Keshav Tyohar",
    audio: "/music/meena-bazaar.mp3",
    cover: "/covers/meena-bazaar.jpg",
    hue: 12,
  },
  {
    id: "banjaare-barsaat",
    title: "Banjaare Barsaat",
    artist: "Brand New Day Edition",
    audio: "/music/banjaare-barsaat.mp3",
    cover: "/covers/banjaare-barsaat.jpg",
    hue: 46,
  },
  {
    id: "noor",
    title: "Noor",
    artist: "Noor Khan x Madhurxo",
    audio: "/music/noor.mp3",
    cover: "/covers/noor.jpg",
    hue: 60,
  },
  {
    id: "tere-nainon",
    title: "Tere Nainon",
    artist: "Dhun Sessions",
    audio: "/music/tere-nainon.mp3",
    cover: "/covers/tere-nainon.jpg",
    hue: 22,
  },
  {
    id: "barbaad",
    title: "Barbaad",
    artist: "Jubin Nautiyal",
    audio: "/music/barbaad.mp3",
    cover: "/covers/barbaad.jpg",
    hue: 8,
  },
  {
    id: "woh",
    title: "Woh",
    artist: "Khatth ft. Sthiti",
    audio: "/music/woh.mp3",
    cover: "/covers/woh.jpg",
    hue: 36,
  },
  {
    id: "dikshant",
    title: "Dikshant",
    artist: "Aankhon Se Batana",
    audio: "/music/dikshant.mp3",
    cover: "/covers/dikshant.jpg",
    hue: 44,
  },
  {
    id: "gulaab",
    title: "Gulaab",
    artist: "AMR8 x Praagya",
    audio: "/music/gulaab.mp3",
    cover: "/covers/gulaab.jpg",
    hue: 16,
  },
  {
    id: "kaafi-hai-na",
    title: "Kaafi Hai Na",
    artist: "Jonita Gandhi",
    audio: "/music/kaafi-hai-na.mp3",
    cover: "/covers/kaafi-hai-na.jpg",
    hue: 50,
  },
  {
    id: "o-maahi",
    title: "O Maahi",
    artist: "Arijit Singh",
    audio: "/music/o-maahi.mp3",
    cover: "/covers/o-maahi.jpg",
    hue: 15,
  },
  {
    id: "raanjhana",
    title: "Raanjhana",
    artist: "A.R. Rahman",
    audio: "/music/raanjhana.mp3",
    cover: "/covers/raanjhana.jpg",
    hue: 25,
  },
  {
    id: "sajni-reprise",
    title: "Sajni (Reprise)",
    artist: "Jalaluddin",
    audio: "/music/sajni-reprise.mp3",
    cover: "/covers/sajni-reprise.jpg",
    hue: 35,
  },
  {
    id: "raabta",
    title: "Raabta",
    artist: "Arijit Singh",
    audio: "/music/raabta.mp3",
    cover: "/covers/raabta.jpg",
    hue: 45,
  },
  {
    id: "agar-tum-saath-ho",
    title: "Agar Tum Saath Ho",
    artist: "Alka Yagnik & Arijit Singh",
    audio: "/music/agar-tum-saath-ho.mp3",
    cover: "/covers/agar-tum-saath-ho.jpg",
    hue: 55,
  },
  {
    id: "channa-mereya",
    title: "Channa Mereya",
    artist: "Arijit Singh",
    audio: "/music/channa-mereya.mp3",
    cover: "/covers/channa-mereya.jpg",
    hue: 5,
  },
  {
    id: "ilahi",
    title: "Ilahi",
    artist: "Arijit Singh",
    audio: "/music/ilahi.mp3",
    cover: "/covers/ilahi.jpg",
    hue: 65,
  },
  {
    id: "your-thoughts",
    title: "Your Thoughts",
    artist: "Nav Singh, DaChamp & Arjan Gill",
    audio: "/music/your-thoughts.mp3",
    cover: "/covers/your-thoughts.jpg",
    hue: 70,
  }
];