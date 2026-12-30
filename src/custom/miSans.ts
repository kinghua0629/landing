// Xiaomi's own web font service. It splits MiSans into about fifty files per
// weight, and offers Regular (400) and Bold (700) only.
const STYLESHEET =
  "https://font.sec.miui.com/font/css?family=MiSans:400,700:Chinese_Simplify&display=swap";

export type MiSansFile = {
  weight: 400 | 700;
  woff2: string;
  ttf: string;
  /** The requested characters that this file has. */
  characters: string[];
};

let stylesheet: Promise<string> | undefined;

async function fetchStylesheet() {
  const res = await fetch(STYLESHEET);
  if (!res.ok) throw new Error(`Failed to load MiSans. Status: ${res.status}`);
  return res.text();
}

/** Turns `U+4e00,U+4e09-4e0b` into a list of first and last code points. */
function parseRanges(unicodeRange: string) {
  return unicodeRange.split(",").map(range => {
    const [first, last = first] = range.trim().slice(2).split("-");
    return [parseInt(first, 16), parseInt(last, 16)];
  });
}

/**
 * Finds the MiSans files that hold `characters`. Xiaomi leaves a few characters
 * out, such as the full-width question mark, and those are listed in `missing`.
 */
export async function findMiSansFiles(characters: string[]) {
  stylesheet ??= fetchStylesheet();
  const css = await stylesheet;

  const files: MiSansFile[] = [];
  for (const [, face] of css.matchAll(/@font-face\s*\{([^}]*)\}/g)) {
    const weight = Number(face.match(/font-weight:\s*(\d+)/)?.[1]);
    const woff2 = face.match(/url\("([^"]+\.woff2)"\)/)?.[1];
    const ttf = face.match(/url\("([^"]+\.ttf)"\)/)?.[1];
    const unicodeRange = face.match(/unicode-range:\s*([^;]+)/)?.[1];
    if ((weight !== 400 && weight !== 700) || !woff2 || !ttf || !unicodeRange) {
      throw new Error("The MiSans stylesheet has changed its format.");
    }

    const ranges = parseRanges(unicodeRange);
    const found = characters.filter(character => {
      const code = character.codePointAt(0)!;
      return ranges.some(([first, last]) => code >= first && code <= last);
    });
    if (found.length > 0) files.push({ weight, woff2, ttf, characters: found });
  }
  if (characters.length > 0 && files.length === 0) {
    throw new Error("The MiSans stylesheet has none of the site's characters.");
  }

  const covered = new Set(files.flatMap(file => file.characters));
  return {
    files,
    missing: characters.filter(character => !covered.has(character)),
  };
}
