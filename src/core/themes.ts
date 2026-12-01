/**
 * Les palettes.
 *
 * Le noyau vient du plugin PyCharm ; s'y ajoutent depuis des palettes conçues
 * pour la lisibilité des catégories, et un tirage au sort.
 *
 * Une palette ne fixe pas ses couleurs une à une. Elle fixe une liste de teintes
 * et un style qui en dérive les intensités, pour le thème clair comme pour le
 * sombre. Deux leviers indépendants, d'où trois familles : le fond porte la
 * couleur, le texte la porte sur fond uni, ou les deux la portent ensemble.
 */

export interface Style {
  cellSaturation: number;
  cellBrightness: number;
  cellSaturationDark: number;
  cellBrightnessDark: number;
  accentSaturation: number;
  accentBrightness: number;
  accentBrightnessDark: number;
}

const PASTEL: Style = { cellSaturation: 0.13, cellBrightness: 0.99, cellSaturationDark: 0.4, cellBrightnessDark: 0.22, accentSaturation: 0.68, accentBrightness: 0.62, accentBrightnessDark: 0.78 };
const VIVID: Style = { cellSaturation: 0.24, cellBrightness: 1.0, cellSaturationDark: 0.55, cellBrightnessDark: 0.26, accentSaturation: 0.85, accentBrightness: 0.66, accentBrightnessDark: 0.84 };
const MUTED: Style = { cellSaturation: 0.1, cellBrightness: 0.97, cellSaturationDark: 0.28, cellBrightnessDark: 0.24, accentSaturation: 0.45, accentBrightness: 0.54, accentBrightnessDark: 0.7 };


export interface CsvTheme {
  id: string;
  label: string;
  hues: number[];
  style: Style;
  /** Fond uni des palettes à texte coloré ; absent quand le fond porte la couleur. */
  neutral?: { light: string; dark: string };
  /** Couleur de texte unique ; absente quand le texte est coloré par colonne. */
  uniformInk?: { light: string; dark: string };
  /**
   * Encres données une à une plutôt que dérivées d'une teinte.
   *
   * Nécessaire pour les palettes écrites couleur par couleur, dont les teintes
   * ne se déduisent pas d'une règle.
   */
  inks?: { light: string[]; dark: string[] };
  /** Les encres forment un dégradé : au-delà de la dernière, on revient en arrière (voir pingPong). */
  gradient?: boolean;
  /**
   * Le nom de chaque colonne, dans l'en-tête, prend la couleur de sa colonne au lieu du
   * blanc du thème de VS Code — éclaircie ou assombrie juste ce qu'il faut pour se lire
   * sur le fond de l'en-tête (voir `readableOn`).
   */
  headInk?: boolean;
  /** Sans traits de séparation entre les cellules et les colonnes : seules les couleurs les distinguent. */
  seamless?: boolean;
  /** Amplitude de la rampe de luminosité sur l'ensemble des teintes. */
  spread: number;
  /**
   * Palette tirée au sort : ses couleurs exactes, pour les deux thèmes.
   * Elles sont copiées dans la palette plutôt que désignées par un nom, pour
   * qu'une palette gardée ne dépende d'aucune table susceptible de changer.
   * Réservé aux tirages ; les palettes livrées ne le portent pas.
   */
  sample?: Sample;
  /**
   * Palette tirée qui emprunte son style à une palette de la liste — son
   * nom ici — en ne remplaçant que ses teintes par un dégradé tiré au sort.
   */
  blend?: string;
  /** Mélange dont les teintes font le tour du cercle, comme Prism : pas d'aller-retour. */
  spectrum?: boolean;
  /**
   * Couleurs d'une palette mélangée, colonne par colonne, déjà calculées et
   * réparées — un cycle complet, aller-retour compris.
   */
  frozen?: { light: Palette[]; dark: Palette[] };
}

/** Ce qu'un tirage affiche dans un thème, clair ou sombre. */
export interface SampleMode {
  /** Fond du tableau, quand c'est le texte qui porte la couleur. */
  ground: string;
  /**
   * Les couleurs du dégradé, dans l'ordre du chemin. Le tableau les parcourt
   * en aller-retour : il ne saute jamais de la dernière à la première.
   */
  colours: string[];
}

export interface Sample {
  /** La forme du chemin tiré : du sombre au clair, promenade pastel… */
  source: string;
  /** Couleur au fond des cellules (vrai) ou au texte (faux). */
  tint: boolean;
  /**
   * Les couleurs se suivent en boucle plutôt qu'en aller-retour : un
   * arc-en-ciel fait le tour du cercle, sa dernière couleur rejoint la
   * première d'un pas ordinaire.
   */
  loop?: boolean;
  /**
   * Fond voilé : chaque cellule garde le fond du tableau, teinté de la couleur de
   * sa colonne à cette force (0,05 à 0,16) ; le texte reste de cette couleur. Un
   * fond coloré qui n'écrase pas le tableau — à la différence d'un aplat pastel.
   */
  veil?: number;
  light: SampleMode;
  dark: SampleMode;
}

export interface Palette {
  cell: string;
  band: string;
  accent: string;
  text: string;
}

function tinted(id: string, label: string, hues: number[], style: Style, inkLight: string, inkDark: string, spread = 0.24): CsvTheme {
  return { id, label, hues, style, uniformInk: { light: inkLight, dark: inkDark }, spread };
}

function inked(id: string, label: string, hues: number[], backLight: string, backDark: string): CsvTheme {
  return { id, label, hues, style: VIVID, neutral: { light: backLight, dark: backDark }, spread: 0 };
}

/**
 * Palette dont les encres sont données, non dérivées. Les teintes restent
 * fournies pour que le reste du modèle (pastille d'aperçu, dégradé) continue
 * de fonctionner sans savoir d'où viennent les couleurs.
 */
function explicit(
  id: string,
  label: string,
  light: string[],
  dark: string[],
  backLight: string,
  backDark: string,
): CsvTheme {
  return {
    id,
    label,
    hues: light.map(hueOf),
    style: VIVID,
    neutral: { light: backLight, dark: backDark },
    inks: { light, dark },
    spread: 0,
  };
}

/**
 * Les encres d'une palette pensée pour un fond sombre, refaites pour un fond clair.
 *
 * Assombrir un or ou un orange donne un brun, un vert-jaune un olive — ce que le
 * plugin ne montre jamais. Un dégradé (ton sur ton) est donc déplacé en bloc dans la
 * zone lisible, comme les tirages (voir lightHues) ; une palette de couleurs franches
 * replie ses seules teintes orange, jaune et vert-jaune vers le corail et le vert.
 */
function onLight(dark: string[], gradient: boolean): string[] {
  const points = dark.map((hex) => {
    const [l, a, b] = toOklab(hex);
    return { l, c: Math.hypot(a, b), h: ((Math.atan2(b, a) * 180) / Math.PI + 360) % 360 };
  });
  const hues = gradient ? lightHues(points) : points.map((point) => (point.h >= 30 && point.h < 110 ? 22 : point.h >= 110 && point.h < 145 ? 150 : point.h));
  return points.map((point, i) =>
    clean({ l: gradient ? 0.56 - (0.12 * i) / Math.max(1, points.length - 1) : 0.5, c: Math.max(point.c * 1.15, 0.1), h: hues[i] }, false),
  );
}

/** Palette pensée pour un fond sombre ; ses encres claires s'en déduisent. */
function ink(id: string, label: string, dark: string[], gradient = false, headInk = false): CsvTheme {
  return { ...explicit(id, label, onLight(dark, gradient), dark, '#FBFBFC', '#1E1F22'), gradient, seamless: gradient, ...(headInk ? { headInk } : {}) };
}

/** Teinte d'un « #rrggbb », en degrés — l'inverse partiel de hsb(). */
export function hueOf(hex: string): number {
  const value = hex.replace('#', '');
  const red = parseInt(value.slice(0, 2), 16) / 255;
  const green = parseInt(value.slice(2, 4), 16) / 255;
  const blue = parseInt(value.slice(4, 6), 16) / 255;
  const max = Math.max(red, green, blue);
  const min = Math.min(red, green, blue);
  if (max === min) return 0;
  const span = max - min;
  const hue =
    max === red
      ? ((green - blue) / span) % 6
      : max === green
        ? (blue - red) / span + 2
        : (red - green) / span + 4;
  return Math.round(((hue * 60) % 360 + 360) % 360);
}

