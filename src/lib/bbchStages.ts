/** BBCH stages organized by crop category */

export type BbchStage = {
  value: string;
  label: string;
};

export type CropCategory = "cereals" | "oilseeds" | "potato" | "sugarbeet" | "legumes" | "vegetables" | "fruit" | "default";

const CEREALS: BbchStage[] = [
  { value: "00", label: "00 – Torrt frö (groning ej påbörjad)" },
  { value: "01", label: "01 – Fröet börjar svälla" },
  { value: "03", label: "03 – Fröet färdigsväller" },
  { value: "05", label: "05 – Roten bryter fram ur fröet" },
  { value: "07", label: "07 – Koleoptilen bryter fram" },
  { value: "09", label: "09 – Uppkomst: koleoptilen genom jordytan" },
  { value: "10", label: "10 – Första bladet synligt" },
  { value: "11", label: "11 – Första bladet utvecklat" },
  { value: "12", label: "12 – 2 blad utvecklade" },
  { value: "13", label: "13 – 3 blad utvecklade" },
  { value: "14", label: "14 – 4 blad utvecklade" },
  { value: "15", label: "15 – 5 blad utvecklade" },
  { value: "19", label: "19 – 9 eller fler blad utvecklade" },
  { value: "20", label: "20 – Ingen sidoskottbildning" },
  { value: "21", label: "21 – 1 sidoskott synligt" },
  { value: "22", label: "22 – 2 sidoskott synliga" },
  { value: "23", label: "23 – 3 sidoskott synliga" },
  { value: "25", label: "25 – 5 sidoskott synliga" },
  { value: "29", label: "29 – Sidoskottbildning avslutad" },
  { value: "30", label: "30 – Stråskjutning börjar" },
  { value: "31", label: "31 – 1:a noden kännbar" },
  { value: "32", label: "32 – 2:a noden kännbar" },
  { value: "33", label: "33 – 3:e noden kännbar" },
  { value: "37", label: "37 – Flaggbladet just synligt" },
  { value: "39", label: "39 – Flaggbladets bladslida svälld" },
  { value: "41", label: "41 – Bladslidan förlängs" },
  { value: "43", label: "43 – Axet börjar skjutas upp" },
  { value: "45", label: "45 – Bladslidan svälld" },
  { value: "47", label: "47 – Bladslidan öppnar sig" },
  { value: "49", label: "49 – Axet börjar framträda" },
  { value: "51", label: "51 – Axet delvis synligt" },
  { value: "55", label: "55 – Axet halvt framme" },
  { value: "59", label: "59 – Axet helt framme" },
  { value: "61", label: "61 – Blomning börjar" },
  { value: "65", label: "65 – Full blomning" },
  { value: "69", label: "69 – Blomning avslutad" },
  { value: "71", label: "71 – Kärna i vattenmognad" },
  { value: "73", label: "73 – Tidig mjölkmognad" },
  { value: "75", label: "75 – Sen mjölkmognad" },
  { value: "77", label: "77 – Sen mjölkmognad (kärna hårdnar)" },
  { value: "83", label: "83 – Tidig degmognad" },
  { value: "85", label: "85 – Degmognad" },
  { value: "87", label: "87 – Sen degmognad" },
  { value: "89", label: "89 – Fullmognad" },
  { value: "92", label: "92 – Övermognad" },
  { value: "97", label: "97 – Växt avdöd / skördat" },
  { value: "99", label: "99 – Skördad produkt" },
];

