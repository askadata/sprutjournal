/** Mapping from Swedish crop names (lowercase, normalized) to EPPO codes.
 *  Based on Jordbruksverket's official EPPO code list. */

const EPPO_MAP: Record<string, string> = {
  // Spannmål
  "durumvete": "TRZDU",
  "fodermajs": "ZEAMX",
  "majs": "ZEAMX",
  "havre": "AVESA",
  "höstkorn": "HORVW",
  "höstråg": "SECCW",
  "höstrågvete": "TTLWI",
  "höstvete": "TRZAW",
  "korn": "HORVX",
  "råg": "SECCE",
  "sockermajs": "ZEAMS",
  "vete": "TRZAX",
  "vårkorn": "HORVS",
  "vårråg": "SECCS",
  "vårrågvete": "TTLSO",
  "vårvete": "TRZAS",
  "vete (höst)": "TRZAW",
  "vete (vår)": "TRZAS",
  "korn (höst)": "HORVW",
  "korn (vår)": "HORVS",
  "rågvete": "TTLWI",
  "rågvete (höst)": "TTLWI",
  "rågvete (vår)": "TTLSO",
  "höstspelt": "3SPWC",
  "vårspelt": "3SPSC",
  "hirs": "PANMI",

  // Oljeväxter
  "lin": "LIUUT",
  "linfrö": "LIUUT",
  "höstraps": "BRSNW",
  "höstrybs": "BRSSA",
  "vårraps": "BRSNS",
  "vårrybs": "BRSSP",
  "raps": "BRSNW",
  "raps (höst)": "BRSNW",
  "raps (vår)": "BRSNS",
  "rybs": "BRSSA",
  "oljerättika": "RAPSO",
  "solros": "HELAN",
  "svartsenap": "BRSNI",
  "vitsenap": "SINAL",

  // Vall
  "vall": "3GRLC",
  "slåttervall": "3GRLC",
  "betesvall": "3GRLC",
  "frövall": "3GRLC",
  "grönfoder": "3GRLC",

  // Baljväxter
  "åkerböna": "VICFX",
  "åkerbönor": "VICFX",
  "bondböna": "VICFX",
  "bruna bönor": "PHSVX",
  "bönor": "PHSVX",
  "fodervicker": "VICSA",
  "foderärt": "PIBSA",
  "kikärter": "CIEAR",
  "lins": "LENCU",
  "luddvicker": "VICVI",
  "lupin": "LUPAN",
  "soja": "GLXMA",
  "ärt": "PIBSX",
  "ärter": "PIBSX",
  "ärter (ej konservärter)": "PIBSX",

  // Andra lantbruksgrödor
  "morot": "DAUCS",
  "potatis": "SOLTU",
  "sockerbeta": "BEAVA",
  "sockerbetor": "BEAVA",

  // Fodergrödor
  "foderbetor": "BEAVC",
  "foderlosta": "BROIN",
  "fodermärgkål": "BRSOM",

  // Övrigt
  "hampa": "CNISA",
  "honungsört": "PHCTA",
  "bovete": "FAGES",
  "quinoa": "CHEQU",
  "vallmo": "PAPRH",
  "sötväppling": "MEUOF",
  "cikoria": "CICIN",
  "tobak": "NIOTA",

  // Frukt
  "äppel": "MABSD",
  "äpple": "MABSD",
  "päron": "PYUCO",
  "plommon": "PRNDO",
  "körsbär": "PRNAV",
  "kvitten": "CYDOB",

  // Bär
  "jordgubbar": "FRAAN",
  "hallon": "RUBID",
  "björnbär": "RUBFR",
  "blåbär": "VACMY",
  "svarta vinbär": "RIBNI",
  "röda vinbär": "RIBRU",
  "krusbär": "RIBUC",
  "havtorn": "HIORH",
  "nypon": "ROSCN",
  "vinranka": "VITVI",
  "humle": "HUMLU",
  "hasselnötter": "CYLAV",
  "valnötter": "IUGRE",

  // Grönsaker
  "tomat": "LYPES",
  "gurka": "CUMSA",
  "paprika": "CPSAN",
  "chili": "CPSAN",
  "lök": "ALLCE",
  "vitlök": "ALLSA",
  "purjolök": "ALLPO",
  "sallat": "LACSA",
  "spenat": "SPQOL",
  "blomkål": "BRSOB",
  "broccoli": "BRSOK",
  "vitkål": "BRSOL",
  "rödkål": "BRSOR",
  "grönkål": "BRSOC",
  "kålrot": "BRSNA",
  "kålrabbi": "BRSOG",
  "palsternacka": "PAVSA",
  "selleri": "APUGR",
  "rödbeta": "BEAVD",
  "sparris": "ASPOF",
  "zucchini": "CUUPG",
  "squash": "CUUPG",
  "pumpa": "CUUPE",
  "melon": "CUMME",
  "vattenmelon": "CITLA",
  "rabarber": "RHERH",
  "aubergin": "SOLME",
  "fänkål": "FOEVS",
  "kummin": "CRYCA",
  "pepparrot": "ARWLA",
  "rädisa": "RAPSR",

  // Örter
  "basilika": "OCIBA",
  "dill": "AFEGR",
  "persilja": "PARCR",
  "gräslök": "ALLSC",
  "koriander": "CORSA",
  "oregano": "ORIVU",
  "timjan": "THYVU",
  "rosmarin": "RMSOF",
  "mynta": "1MENG",
  "dragon": "ARTDR",
  "kryddsalvia": "SALOF",

  // Ytor & situationer
  "träda": "YBRAC",
  "grönträda": "YBRAC",
  "stubbträda": "YBRAC",
  "gräsmatta": "3AMGC",
  "skog": "3FOCC",
  "prydnadsväxter": "3ORTC",

  // Skyddszoner etc
  "skyddszon": "3GRLC",
  "skyddszon mot vattenområde": "3GRLC",
  "blommande åker och fältkant": "3GRLC",
};

/**
 * Look up EPPO code from a crop name string.
 * Tries exact match first, then partial/fuzzy matching.
 */
export function getEppoCode(cropName: string | null | undefined): string {
  if (!cropName) return "";
  
  const normalized = cropName.toLowerCase().trim();
  
  // Exact match
  if (EPPO_MAP[normalized]) return EPPO_MAP[normalized];
  
  // Try matching without parentheses content: "Ärter (ej konservärter)" -> "ärter"
  const withoutParens = normalized.replace(/\s*\(.*?\)\s*/g, "").trim();
  if (EPPO_MAP[withoutParens]) return EPPO_MAP[withoutParens];
  
  // Partial match: check if any key is contained in the crop name
  for (const [key, code] of Object.entries(EPPO_MAP)) {
    if (normalized.includes(key) || key.includes(normalized)) {
      return code;
    }
  }
  
  return "3UNCLK"; // Unknown crop/situation
}