function duo(id: string, label: string, hues: number[], style: Style, spread = 0.24): CsvTheme {
  return { id, label, hues, style, spread };
}

/** Fond coloré, texte d'une seule couleur. */
const TINTED: CsvTheme[] = [
  tinted('ocean', 'Ocean', [200, 186, 212, 174, 222, 164], PASTEL, '#0E2A3A', '#CFE8F5'),
  // Forest se montre en duo (fond et texte teintés) : sa version à fond seul a été retirée.
  duo('forest-duo', 'Forest duo', [140, 95, 160, 110, 80, 175], MUTED),
  tinted('lavender', 'Lavender', [270, 285, 255, 300, 240, 315], PASTEL, '#241A38', '#E4D9F5'),
  tinted('soft', 'Soft pastel', [340, 200, 150, 50, 270, 20], MUTED, '#2B2B2B', '#E6E6E6'),
  tinted('nordic', 'Nordic', [205, 220, 195, 230, 185, 240], MUTED, '#16222E', '#DCE6F0'),
  tinted('mint', 'Mint', [160, 150, 170, 140, 180, 130], PASTEL, '#0F2B24', '#D6F0E6'),
];

/**
 * Catppuccin : ses quatre variantes, aux couleurs officielles. Latte est la seule
 * claire ; Frappé, Macchiato et Mocha, de plus en plus sombres, partagent les mêmes
 * accents, de plus en plus vifs. Les accents sont rangés par teinte, en boucle :
 * une suite de voisins y forme un dégradé (voir catppuccinTheme).
 */
const CATPPUCCIN_ORDER = [
  'red', 'maroon', 'peach', 'yellow', 'green', 'teal', 'sky', 'sapphire', 'blue', 'lavender', 'mauve', 'pink', 'flamingo', 'rosewater',
] as const;
type CatppuccinAccent = (typeof CATPPUCCIN_ORDER)[number];
interface CatppuccinFlavour {
  name: string;
  base: string;
  mantle: string;
  accents: Record<CatppuccinAccent, string>;
}
const LATTE: CatppuccinFlavour = {
  name: 'Latte', base: '#EFF1F5', mantle: '#E6E9EF',
  accents: { rosewater: '#DC8A78', flamingo: '#DD7878', pink: '#EA76CB', mauve: '#8839EF', red: '#D20F39', maroon: '#E64553', peach: '#FE640B', yellow: '#DF8E1D', green: '#40A02B', teal: '#179299', sky: '#04A5E5', sapphire: '#209FB5', blue: '#1E66F5', lavender: '#7287FD' },
};
const CATPPUCCIN_DARK: CatppuccinFlavour[] = [
  {
    name: 'Frappé', base: '#303446', mantle: '#292C3C',
    accents: { rosewater: '#F2D5CF', flamingo: '#EEBEBE', pink: '#F4B8E4', mauve: '#CA9EE6', red: '#E78284', maroon: '#EA999C', peach: '#EF9F76', yellow: '#E5C890', green: '#A6D189', teal: '#81C8BE', sky: '#99D1DB', sapphire: '#85C1DC', blue: '#8CAAEE', lavender: '#BABBF1' },
  },
  {
    name: 'Macchiato', base: '#24273A', mantle: '#1E2030',
    accents: { rosewater: '#F4DBD6', flamingo: '#F0C6C6', pink: '#F5BDE6', mauve: '#C6A0F6', red: '#ED8796', maroon: '#EE99A0', peach: '#F5A97F', yellow: '#EED49F', green: '#A6DA95', teal: '#8BD5CA', sky: '#91D7E3', sapphire: '#7DC4E4', blue: '#8AADF4', lavender: '#B7BDF8' },
  },
  {
    name: 'Mocha', base: '#1E1E2E', mantle: '#181825',
    accents: { rosewater: '#F5E0DC', flamingo: '#F2CDCD', pink: '#F5C2E7', mauve: '#CBA6F7', red: '#F38BA8', maroon: '#EBA0AC', peach: '#FAB387', yellow: '#F9E2AF', green: '#A6E3A1', teal: '#94E2D5', sky: '#89DCEB', sapphire: '#74C7EC', blue: '#89B4FA', lavender: '#B4BEFE' },
  },
];
/** La palette livrée : huit accents francs, deux voisins toujours éloignés. */
const CATPPUCCIN_PICK: CatppuccinAccent[] = ['mauve', 'peach', 'teal', 'red', 'yellow', 'blue', 'pink', 'green'];
const MOCHA = CATPPUCCIN_DARK[2];

/**
 * Un accent de Latte tel qu'il s'écrit sur fond clair. Son vert (#40A02B) se lit
 * olive : il glisse vers le vert franc, comme les encres des tirages. Les autres
 * restent tels quels.
 */
function latteInk(name: CatppuccinAccent): string {
  return lightGroundInk(LATTE.accents[name]);
}

/** Fond uni, texte coloré par colonne. */
const INKED: CsvTheme[] = [
  inked('syntax', 'Syntax', [210, 28, 140, 285, 48, 175, 330, 95], '#FCFCFD', '#1E1F22'),
  inked('jungle', 'Jungle', [135, 95, 165, 75, 150, 110], '#F5FBF5', '#0F2015'),
  inked('steel', 'Steel', [210, 198, 226, 188, 240, 178], '#F6F8FA', '#1A1F26'),
  inked('prism', 'Prism', [0, 45, 90, 135, 180, 225, 270, 315], '#FFFFFF', '#121316'),
  // Cinq palettes qui reprennent l'esprit des thèmes d'éditeur les plus répandus
  // — fond sombre presque neutre, encre franche mais jamais criarde. Les teintes
  // sont rangées pour que deux colonnes voisines s'écartent le plus possible :
  // l'ordre du nuancier d'origine mettait parfois deux oranges côte à côte.
  inked('mocha', 'Mocha', [343, 41, 189, 23, 267, 115, 316, 217], '#EFF1F5', '#1E1E2E'),
  inked('frost', 'Frost', [193, 354, 92, 213, 40, 311, 14], '#ECEFF4', '#2E3440'),
  // Les couleurs exactes de Catppuccin : Latte en thème clair, Mocha en sombre.
  explicit('catppuccin', 'Catppuccin', CATPPUCCIN_PICK.map(latteInk), CATPPUCCIN_PICK.map((name) => MOCHA.accents[name]), LATTE.base, MOCHA.base),
  // Du ton sur ton : une famille de couleurs qui glisse d'une colonne à l'autre.
  ink('blue-violet', 'Blue to violet', ['#7FB5E6', '#8EA6EC', '#9D98EE', '#AE8BE8', '#BE80DE'], true),
  ink('dusk', 'Dusk', ['#E8C168', '#EDA46B', '#EA8A83', '#D77FA6', '#B282C8'], true, true),
  ink('woodland', 'Woodland', ['#B5D580', '#8CCB8A', '#6BC4A0', '#5BBBB4', '#5BAFC8'], true, true),
  ink('deep-sea', 'Deep sea', ['#7FD3D0', '#74C2D6', '#6BAEDC', '#6C98E0', '#7A84DE'], true),
  // Deux palettes à couleurs franches, une par colonne.
  ink('fjord', 'Fjord', ['#8FB8DE', '#9CC9B4', '#D9C08C', '#C5A3D4', '#E0A39A']),
  ink('bordeaux-gold', 'Bordeaux & gold', ['#E0607E', '#E9B949', '#6FB7E8', '#A98CE6', '#67C59B']),
];

/** Fond teinté et texte coloré, tous deux par colonne. */
const DUO: CsvTheme[] = [
  duo('rainbow-duo', 'Rainbow duo', [210, 28, 145, 285, 48, 175, 330, 95, 258, 8], PASTEL, 0),
  duo('prism-duo', 'Prism duo', [0, 45, 90, 135, 180, 225, 270, 315], PASTEL, 0),
];

export const THEMES: CsvTheme[] = [...TINTED, ...INKED, ...DUO];

export const DEFAULT_THEME = THEMES[0];