const OILSEEDS: BbchStage[] = [
  { value: "00", label: "00 – Torrt frö" },
  { value: "01", label: "01 – Fröet börjar svälla" },
  { value: "05", label: "05 – Roten bryter fram" },
  { value: "09", label: "09 – Uppkomst" },
  { value: "10", label: "10 – Hjärtblad utvecklade" },
  { value: "11", label: "11 – 1:a örtbladet utvecklat" },
  { value: "12", label: "12 – 2 örtblad" },
  { value: "13", label: "13 – 3 örtblad" },
  { value: "14", label: "14 – 4 örtblad" },
  { value: "15", label: "15 – 5 örtblad" },
  { value: "16", label: "16 – 6 örtblad" },
  { value: "18", label: "18 – 8 örtblad" },
  { value: "19", label: "19 – 9 eller fler örtblad (höststadie)" },
  { value: "20", label: "20 – Ingen sidoskottbildning" },
  { value: "21", label: "21 – Tillväxt efter vinterperiod" },
  { value: "30", label: "30 – Stjälkens rosett börjar sträckas" },
  { value: "31", label: "31 – 1 synlig internod" },
  { value: "32", label: "32 – 2 synliga internoder" },
  { value: "33", label: "33 – 3 synliga internoder" },
  { value: "39", label: "39 – 9 eller fler internoder" },
  { value: "50", label: "50 – Knoppstadium: knoppar synliga ovanifrån" },
  { value: "51", label: "51 – Knoppar i nivå med yngsta bladen" },
  { value: "53", label: "53 – Knopparna ovan bladnivå" },
  { value: "55", label: "55 – Enskilda knoppar synliga (ej öppna)" },
  { value: "57", label: "57 – Enskilda knoppar gula" },
  { value: "59", label: "59 – Första kronbladen synliga" },
  { value: "60", label: "60 – Första blommorna öppna" },
  { value: "61", label: "61 – 10% av blommorna öppna" },
  { value: "63", label: "63 – 30% av blommorna öppna" },
  { value: "65", label: "65 – Full blomning – 50% öppna" },
  { value: "67", label: "67 – Blomning avtar" },
  { value: "69", label: "69 – Blomning avslutad" },
  { value: "71", label: "71 – 10% av skidorna slutstorlek" },
  { value: "73", label: "73 – 30% av skidorna slutstorlek" },
  { value: "75", label: "75 – 50% av skidorna slutstorlek" },
  { value: "79", label: "79 – Nästan alla skidor slutstorlek" },
  { value: "80", label: "80 – Frömognad börjar" },
  { value: "83", label: "83 – 30% av fröna mogna (bruna/svarta)" },
  { value: "85", label: "85 – 50% av fröna mogna" },
  { value: "87", label: "87 – 70% av fröna mogna" },
  { value: "89", label: "89 – Fullmognad" },
  { value: "92", label: "92 – Övermognad" },
  { value: "97", label: "97 – Skördat" },
  { value: "99", label: "99 – Skördad produkt" },
];

const POTATO: BbchStage[] = [
  { value: "00", label: "00 – Utsädesknöl (vilande)" },
  { value: "01", label: "01 – Groning startar" },
  { value: "03", label: "03 – Groddarna 2–3 mm" },
  { value: "05", label: "05 – Groddar > 5 mm" },
  { value: "09", label: "09 – Uppkomst: grodd genom jordytan" },
  { value: "10", label: "10 – Första bladen vecklar ut" },
  { value: "11", label: "11 – 1:a bladet/bladparet på huvudstjälken" },
  { value: "12", label: "12 – 2:a bladet/bladparet" },
  { value: "13", label: "13 – 3:e bladet/bladparet" },
  { value: "15", label: "15 – 5:e bladet/bladparet" },
  { value: "19", label: "19 – 9 eller fler blad utvecklade" },
  { value: "20", label: "20 – Sidoskott från bladbasen" },
  { value: "21", label: "21 – 1 sidoskott" },
  { value: "29", label: "29 – Sidoskottbildning avslutad" },
  { value: "30", label: "30 – Blasten sluter sig i raden" },
  { value: "31", label: "31 – 10% av blasten sluter sig" },
  { value: "35", label: "35 – 50% av blasten sluter sig" },
  { value: "39", label: "39 – Full marktäckning" },
  { value: "40", label: "40 – Stolonbildning börjar" },
  { value: "41", label: "41 – Stoloner > 5 mm" },
  { value: "43", label: "43 – Knölanläggning (stolon-ände svälld)" },
  { value: "45", label: "45 – Knölar 2 cm diameter" },
  { value: "51", label: "51 – Knoppar synliga" },
  { value: "55", label: "55 – Knoppar tydliga, ej öppna" },
  { value: "60", label: "60 – Första blommorna öppna" },
  { value: "65", label: "65 – Full blomning" },
  { value: "69", label: "69 – Blomning avslutad" },
  { value: "70", label: "70 – Knölar i tillväxt" },
  { value: "71", label: "71 – 10% av knölarna slutstorlek" },
  { value: "75", label: "75 – 50% av knölarna slutstorlek" },
  { value: "79", label: "79 – Nästan alla knölar slutstorlek" },
  { value: "89", label: "89 – Skalet sitter fast, mogna knölar" },
  { value: "91", label: "91 – Blasten gulnar" },
  { value: "93", label: "93 – Blasten brunfärgad / dör av" },
  { value: "97", label: "97 – Blast avdöd / blastdödad" },
  { value: "99", label: "99 – Skördad produkt" },
];

