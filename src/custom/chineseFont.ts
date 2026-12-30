import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fontProviders } from "astro/config";
import { findMiSansFiles } from "./miSans";

// Google Sans Code has no Chinese characters, so Chinese text uses MiSans on
// every device. The full font is several megabytes, so only the files with
// characters found in `src/` are used. Anything else, such as a new character
// typed in the search box, falls back to the visitor's system font.

const CHINESE = /[\u2e80-\u9fff\uf900-\ufaff\uff00-\uffef]/g;
const TEXT_FILE = /\.(md|mdx|astro|ts|tsx)$/;

function findCharacters(folder: string) {
  const characters = new Set<string>();
  for (const file of readdirSync(folder, {
    recursive: true,
    encoding: "utf8",
  })) {
    if (!TEXT_FILE.test(file)) continue;
    const text = readFileSync(join(folder, file), "utf8");
    for (const character of text.match(CHINESE) ?? []) {
      characters.add(character);
    }
  }
  return [...characters].sort();
}

const toUnicodeRange = (character: string) =>
  `U+${character.codePointAt(0)!.toString(16)}`;

/** MiSans, with Noto Sans SC for the few characters Xiaomi leaves out. */
export function chineseFontProvider(): ReturnType<typeof fontProviders.google> {
  const google = fontProviders.google();

  return {
    name: "misans",
    init: google.init,
    async resolveFont(options) {
      const { files, missing } = await findMiSansFiles(findCharacters("src"));

      // Each file lists its characters, so browsers only download the files
      // that a page needs.
      const miSans = files.map(file => ({
        src: [{ url: file.woff2, format: "woff2" }],
        weight: file.weight,
        style: "normal",
        unicodeRange: file.characters.map(toUnicodeRange),
      }));
      if (missing.length === 0) return { fonts: miSans };

      const noto = await google.resolveFont({
        ...options,
        familyName: "Noto Sans SC",
        options: { experimental: { glyphs: missing } },
      });
      return { fonts: [...miSans, ...(noto?.fonts ?? [])] };
    },
  };
}