/**
 * Les palettes tirées au sort puis gardées, ajoutées à celles d'origine.
 *
 * Elles vivent à part : les palettes livrées avec l'extension ne peuvent pas
 * être supprimées, celles-ci si. Un seul point de résolution (`themeById`)
 * pour que tout le reste — le bandeau, les cellules, le dégradé — n'ait pas à
 * savoir d'où vient la palette qu'il applique.
 */
let custom: CsvTheme[] = [];

/**
 * La palette tirée au sort mais pas encore gardée.
 *
 * Elle doit être résoluble comme les autres — sans quoi tout ce qui peint
 * (bandeau, cellules, dégradé) retomberait sur la palette par défaut et le
 * tirage n'aurait aucun effet visible. D'où son passage par ce même point de
 * résolution, plutôt qu'une variable gardée dans la vue.
 */
let draft: CsvTheme | null = null;

export function setCustomThemes(themes: CsvTheme[]): void {
  custom = themes;
}

export function customThemes(): CsvTheme[] {
  return custom;
}

export function setDraftTheme(theme: CsvTheme | null): void {
  draft = theme;
}

export function draftTheme(): CsvTheme | null {
  return draft;
}

export function allThemes(): CsvTheme[] {
  return draft === null ? [...THEMES, ...custom] : [...THEMES, ...custom, draft];
}

export function themeById(id: string | undefined): CsvTheme {
  const wanted = id === 'forest' ? 'forest-duo' : id;
  return allThemes().find((theme) => theme.id === wanted) ?? DEFAULT_THEME;
}

/**
 * Les tirages au sort tracent un dégradé : un chemin dans l'espace des
 * couleurs, où la clarté et la teinte changent ensemble, pas à pas.
 *
 * C'est le principe commun aux palettes jugées harmonieuses à l'essai — crème,
 * menthe, vert d'eau ; indigo, lavande, rose ; marine, rouge, ambre, beige.
 * Les cinq versions précédentes faisaient l'inverse : même clarté pour toutes
 * les colonnes, seule la teinte sautait de l'une à l'autre — des couleurs
 * juxtaposées, jamais un dégradé. Les illustrateurs appellent la règle sous-
 * jacente « hue shifting » : en s'éclaircissant, une couleur glisse vers le
 * chaud ; en s'assombrissant, vers le froid.
 *
 * Six formes de chemin, relevées sur treize palettes de référence ; le hasard
 * choisit la forme, le départ, le sens et l'amplitude. Tout se calcule en
 * OKLCH, où une même clarté se perçoit comme telle quelle que soit la teinte.
 */
type PathKind = 'rise' | 'fade' | 'pastel' | 'diverging' | 'vivid' | 'saturate' | 'tone';
const PATH_KINDS: PathKind[] = [
  'rise', 'rise', 'fade', 'pastel', 'pastel', 'diverging', 'vivid', 'vivid', 'saturate',
  'tone', 'tone', 'tone', 'tone',
];

interface Point {
  l: number;
  c: number;
  h: number;
}

/** Écart minimal entre deux colonnes voisines : le seuil que tiennent les palettes livrées. */
const MIN_APART = 12;

const NEUTRAL_GROUNDS = { light: '#FBFBFC', dark: '#1E1F22' };

function between(low: number, high: number, random: () => number): number {
  return low + (high - low) * random();
}

/** Une teinte qui va de `from` à `from + span`, dans un sens ou dans l'autre. */
function sweep(from: number, span: number, t: number): number {
  return (((from + span * t) % 360) + 360) % 360;
}

/** Les points d'un chemin, de cinq à sept. */
function tracePath(kind: PathKind, random: () => number, from?: number): Point[] {
  const count = 5 + Math.floor(random() * 3);
  // La teinte de départ est imposée quand l'appelant la fixe : voir randomTheme.
  const start = from ?? random() * 360;
  const direction = random() < 0.5 ? -1 : 1;
  const at = (build: (t: number) => Point) => Array.from({ length: count }, (_, i) => build(i / (count - 1)));
  switch (kind) {
    case 'rise': {
      // Du sombre au clair, la teinte glissant de 60 à 200° en chemin.
      const span = direction * between(60, 200, random);
      const [dark, light, peak] = [between(0.3, 0.45, random), between(0.88, 0.95, random), between(0.1, 0.17, random)];
      const points = at((t) => ({ l: dark + (light - dark) * t, c: 0.04 + (peak - 0.04) * Math.sin(Math.PI * Math.min(1, t * 1.15)), h: sweep(start, span, t) }));
      return random() < 0.5 ? points : points.reverse();
    }
    case 'fade': {
      // Du clair au moyen : crème, menthe, vert d'eau.
      const span = direction * between(60, 170, random);
      const [top, bottom, peak] = [between(0.93, 0.97, random), between(0.62, 0.74, random), between(0.09, 0.14, random)];
      return at((t) => ({ l: top + (bottom - top) * t, c: 0.035 + (peak - 0.035) * t, h: sweep(start, span, t) }));
    }
    case 'pastel': {
      // Tout reste clair, seule la teinte se promène, parfois loin.
      const span = direction * between(80, 220, random);
      const [low, high, chroma] = [between(0.76, 0.84, random), between(0.86, 0.94, random), between(0.07, 0.12, random)];
      return at((t) => ({ l: low + (high - low) * t, c: chroma * (1 - 0.2 * t), h: sweep(start, span, t) }));
    }
    case 'diverging': {
      // Deux couleurs soutenues, qui pâlissent jusqu'à se rejoindre au centre.
      const other = start + direction * between(120, 210, random);
      const [end, chroma] = [between(0.42, 0.62, random), between(0.11, 0.17, random)];
      return at((t) => {
        const distance = Math.abs(t - 0.5) * 2;
        return { l: 0.94 + (end - 0.94) * distance, c: 0.025 + (chroma - 0.025) * distance, h: t < 0.5 ? start : ((other % 360) + 360) % 360 };
      });
    }
    case 'vivid': {
      // Des couleurs franches qui se suivent de loin : ambre, cramoisi, prune,
      // sarcelle, cyan. Sans ancre sombre au départ : essayée, elle faisait un
      // bond de clarté que le reste du chemin ne faisait jamais.
      const span = direction * between(150, 260, random);
      return at((t) => ({ l: 0.6 + 0.18 * Math.sin(Math.PI * t), c: between(0.13, 0.17, random), h: sweep(start, span, t) }));
    }
    case 'tone': {
      // Du ton sur ton : une famille qui glisse sur 100 à 170°, un peu plus
      // sombre à chaque pas. Assez de chroma pour rester vive, pas assez pour
      // qu'une colonne l'emporte sur sa voisine — bleu vers violet, or vers rose.
      const span = direction * between(100, 170, random);
      const [top, bottom, chroma] = [between(0.84, 0.88, random), between(0.68, 0.74, random), between(0.1, 0.13, random)];
      return at((t) => ({ l: top + (bottom - top) * t, c: chroma, h: sweep(start, span, t) }));
    }
    case 'saturate': {
      // Une seule famille, du gris pâle à la couleur pleine puis au sombre.
      // Jamais vers l'orange ou le jaune : du gris à eux, le chemin passe
      // forcément par le kaki.
      const family = start >= 30 && start <= 145 ? start + 150 : start;
      return at((t) => ({ l: 0.92 - 0.55 * t, c: 0.01 + 0.16 * Math.sin(Math.PI * Math.min(1, t * 0.85)), h: sweep(family, direction * 25, t) }));
    }
  }
}

/**
 * Brun, ocre, kaki ou olive — les couleurs les moins aimées (Palmer & Schloss,
 * 2010), rejetées à chaque essai.
 *
 * Le brun n'est pas qu'une affaire de clarté : un orange ou un jaune peu
 * saturé se lit tan ou ocre même assez clair, et un orange saturé ne se lit
 * orange qu'au-dessus d'une clarté d'environ 0,7. Une première définition, qui
 * ne visait que les couleurs foncées (sous 0,6), laissait passer des fonds
 * ocre et kaki, et un orange brûlé — vus sur la planche de contrôle.
 */