const SUGARBEET: BbchStage[] = [
  { value: "00", label: "00 – Torrt frö" },
  { value: "01", label: "01 – Fröet börjar svälla" },
  { value: "05", label: "05 – Roten bryter fram" },
  { value: "09", label: "09 – Uppkomst: hjärtblad genom jordytan" },
  { value: "10", label: "10 – Hjärtblad helt utvecklade" },
  { value: "11", label: "11 – 1:a örtbladsparet" },
  { value: "12", label: "12 – 2:a örtbladsparet" },
  { value: "13", label: "13 – 3:e örtbladsparet" },
  { value: "14", label: "14 – 4:e örtbladsparet" },
  { value: "16", label: "16 – 6 örtbladspar" },
  { value: "18", label: "18 – 8 örtbladspar" },
  { value: "19", label: "19 – 9 eller fler örtbladspar" },
  { value: "31", label: "31 – Raden börjar slutas" },
  { value: "33", label: "33 – 30% marktäckning" },
  { value: "35", label: "35 – 50% marktäckning" },
  { value: "39", label: "39 – Full marktäckning" },
  { value: "41", label: "41 – Betan börjar förtjockas" },
  { value: "43", label: "43 – Betan > 4 cm diameter" },
  { value: "45", label: "45 – Betans överdel synlig ovan jord" },
  { value: "49", label: "49 – Betan slutstorlek" },
  { value: "89", label: "89 – Fullmognad / skördeklar" },
  { value: "97", label: "97 – Blast avdöd" },
  { value: "99", label: "99 – Skördad produkt" },
];

const LEGUMES: BbchStage[] = [
  { value: "00", label: "00 – Torrt frö" },
  { value: "01", label: "01 – Fröet börjar svälla" },
  { value: "05", label: "05 – Roten bryter fram" },
  { value: "07", label: "07 – Skottet bryter fram" },
  { value: "09", label: "09 – Uppkomst" },
  { value: "10", label: "10 – Första bladen synliga" },
  { value: "11", label: "11 – 1:a noden med blad" },
  { value: "12", label: "12 – 2:a noden med blad" },
  { value: "13", label: "13 – 3:e noden med blad" },
  { value: "15", label: "15 – 5:e noden med blad" },
  { value: "19", label: "19 – 9 eller fler noder med blad" },
  { value: "30", label: "30 – Stjälksträckning börjar" },
  { value: "31", label: "31 – 1 synlig internod" },
  { value: "33", label: "33 – 3 synliga internoder" },
  { value: "39", label: "39 – 9 eller fler internoder" },
  { value: "51", label: "51 – Första knoppar synliga" },
  { value: "55", label: "55 – Knoppar tydliga" },
  { value: "59", label: "59 – Kronblad synliga" },
  { value: "60", label: "60 – Första blommorna öppna" },
  { value: "61", label: "61 – 10% av blommorna öppna" },
  { value: "65", label: "65 – Full blomning" },
  { value: "67", label: "67 – Blomning avtar" },
  { value: "69", label: "69 – Blomning avslutad" },
  { value: "71", label: "71 – Baljor/skidor synliga" },
  { value: "75", label: "75 – 50% av baljorna slutstorlek" },
  { value: "79", label: "79 – Alla baljor slutstorlek" },
  { value: "81", label: "81 – 10% av baljorna mogna" },
  { value: "85", label: "85 – 50% av baljorna mogna" },
  { value: "89", label: "89 – Fullmognad" },
  { value: "92", label: "92 – Övermognad" },
  { value: "97", label: "97 – Skördat" },
  { value: "99", label: "99 – Skördad produkt" },
];

