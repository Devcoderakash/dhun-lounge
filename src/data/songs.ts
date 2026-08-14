export type Song = {
  id: string;
  title: string;
  artist: string;
  /** Local file under /public/music. Keep configurable; null = not added yet. */
  audio: string | null;
  hue: number;
};

export const songs: Song[] = [
  { id: "zulfaaan", title: "Zulfaaan", artist: "Dhun Sessions", audio: null, hue: 28 },
  { id: "tu-meri-rahe", title: "Tu Meri Rahe", artist: "Dhun Sessions", audio: null, hue: 40 },
  { id: "udi-udi", title: "UDI UDI", artist: "Dhun Sessions", audio: null, hue: 18 },
  { id: "zulfein", title: "Zulfein", artist: "Dhun Sessions", audio: null, hue: 52 },
  { id: "farak", title: "Farak", artist: "Taare", audio: "/music/farak.mp3", hue: 34 },
  { id: "meena-bazaar", title: "Meena Bazaar", artist: "Dhun Sessions", audio: null, hue: 12 },
  {
    id: "banjaare-barsaat",
    title: "Banjaare Barsaat",
    artist: "Brand New Day Edition",
    audio: "/music/banjaare-barsaat.mp3",
    hue: 46,
  },
  { id: "noor", title: "Noor", artist: "Dhun Sessions", audio: null, hue: 60 },
  { id: "tere-nainon", title: "Tere Nainon", artist: "Dhun Sessions", audio: null, hue: 22 },
  { id: "barbaad", title: "Barbaad", artist: "Jubin Nautiyal", audio: "/music/barbaad.mp3", hue: 8 },
  { id: "woh", title: "Woh", artist: "Dhun Sessions", audio: null, hue: 36 },
  {
    id: "dikshant",
    title: "Dikshant",
    artist: "Aankhon Se Batana",
    audio: "/music/dikshant.mp3",
    hue: 44,
  },
  { id: "gulaab", title: "Gulaab", artist: "AMR8 x Praagya", audio: "/music/gulaab.mp3", hue: 16 },
  {
    id: "kaafi-hai-na",
    title: "Kaafi Hai Na",
    artist: "Jonita Gandhi",
    audio: "/music/kaafi-hai-na.mp3",
    hue: 50,
  },
];