function muddy(hex: string, large: boolean): boolean {
  const [lightness, a, b] = toOklab(hex);
  const chroma = Math.hypot(a, b);
  if (chroma < 0.015) return false;
  const hue = (((Math.atan2(b, a) * 180) / Math.PI) % 360 + 360) % 360;
  // Vieux rose sombre et terne : taupe, apparu dès que les fonds ont été
  // adoucis (#C59CA4, clarté 0,73). Plus clair, il reste un rose poudré —
  // celui d'une palette de référence, vers 0,79.
  if (hue < 30 && lightness < 0.76 && chroma < 0.06) return true;
  // Rouge-orangé : bordeaux s'il est foncé ; en aplat, terracotta jusqu'à une
  // clarté de 0,7, au-delà de laquelle il se lit saumon.
  if (hue >= 15 && hue < 30) return lightness < (large ? 0.7 : 0.45);
  // Orange : brun s'il est sombre, tan s'il est terne.
  // Beige rosé (#D7B9AC, clarté 0,81) : un orange presque gris doit être très clair.
  if (hue >= 30 && hue < 75) {
    return lightness < (large ? 0.72 : 0.68) || (lightness < 0.8 && chroma < 0.1) || (lightness < 0.86 && chroma < 0.05);
  }
  // Jaune : il ne se lit jaune — citron, ambre — que très clair ; plus bas, il
  // vire moutarde, vu sur la planche de contrôle à une clarté de 0,72.
  if (hue >= 75 && hue < 110) return lightness < 0.84;
  // Vert-jaune : olive s'il est sombre ou soutenu sans être clair, kaki s'il est terne.
  // Un vert-jaune vif ne se lit citron vert qu'à partir d'une clarté de 0,8,
  // en fond comme en texte.
  if (hue >= 110 && hue <= 145) {
    return lightness < 0.6 || (chroma >= 0.1 && lightness < 0.8) || (lightness < 0.78 && chroma < 0.1);
  }
  return false;
}

/**
 * La couleur d'un point, éclaircie juste ce qu'il faut pour ne pas brunir :
 * plutôt que de retirer une couleur du chemin, ce qui casserait le dégradé.
 */
function clean(point: Point, large: boolean): string {
  return oklch(cleanLightness(point, large), point.c, point.h);
}

/** La clarté qu'il faut à un point pour ne pas brunir. */
function cleanLightness(point: Point, large: boolean): number {
  let lightness = point.l;
  while (muddy(oklch(lightness, point.c, point.h), large) && lightness < 0.95) lightness += 0.02;
  return lightness;
}

/** Écart le plus grand sur une composante : ce que l'œil distingue d'une colonne à l'autre. */
function apart(first: string, second: string): number {
  return Math.max(...[1, 3, 5].map((at) => Math.abs(parseInt(first.slice(at, at + 2), 16) - parseInt(second.slice(at, at + 2), 16))));
}

/**
 * Les teintes du chemin pour un fond clair : le même dégradé, déplacé en bloc dans
 * la zone où une encre se lit sans virer au brun ni à l'olive — du vert (150°) au
 * rouge (30°), en passant par le bleu et le violet. Le déplacement est le plus
 * petit possible : un chemin déjà dans la zone ne bouge pas, et les pas entre
 * teintes sont conservés, donc aucun saut. Le repli teinte par teinte qu'on
 * faisait avant en créait un.
 */
function lightHues(points: Point[]): number[] {
  const unwrapped: number[] = [];
  points.forEach((point, i) => {
    if (i === 0) return unwrapped.push(point.h);
    let value = point.h;
    const previous = unwrapped[i - 1];
    while (value - previous > 180) value -= 360;
    while (previous - value > 180) value += 360;
    unwrapped.push(value);
  });
  const low = Math.min(...unwrapped);
  const high = Math.max(...unwrapped);
  const span = high - low;
  // La zone permise : 150° à 390° (= 30°), soit 240°. Un chemin plus large est resserré.
  const scale = span > 240 ? 240 / span : 1;
  const half = (span * scale) / 2;
  // Le centre du chemin, ramené au représentant de [150, 510) le plus proche du milieu de la zone.
  let centre = (low + high) / 2;
  while (centre < 150) centre += 360;
  while (centre >= 510) centre -= 360;
  const target = Math.min(390 - half, Math.max(150 + half, centre));
  const middle = (low + high) / 2;
  return unwrapped.map((value) => (((target + (value - middle) * scale) % 360) + 360) % 360);
}

/**
 * La même suite en couleur de texte sur fond neutre : la clarté est ramenée
 * dans une plage lisible, dans le même ordre, si bien que le dégradé demeure.
 */
function asInk(points: Point[], dark: boolean, hues?: number[]): string[] {
  const lightness = points.map((point) => point.l);
  const [low, high] = [Math.min(...lightness), Math.max(...lightness)];
  return points.map((point, index) => {
    const t = high > low ? (point.l - low) / (high - low) : 0.5;
    // Une plage large, pour que le dégradé se voie d'une colonne à l'autre.
    const l = dark ? 0.62 + 0.3 * t : 0.34 + 0.28 * t;
    // Sur fond clair, un texte jaune assez clair pour ne pas virer moutarde
    // ne se lirait plus : il glisse vers l'orange ou le vert, ses voisins.
    const hue = hues ? hues[index] : !dark && point.h >= 75 && point.h < 145 ? (point.h < 110 ? 65 : 150) : point.h;
    // Une encre peu saturée se lit grise, ou kaki dans les teintes chaudes.
    return clean({ l, c: Math.max(point.c, 0.12), h: hue }, false);
  });
}

/** Part des tirages en dégradé à fond voilé (le reste : fond uni) ; les mélanges gardent leur fond uni. */
const VEIL_SHARE = 0.6;

/** Part des tirages sans traits de séparation : les autres gardent leurs lignes. */
const SEAMLESS_SHARE = 0.5;
/** La part des tirages dont les en-têtes de colonnes portent la couleur de leur colonne. */
const HEAD_INK_SHARE = 0.5;

/** Part des dégradés tirés aux couleurs de Catppuccin (Frappé, Macchiato ou Mocha). */
const CATPPUCCIN_SHARE = 0.35;

/** Part des tirages qui empruntent le style d'une palette de la liste. */
const BLEND_SHARE = 0.5;

/**
 * Part des tirages en arc-en-ciel, à la manière de Prism et Prism duo —
 * demandés à l'essai. Pris sur la part des mélanges et des dégradés.
 */
const SPECTRUM_SHARE = 0.3;

/** Les palettes de la liste dont l'arc-en-ciel en texte coloré emprunte le style. */
const SPECTRUM_BASES = ['prism', 'syntax'];

/**
 * Un arc-en-ciel : six à huit teintes à pas régulier, départ et sens au
 * hasard. Il fait le tour complet du cercle : la dernière teinte rejoint la
 * première d'un pas ordinaire, sans aller-retour.
 */
function spectrumHues(random: () => number): number[] {
  const count = 6 + Math.floor(random() * 3);
  const start = random() * 360;
  const direction = random() < 0.5 ? 1 : -1;
  return Array.from({ length: count }, (_, i) => Math.round((((start + (direction * i * 360) / count) % 360) + 360) % 360));
}

/** Les teintes d'un chemin en aller-retour : a b c d e d c b, puis on recommence. */
function pingPongHues(points: Point[]): number[] {
  const hues = points.map((point) => hueOf(oklch(point.l, point.c, point.h)));
  return [...hues, ...hues.slice(1, -1).reverse()];
}

/**
 * Écart perçu minimal entre les textes de deux colonnes voisines (distance
 * OKLab). Le critère qui compte le plus à l'usage : sur les fonds colorés, le
 * texte prenait la teinte de sa colonne en foncé, et quand le dégradé restait
 * dans une famille, tous ces foncés se ressemblaient — 49 % des paires
 * voisines avaient un texte identique (écart médian 0,006, contre 0,096 en
 * texte coloré, jugé correct).
 */
const MIN_TEXT_APART = 0.05;

/** Distance perçue entre deux couleurs, en OKLab. */
function perceived(first: string, second: string): number {
  const [l1, a1, b1] = toOklab(first);
  const [l2, a2, b2] = toOklab(second);
  return Math.hypot(l1 - l2, a1 - a2, b1 - b2);
}