const DEFAULT_STAGES: BbchStage[] = [
  { value: "00", label: "00 – Groning / vilande" },
  { value: "09", label: "09 – Uppkomst" },
  { value: "10", label: "10 – Bladutveckling (1:a blad)" },
  { value: "12", label: "12 – 2 blad" },
  { value: "14", label: "14 – 4 blad" },
  { value: "19", label: "19 – 9+ blad" },
  { value: "21", label: "21 – Sidoskottbildning" },
  { value: "29", label: "29 – Sidoskott avslutat" },
  { value: "30", label: "30 – Sträckning börjar" },
  { value: "39", label: "39 – Sträckning avslutad" },
  { value: "51", label: "51 – Knoppar synliga" },
  { value: "55", label: "55 – Knoppstadium" },
  { value: "59", label: "59 – Första kronblad synliga" },
  { value: "61", label: "61 – Blomning börjar" },
  { value: "65", label: "65 – Full blomning" },
  { value: "69", label: "69 – Blomning avslutad" },
  { value: "71", label: "71 – Fruktutveckling börjar" },
  { value: "75", label: "75 – 50% av frukterna slutstorlek" },
  { value: "81", label: "81 – Mognad börjar" },
  { value: "85", label: "85 – Halvmognad" },
  { value: "89", label: "89 – Fullmognad" },
  { value: "92", label: "92 – Övermognad" },
  { value: "97", label: "97 – Avdöd / skördat" },
  { value: "99", label: "99 – Skördad produkt" },
];

/** Map crop names (lowercase) to a crop category */
const CROP_CATEGORY_MAP: Record<string, CropCategory> = {
  // Spannmål
  "vete": "cereals", "höstvete": "cereals", "vårvete": "cereals",
  "korn": "cereals", "höstkorn": "cereals", "vårkorn": "cereals",
  "havre": "cereals", "råg": "cereals", "höstråg": "cereals", "vårråg": "cereals",
  "rågvete": "cereals", "höstrågvete": "cereals", "vårrågvete": "cereals",
  "durumvete": "cereals", "majs": "cereals", "fodermajs": "cereals",
  "vete (höst)": "cereals", "vete (vår)": "cereals",
  "korn (höst)": "cereals", "korn (vår)": "cereals",
  "höstspelt": "cereals", "vårspelt": "cereals", "hirs": "cereals",
  // Oljeväxter
  "raps": "oilseeds", "höstraps": "oilseeds", "vårraps": "oilseeds",
  "rybs": "oilseeds", "höstrybs": "oilseeds", "vårrybs": "oilseeds",
  "raps (höst)": "oilseeds", "raps (vår)": "oilseeds",
  "lin": "oilseeds", "linfrö": "oilseeds", "oljerättika": "oilseeds",
  "solros": "oilseeds", "svartsenap": "oilseeds", "vitsenap": "oilseeds",
  // Potatis
  "potatis": "potato",
  // Sockerbetor
  "sockerbeta": "sugarbeet", "sockerbetor": "sugarbeet", "foderbetor": "sugarbeet",
  // Baljväxter
  "åkerböna": "legumes", "åkerbönor": "legumes", "bondböna": "legumes",
  "ärter": "legumes", "ärt": "legumes", "foderärt": "legumes",
  "bruna bönor": "legumes", "bönor": "legumes", "kikärter": "legumes",
  "lins": "legumes", "lupin": "legumes", "soja": "legumes",
  "fodervicker": "legumes", "luddvicker": "legumes",
  "ärter (ej konservärter)": "legumes",
};

/** Get the crop category from a crop name */
export function getCropCategory(cropName: string | null | undefined): CropCategory {
  if (!cropName) return "default";
  const normalized = cropName.toLowerCase().trim();

  if (CROP_CATEGORY_MAP[normalized]) return CROP_CATEGORY_MAP[normalized];

  // Fuzzy: check if any key is part of the name
  for (const [key, cat] of Object.entries(CROP_CATEGORY_MAP)) {
    if (normalized.includes(key)) return cat;
  }

  return "default";
}

const STAGES_BY_CATEGORY: Record<CropCategory, BbchStage[]> = {
  cereals: CEREALS,
  oilseeds: OILSEEDS,
  potato: POTATO,
  sugarbeet: SUGARBEET,
  legumes: LEGUMES,
  vegetables: DEFAULT_STAGES,
  fruit: DEFAULT_STAGES,
  default: DEFAULT_STAGES,
};

/** Get BBCH stages for a given crop name */
export function getBbchStages(cropName: string | null | undefined): BbchStage[] {
  return STAGES_BY_CATEGORY[getCropCategory(cropName)];
}

/** Get a human-readable label for the crop category */
export function getCropCategoryLabel(category: CropCategory): string {
  const labels: Record<CropCategory, string> = {
    cereals: "Spannmål",
    oilseeds: "Oljeväxter",
    potato: "Potatis",
    sugarbeet: "Sockerbetor",
    legumes: "Baljväxter",
    vegetables: "Grönsaker",
    fruit: "Frukt",
    default: "Allmän",
  };
  return labels[category];
}