/**
 * Le texte d'une cellule colorée : la teinte de la colonne, une colonne sur
 * deux plus marquée que sa voisine. Même quand deux teintes voisines se
 * ressemblent, leurs textes se distinguent par la clarté. Foncé sur un fond
 * clair, clair sur un fond sombre ; presque neutre de l'orangé au vert-jaune,
 * où la même teinte foncée serait un brun.
 */
function textOn(cell: string, column: number): string {
  const [l, a, b] = toOklab(cell);
  const hue = (Math.atan2(b, a) * 180) / Math.PI;
  const turn = ((hue % 360) + 360) % 360;
  const warm = turn >= 15 && turn <= 150;
  const strong = column % 2 === 0;
  if (l > 0.55) return oklch(strong ? 0.22 : 0.36, warm ? 0.01 : 0.12, hue);
  return oklch(strong ? 0.95 : 0.8, warm ? 0.01 : 0.07, hue);
}

/**
 * L'accent — barres de l'histogramme, pourcentages du classement — se lit sur
 * le bandeau. Dans un mélange, il venait du style de la liste, pensé pour son
 * fond d'origine : un fond éclairci contre le brun le noyait (contraste 0,
 * jaune pâle sur jaune pâle ; 74 % des mélanges à fond coloré sous le seuil).
 * Trop proche du bandeau, il est refait dans la même teinte, assez foncé ou
 * assez clair pour se lire — gris s'il risquait de brunir.
 */
function legibleAccent(colours: Palette): Palette {
  if (Math.abs(luma(colours.accent) - luma(colours.band)) >= 60) return colours;
  const [band] = toOklab(colours.band);
  const [, a, b] = toOklab(colours.accent);
  const hue = (Math.atan2(b, a) * 180) / Math.PI;
  const lightness = band > 0.6 ? band - 0.42 : band + 0.4;
  let accent = oklch(lightness, Math.max(Math.hypot(a, b), 0.08), hue);
  if (muddy(accent, false)) accent = oklch(lightness, 0, hue);
  return { ...colours, accent };
}

/** Luminance perçue, de 0 à 255 : l'instrument du seuil de contraste texte/fond. */
function luma(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16));
  return (299 * r + 587 * g + 114 * b) / 1000;
}

/**
 * Une couleur donnée, désaturée juste ce qu'il faut pour ne pas brunir — sans
 * changer sa clarté. Pour les fonds sombres de Prism duo : un jaune ou un
 * orange sombre y est brun ; l'éclaircir ferait une colonne claire parmi des
 * sombres. Ramené vers un gris sombre, il laisse le texte, vivement coloré,
 * porter la couleur de la colonne.
 */
function quiet(hex: string, large: boolean): string {
  const [l, a, b] = toOklab(hex);
  const hue = (Math.atan2(b, a) * 180) / Math.PI;
  let chroma = Math.hypot(a, b);
  let colour = hex;
  while (muddy(colour, large) && chroma > 0) {
    chroma = Math.max(0, chroma - 0.005);
    colour = oklch(l, chroma, hue);
  }
  return colour;
}

/** Une couleur donnée, éclaircie juste ce qu'il faut pour ne pas brunir. */
function cleanHex(hex: string, large: boolean): string {
  const [l, a, b] = toOklab(hex);
  return clean({ l, c: Math.hypot(a, b), h: (Math.atan2(b, a) * 180) / Math.PI }, large);
}

/** La même couleur, plus claire ou plus foncée d'un écart de clarté perçue. */
function shiftLightness(hex: string, delta: number): string {
  const [l, a, b] = toOklab(hex);
  return oklch(Math.min(0.97, Math.max(0.2, l + delta)), Math.hypot(a, b), (Math.atan2(b, a) * 180) / Math.PI);
}

/**
 * Sur fond clair, un texte jaune assez clair pour ne pas virer moutarde ne se
 * lirait plus : il glisse vers l'orange ou le vert, comme dans les dégradés.
 */
function lightGroundInk(hex: string): string {
  const [l, a, b] = toOklab(hex);
  const hue = (((Math.atan2(b, a) * 180) / Math.PI) % 360 + 360) % 360;
  if (hue < 75 || hue >= 145 || Math.hypot(a, b) < 0.015) return hex;
  return oklch(l, Math.hypot(a, b), hue < 110 ? 65 : 150);
}

/**
 * Amplitude de la rampe de clarté posée sur les fonds d'un mélange, à sens
 * unique : vers le foncé en thème clair, vers le clair en thème sombre. Les
 * fonds pastel de la liste sont presque blancs en thème clair (clarté 0,97) :
 * une rampe centrée butait contre ce plafond sur sa moitié montante, et
 * plusieurs colonnes devenaient identiques. Mesuré : à 0,12 centrée, aucun
 * mélange avec Ocean, Lavender ou Nordic ne passait ; à 0,24 à sens unique,
 * un sur six, assez pour que les trente essais aboutissent.
 */
const BLEND_RAMP = 0.24;

/**
 * Le style d'une palette de la liste, avec les teintes d'un dégradé.
 *
 * La palette garde ce qui fait son allure — son style, son fond, son encre —
 * et ne reçoit du tirage que ses teintes. Ses couleurs sont calculées une
 * fois, puis réparées plutôt que rejetées :
 * - les styles de la liste brunissent les jaunes et les oranges en thème
 *   sombre ; rejetés, ils ne laissaient passer que des bleus et des violets.
 *   Ils sont éclaircis, comme dans les dégradés ;
 * - les palettes à fond coloré distinguaient leurs colonnes par une rampe de
 *   clarté qui, en dents de scie, sautait au recommencement ; coupée, leurs
 *   fonds pastel se confondaient et aucune ne passait. La rampe suit ici le
 *   dégradé, parcouru en aller-retour : aucun saut.
 * Okabe-Ito et Tol Bright, dont les encres sont données une à une, ne s'y
 * prêtent pas.
 */
function blendTheme(id: string, label: string, random: () => number, spectrum = false): CsvTheme | null {
  const bases = spectrum
    ? THEMES.filter((theme) => SPECTRUM_BASES.includes(theme.id))
    : THEMES.filter((theme) => !theme.inks && theme.neutral);
  for (let attempt = 0; attempt < 30; attempt++) {
    const base = bases[Math.floor(random() * bases.length)];
    const points = spectrum ? [] : tracePath(PATH_KINDS[Math.floor(random() * PATH_KINDS.length)], random);
    const hues = spectrum ? spectrumHues(random) : points.map((point) => hueOf(oklch(point.l, point.c, point.h)));
    const raw: CsvTheme = { ...base, hues, spread: 0 };
    const cycle = (dark: boolean): Palette[] => {
      const along = hues.map((_, i) => {
        const colours = paletteFor(raw, i, dark);
        // La rampe ne porte que sur les fonds colorés : un fond uni reste uni.
        // Pas de rampe dans un arc-en-ciel : sans aller-retour, elle sauterait
        // au recommencement — et ses teintes, à 45° l'une de l'autre, se
        // distinguent sans elle.
        const ramp = base.neutral || spectrum ? 0 : (i / Math.max(1, hues.length - 1)) * BLEND_RAMP * (dark ? 1 : -1);
        // Un arc-en-ciel à fonds colorés garde les fonds sombres de Prism duo
        // et son texte vif : un fond qui brunirait est désaturé, pas éclairci.
        const duoRainbow = spectrum && !base.neutral;
        const settle = (hex: string) => (duoRainbow ? quiet(hex, true) : cleanHex(hex, true));
        const cell = settle(shiftLightness(colours.cell, ramp));
        // Sur fond clair, une encre jaune assez claire pour ne pas virer
        // moutarde ne se lirait plus : elle glisse vers l'orange ou le vert.
        const foldInk = !dark && (base.neutral || duoRainbow);
        return {
          cell,
          band: settle(shiftLightness(colours.band, ramp)),
          accent: cleanHex(dark ? colours.accent : lightGroundInk(colours.accent), false),
          text: cleanHex(foldInk ? lightGroundInk(colours.text) : colours.text, false),
        };
      });
      const looped = spectrum ? along : [...along, ...along.slice(1, -1).reverse()];
      // Sur un fond coloré, le texte suit la règle commune : une colonne sur
      // deux plus marquée, pour que deux voisines ne se confondent jamais.
      // Prism duo, lui, garde en thème sombre son texte vif de la couleur de
      // la colonne : c'est ce qui le rend reconnaissable. En thème clair, ses
      // encres foncées orange et jaune, éclaircies contre le brun, finissaient
      // du même orange que leur voisine : il y suit la règle commune.
      const keepInk = base.neutral || (spectrum && dark);
      return keepInk ? looped : looped.map((colours, i) => ({ ...colours, text: textOn(colours.cell, i) }));
    };
    const frozen = { light: cycle(false), dark: cycle(true) };
    // Une colonne éclaircie pour ne pas brunir peut ressortir, très claire,
    // parmi des fonds sombres : le saut rejeté au tout début. L'écart de
    // clarté entre fonds reste donc borné à la rampe, plus une marge.
    const even = (list: Palette[]) => {
      const lightness = list.map((colours) => toOklab(colours.cell)[0]);
      return Math.max(...lightness) - Math.min(...lightness) <= BLEND_RAMP + 0.08;
    };
    const readable = [frozen.light, frozen.dark].every(
      (list) =>
        even(list) &&
        list.every((here, i) => {
          const next = list[(i + 1) % list.length];
          return (
            Math.abs(luma(here.text) - luma(here.cell)) > 60 &&
            // Le texte se lit aussi sur le bandeau : Missing, Distinct, classement.
            Math.abs(luma(here.text) - luma(here.band)) >= 60 &&
            Math.max(apart(here.cell, next.cell), apart(here.text, next.text)) >= MIN_APART &&
            perceived(here.text, next.text) >= MIN_TEXT_APART
          );
        }),
    );
    if (readable) {
      const loopHues = spectrum ? hues : pingPongHues(points);
      return { ...base, id, label, hues: loopHues, spread: 0, blend: base.label, frozen, seamless: random() < SEAMLESS_SHARE, headInk: random() < HEAD_INK_SHARE, ...(spectrum ? { spectrum: true } : {}) };
    }
  }
  return null;
}

/**
 * Une variante de Catppuccin : une suite d'accents voisins sur le cercle (quatre à
 * sept), dans un sens ou dans l'autre, aux couleurs exactes d'une variante sombre
 * tirée au sort et de Latte en thème clair. Fond uni ou voilé, base ou manteau.
 * Une suite dont deux accents se confondent est retirée ; après trente échecs,
 * le tirage ordinaire prend le relais.
 */
function catppuccinTheme(id: string, label: string, random: () => number): CsvTheme | null {
  // La variante se tire une fois pour toutes : retirée à chaque essai, Frappé, aux
  // accents plus soutenus, passait quatre fois plus souvent que Mocha.
  const flavour = CATPPUCCIN_DARK[Math.floor(random() * CATPPUCCIN_DARK.length)];
  for (let attempt = 0; attempt < 30; attempt++) {
    const count = 4 + Math.floor(random() * 4);
    const start = Math.floor(random() * CATPPUCCIN_ORDER.length);
    const direction = random() < 0.5 ? 1 : -1;
    const names = Array.from({ length: count }, (_, i) => CATPPUCCIN_ORDER[(((start + direction * i) % CATPPUCCIN_ORDER.length) + CATPPUCCIN_ORDER.length) % CATPPUCCIN_ORDER.length]);
    const deep = random() < 0.4;
    const grounds = { light: deep ? LATTE.mantle : LATTE.base, dark: deep ? flavour.mantle : flavour.base };
    const veil = random() < 0.4 ? between(0.06, 0.12, random) : undefined;
    const light = names.map((name) => latteInk(name));
    const dark = names.map((name) => flavour.accents[name]);
    const readable = [false, true].every((isDark) => {
      const list = isDark ? dark : light;
      const ground = isDark ? grounds.dark : grounds.light;
      const lab = list.map(toOklab);
      const gaps = lab.slice(1).map((point, i) => Math.hypot(point[0] - lab[i][0], point[1] - lab[i][1], point[2] - lab[i][2]));
      return (
        list.every((ink) => {
          const cell = veil === undefined ? ground : mixHex(ground, ink, veil);
          const band = veil === undefined ? shiftBrightness(ground, isDark ? 0.1 : -0.05) : veilBand(ground, ink, veil);
          return Math.abs(luma(ink) - luma(band)) >= 60 && Math.abs(luma(ink) - luma(cell)) > 60;
        }) &&
        list.slice(1).every((ink, i) => apart(list[i], ink) >= MIN_APART && perceived(list[i], ink) >= MIN_TEXT_APART) &&
        // Un dégradé, pas une juxtaposition : aucun pas ne dépasse la moitié du chemin.
        Math.max(...gaps) <= gaps.reduce((sum, gap) => sum + gap, 0) / 2
      );
    });
    if (!readable) continue;
    const sample: Sample = {
      source: `catppuccin-${flavour.name.toLowerCase().replace('é', 'e')}`,
      tint: false,
      ...(veil === undefined ? {} : { veil }),
      light: { ground: grounds.light, colours: light },
      dark: { ground: grounds.dark, colours: dark },
    };
    return { id, label, hues: dark.map(hueOf), style: VIVID, spread: 0, sample, seamless: random() < SEAMLESS_SHARE, headInk: random() < HEAD_INK_SHARE };
  }
  return null;
}

/**
 * Tire une palette au sort. Un chemin dont deux couleurs successives se
 * confondent — il arrive qu'une promenade pastel soit trop courte — est
 * retracé, plutôt que livré avec deux colonnes jumelles.
 */
export function randomTheme(
  id: string,
  label: string,
  random: () => number = Math.random,
): CsvTheme {
  const roll = random();
  if (roll < SPECTRUM_SHARE) {
    const rainbow = blendTheme(id, label, random, true);
    if (rainbow) return rainbow;
  } else if (roll < SPECTRUM_SHARE + (1 - SPECTRUM_SHARE) * BLEND_SHARE) {
    const blended = blendTheme(id, label, random);
    if (blended) return blended;
  }
  if (random() < CATPPUCCIN_SHARE) {
    const catppuccin = catppuccinTheme(id, label, random);
    if (catppuccin) return catppuccin;
  }
  let kind: PathKind = 'rise';
  let light: string[] = [];
  let darkColours: string[] = [];
  // Une part des tirages colore le fond : un voile de la couleur de chaque colonne,
  // sur un fond qui prend lui-même une légère teinte au hasard. Les combinaisons :
  // la forme du chemin, la force du voile, la teinte du fond, les traits.
  const veiled = random() < VEIL_SHARE;
  const veil = veiled ? between(0.06, 0.15, random) : undefined;
  let start = random() * 360;
  const groundHue = random() * 360;
  const grounds = veiled
    ? {
        light: oklch(between(0.955, 0.985, random), between(0, 0.02, random), groundHue),
        dark: oklch(between(0.19, 0.27, random), between(0, 0.025, random), groundHue),
      }
    : NEUTRAL_GROUNDS;
  for (let attempt = 0; attempt < 40; attempt++) {
    // La teinte de départ se tire d'abord, uniformément, et ne change qu'après
    // huit échecs : sinon chaque essai en repioche une, les départs chauds — que
    // les règles contre le brun rejettent le plus — s'éliminent, et les tirages
    // finissent presque tous en bleu, cyan, rose et violet.
    if (attempt % 8 === 0) start = random() * 360;
    kind = PATH_KINDS[Math.floor(random() * PATH_KINDS.length)];
    const points = tracePath(kind, random, start);
    if (kind === 'tone') {
      // Le ton sur ton se construit tel quel : le traitement des encres écrase la
      // clarté et replie les teintes jaune-vert, ce qui casserait la continuité
      // du dégradé. Sur fond sombre, la couleur du chemin ; sur fond clair, la
      // même teinte assombrie, un peu plus à chaque pas.
      // Le filtre anti-brun reste : un jaune ou un orange sombre n'est jamais montré.
      const hues = lightHues(points);
      light = points.map((point, i) => clean({ l: 0.56 - (0.12 * i) / Math.max(1, points.length - 1), c: point.c * 1.1, h: hues[i] }, false));
      darkColours = points.map((point) => clean(point, false));
    } else {
      light = asInk(points, false, lightHues(points));
      darkColours = asInk(points, true);
    }
    const steps = [light, darkColours].flatMap((list) => list.slice(1).map((colour, i) => apart(list[i], colour)));
    // Ce sont les encres elles-mêmes qui doivent se distinguer nettement d'une
    // colonne à l'autre.
    const inks = [light, darkColours].flatMap((list) => list.slice(1).map((colour, i) => perceived(list[i], colour)));
    // Une encre doit aussi se lire sur le bandeau, un peu plus contrasté que
    // le fond : Missing, Distinct et le classement y sont écrits.
    const onBand = [false, true].every((dark) => {
      const ground = dark ? grounds.dark : grounds.light;
      return (dark ? darkColours : light).every((ink) => {
        const band = veil === undefined ? shiftBrightness(ground, dark ? 0.1 : -0.05) : veilBand(ground, ink, veil);
        return Math.abs(luma(ink) - luma(band)) >= 60;
      });
    });
    // Un dégradé, pas une juxtaposition : aucun pas ne dépasse la moitié du
    // chemin. Le repli des teintes jaune-vert sur fond clair peut en créer un.
    const smooth = [light, darkColours].every((list) => {
      const lab = list.map(toOklab);
      const gaps = lab.slice(1).map((point, i) => Math.hypot(point[0] - lab[i][0], point[1] - lab[i][1], point[2] - lab[i][2]));
      return Math.max(...gaps) <= gaps.reduce((sum, gap) => sum + gap, 0) / 2;
    });
    if (Math.min(...steps) >= MIN_APART && inks.every((gap) => gap >= MIN_TEXT_APART) && onBand && smooth) break;
  }
  const sample: Sample = {
    source: kind,
    tint: false,
    ...(veil === undefined ? {} : { veil }),
    light: { ground: grounds.light, colours: light },
    dark: { ground: grounds.dark, colours: darkColours },
  };
  return { id, label, hues: darkColours.map(hueOf), style: VIVID, spread: 0, sample, seamless: random() < SEAMLESS_SHARE, headInk: random() < HEAD_INK_SHARE };
}

/** Rang de la couleur d'une colonne : le dégradé, puis le chemin inverse. */
function pingPong(column: number, count: number): number {
  if (count < 2) return 0;
  const period = 2 * (count - 1);
  const step = column % period;
  return step < count ? step : period - step;
}


/** Un mélange de deux couleurs « #rrggbb » : `amount` de la seconde dans la première. */
function mixHex(first: string, second: string, amount: number): string {
  const channel = (at: number) => parseInt(first.slice(at, at + 2), 16) * (1 - amount) + parseInt(second.slice(at, at + 2), 16) * amount;
  return quietWarm(toHex(channel(1) / 255, channel(3) / 255, channel(5) / 255));
}

/**
 * Un fond sombre teinté de rouge, d'orange, de jaune ou de vert-jaune vire au
 * brun ou à l'olive : pour ces teintes, la teinte du voile reste à peine
 * perceptible (chroma sous 0,014) — le fond reste gris, jamais brun.
 */
function quietWarm(hex: string): string {
  const [l, a, b] = toOklab(hex);
  const chroma = Math.hypot(a, b);
  const hue = ((Math.atan2(b, a) * 180) / Math.PI + 360) % 360;
  if (l >= 0.86 || chroma <= 0.0135 || hue > 145) return hex;
  return oklch(l, 0.0135, hue);
}

/** Le bandeau d'une colonne voilée : le même voile, un peu plus marqué. */
function veilBand(ground: string, colour: string, veil: number): string {
  return mixHex(ground, colour, Math.min(0.3, veil * 1.7));
}

/** Couleurs d'une colonne pour une palette tirée. */
function samplePalette(sample: Sample, column: number, dark: boolean): Palette {
  const mode = dark ? sample.dark : sample.light;
  const colour = mode.colours[sample.loop ? column % mode.colours.length : pingPong(column, mode.colours.length)];
  if (sample.veil !== undefined) {
    return { cell: mixHex(mode.ground, colour, sample.veil), band: veilBand(mode.ground, colour, sample.veil), accent: colour, text: colour };
  }
  if (!sample.tint) {
    return { cell: mode.ground, band: shiftBrightness(mode.ground, dark ? 0.1 : -0.05), accent: colour, text: colour };
  }
  // Le fond pastel ; le texte en reprend la teinte, si bien que le dégradé
  // se lit aussi dans le texte — une colonne sur deux plus foncée.
  const [l, a, b] = toOklab(colour);
  const hue = (Math.atan2(b, a) * 180) / Math.PI;
  const text = textOn(colour, column);
  const contrasted = l > 0.66 ? l - 0.38 : l + 0.32;
  // Sur un fond jaune ou orange, la même teinte assombrie serait un brun ou
  // un olive : l'histogramme passe alors au gris foncé, à peine teinté.
  let accent = oklch(contrasted, Math.max(Math.hypot(a, b), 0.08), hue);
  if (muddy(accent, false)) accent = oklch(contrasted, 0, hue);
  return { cell: colour, band: shiftBrightness(colour, l > 0.66 ? -0.05 : 0.06), accent, text };
}

/**
 * Décalage de luminosité de la colonne, toujours dirigé **vers** le centre de
 * l'échelle : la rampe s'assombrit sur fond clair et s'éclaircit sur fond sombre.
 * Une rampe qui irait dans les deux sens viendrait buter contre le blanc ou le
 * noir, et les colonnes en bout de palette deviendraient indiscernables.
 */
function offset(theme: CsvTheme, column: number, dark: boolean): number {
  if (theme.spread === 0) return 0;
  const steps = Math.max(1, theme.hues.length - 1);
  const distance = (theme.spread * (column % theme.hues.length)) / steps;
  return dark ? distance : -distance;
}

export function paletteFor(theme: CsvTheme, column: number, dark: boolean): Palette {
  if (theme.frozen) {
    const list = dark ? theme.frozen.dark : theme.frozen.light;
    return legibleAccent(list[column % list.length]);
  }
  if (theme.sample) return legibleAccent(samplePalette(theme.sample, column, dark));
  const hue = theme.hues[column % theme.hues.length];
  const style = theme.style;
  const shift = offset(theme, column, dark);

  const accent = dark
    ? hsb(hue, style.accentSaturation * 0.8, style.accentBrightnessDark)
    : hsb(hue, style.accentSaturation, style.accentBrightness);

  if (theme.neutral) {
    const uniform = dark ? theme.neutral.dark : theme.neutral.light;
    if (theme.inks) {
      const list = dark ? theme.inks.dark : theme.inks.light;
      const ink = list[theme.gradient ? pingPong(column, list.length) : column % list.length];
      return {
        cell: uniform,
        band: shiftBrightness(uniform, dark ? 0.1 : -0.05),
        // L'histogramme reprend l'encre : deux couleurs pour une même colonne
        // demanderaient au lecteur de faire le lien lui-même.
        accent: ink,
        text: ink,
      };
    }
    return {
      cell: uniform,
      band: shiftBrightness(uniform, dark ? 0.1 : -0.05),
      accent,
      text: dark ? hsb(hue, 0.58, 0.95) : hsb(hue, 0.88, 0.5),
    };
  }

  const cell = dark
    ? hsb(hue, style.cellSaturationDark, style.cellBrightnessDark + shift)
    : hsb(hue, style.cellSaturation, style.cellBrightness + shift);
  const band = dark
    ? hsb(hue, style.cellSaturationDark * 1.1, style.cellBrightnessDark + 0.08 + shift)
    : hsb(hue, style.cellSaturation * 2, style.cellBrightness - 0.03 + shift);
  const text = theme.uniformInk
    ? dark
      ? theme.uniformInk.dark
      : theme.uniformInk.light
    : dark
      ? hsb(hue, 0.38, 0.97)
      : hsb(hue, 0.95, 0.32);

  return { cell, band, accent, text };
}

/** Convertit un « #rrggbb » en rgba, pour pouvoir l'atténuer sans y perdre le texte. */
export function withAlpha(hex: string, alpha: number): string {
  const value = hex.replace('#', '');
  const red = parseInt(value.slice(0, 2), 16);
  const green = parseInt(value.slice(2, 4), 16);
  const blue = parseInt(value.slice(4, 6), 16);
  return `rgba(${red}, ${green}, ${blue}, ${alpha})`;
}

/**
 * Dégradé horizontal tissé dans les teintes d'un thème.
 *
 * Sans lui, la barre de filtres et la barre des boutons empruntaient un gris
 * neutre sans rapport avec la palette choisie juste en dessous. L'opacité reste
 * faible : boutons, pastilles et texte doivent rester lisibles par-dessus, le
 * dégradé ne fait que teinter le fond derrière eux.
 */
export function gradientFor(theme: CsvTheme, dark: boolean, alpha = 0.3): string {
  const stops = theme.hues.map((_, index) => withAlpha(paletteFor(theme, index, dark).accent, alpha));
  if (stops.length === 0) return 'none';
  if (stops.length === 1) return `linear-gradient(90deg, ${stops[0]}, ${stops[0]})`;
  const steps = stops.map((colour, index) => `${colour} ${Math.round((index / (stops.length - 1)) * 100)}%`);
  return `linear-gradient(90deg, ${steps.join(', ')})`;
}

/**
 * La couleur la plus sobre de la palette : la teinte de son accent le moins
 * saturé, adoucie.
 * C'est celle des menus et panneaux qui parlent du fichier entier (Clean,
 * Dataset, la palette) : une couleur du thème choisi, sans tirer l'œil vers une
 * colonne plutôt qu'une autre.
 */
export function neutralAccent(theme: CsvTheme, dark: boolean): string {
  const size = theme.frozen ? (dark ? theme.frozen.dark : theme.frozen.light).length : theme.hues.length;
  let best: [number, number, number] = toOklab(paletteFor(theme, 0, dark).accent);
  for (let index = 1; index < Math.max(1, size); index++) {
    const lab = toOklab(paletteFor(theme, index, dark).accent);
    if (Math.hypot(lab[1], lab[2]) < Math.hypot(best[1], best[2])) best = lab;
  }
  // La même teinte, à la même clarté — donc aussi lisible —, mais adoucie : une
  // palette dont tous les accents sont vifs donne quand même une couleur sobre.
  const [lightness, a, b] = best;
  const hue = (Math.atan2(b, a) * 180) / Math.PI;
  return oklch(lightness, Math.hypot(a, b) * 0.4, (hue + 360) % 360);
}

// ------------------------------------------------------------------ OKLCH
// Espace où une même clarté L se perçoit comme telle, quelle que soit la
// teinte (Björn Ottosson, 2020).

function fromLinear(channel: number): number {
  return channel <= 0.0031308 ? 12.92 * channel : 1.055 * channel ** (1 / 2.4) - 0.055;
}

function toOklab(hex: string): [number, number, number] {
  const linear = (channel: number) => (channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4);
  const [red, green, blue] = [1, 3, 5].map((at) => linear(parseInt(hex.slice(at, at + 2), 16) / 255));
  const l = Math.cbrt(0.4122214708 * red + 0.5363325363 * green + 0.0514459929 * blue);
  const m = Math.cbrt(0.2119034982 * red + 0.6806995451 * green + 0.1073969566 * blue);
  const s = Math.cbrt(0.0883024619 * red + 0.2817188376 * green + 0.6299787005 * blue);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
}

function fromOklab(lightness: number, a: number, b: number): [number, number, number] {
  const l = (lightness + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (lightness - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (lightness - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    fromLinear(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s),
    fromLinear(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s),
    fromLinear(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s),
  ];
}

/**
 * Couleur OKLCH vers « #rrggbb ». Hors de ce qu'un écran affiche, la chroma
 * est réduite par paliers jusqu'à y rentrer — jamais la clarté, que la
 * palette garantit.
 */
export function oklch(lightness: number, chroma: number, hueDegrees: number): string {
  const angle = (hueDegrees * Math.PI) / 180;
  for (let keep = 1; keep >= 0; keep -= 0.05) {
    const rgb = fromOklab(lightness, chroma * keep * Math.cos(angle), chroma * keep * Math.sin(angle));
    if (rgb.every((channel) => channel >= -0.001 && channel <= 1.001)) return toHex(rgb[0], rgb[1], rgb[2]);
  }
  const grey = fromOklab(lightness, 0, 0);
  return toHex(grey[0], grey[1], grey[2]);
}

function clamp(value: number, low: number, high: number): number {
  return Math.min(high, Math.max(low, value));
}

/** Teinte en degrés, saturation et luminosité entre 0 et 1, vers un « #rrggbb ». */
export function hsb(hueDegrees: number, saturation: number, brightness: number): string {
  const h = (((hueDegrees % 360) + 360) % 360) / 60;
  const s = clamp(saturation, 0, 1);
  const v = clamp(brightness, 0.05, 1);
  const chroma = v * s;
  const second = chroma * (1 - Math.abs((h % 2) - 1));
  const sector = Math.floor(h) % 6;
  const [red, green, blue] = (
    [
      [chroma, second, 0],
      [second, chroma, 0],
      [0, chroma, second],
      [0, second, chroma],
      [second, 0, chroma],
      [chroma, 0, second],
    ] as const
  )[sector];
  const base = v - chroma;
  return toHex(red + base, green + base, blue + base);
}

function toHex(red: number, green: number, blue: number): string {
  const part = (value: number) =>
    Math.round(clamp(value, 0, 1) * 255)
      .toString(16)
      .padStart(2, '0');
  return `#${part(red)}${part(green)}${part(blue)}`;
}

function shiftBrightness(hex: string, amount: number): string {
  const red = parseInt(hex.slice(1, 3), 16) / 255;
  const green = parseInt(hex.slice(3, 5), 16) / 255;
  const blue = parseInt(hex.slice(5, 7), 16) / 255;
  const value = Math.max(red, green, blue);
  const target = clamp(value + amount, 0.03, 1);
  const factor = value === 0 ? 0 : target / value;
  return value === 0 ? toHex(target, target, target) : toHex(red * factor, green * factor, blue * factor);
}

/** Luminance relative d'un « #rrggbb », celle des rapports de contraste WCAG. */
function relativeLuminance(hex: string): number {
  const linear = (channel: number) => (channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4);
  const [red, green, blue] = [1, 3, 5].map((at) => linear(parseInt(hex.slice(at, at + 2), 16) / 255));
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

/** Le rapport de contraste WCAG entre deux couleurs : de 1 (identiques) à 21. */
export function contrastRatio(first: string, second: string): number {
  const [high, low] = [relativeLuminance(first), relativeLuminance(second)].sort((a, b) => b - a);
  return (high + 0.05) / (low + 0.05);
}

/** Un mélange linéaire de deux couleurs « #rrggbb » : `amount` de la seconde dans la première. */
export function blendHex(first: string, second: string, amount: number): string {
  const channel = (at: number) => (parseInt(first.slice(at, at + 2), 16) * (1 - amount) + parseInt(second.slice(at, at + 2), 16) * amount) / 255;
  return toHex(channel(1), channel(3), channel(5));
}

/**
 * La couleur de colonne `ink`, rendue lisible sur le fond `backdrop` : elle garde sa
 * teinte et sa chroma, et ne change de clarté que de ce qu'il faut pour atteindre le
 * rapport de contraste demandé — plus clair sur un fond sombre, plus foncé sur un fond
 * clair. Un jaune qui devrait s'assombrir au point de brunir perd plutôt sa chroma :
 * un gris chaud lisible vaut mieux qu'un brun.
 */
export function readableOn(ink: string, backdrop: string, minimum = 4.5): string {
  if (contrastRatio(ink, backdrop) >= minimum) return ink;
  const [lightness, a, b] = toOklab(ink);
  const chroma = Math.hypot(a, b);
  const hue = ((Math.atan2(b, a) * 180) / Math.PI + 360) % 360;
  const towardLight = relativeLuminance(backdrop) < 0.18;
  for (let step = 1; step <= 100; step++) {
    const target = lightness + (towardLight ? 1 : -1) * step * 0.01;
    if (target < 0 || target > 1) break;
    let candidate = oklch(target, chroma, hue);
    if (!towardLight && muddy(candidate, false)) candidate = oklch(target, chroma * 0.35, hue);
    if (contrastRatio(candidate, backdrop) >= minimum) return candidate;
  }
  return towardLight ? '#FFFFFF' : '#000000';
}
