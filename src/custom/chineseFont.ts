import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fontProviders } from "astro/config";

// Google Sans Code has no Chinese characters, so Chinese text uses Noto Sans SC
// on every device. The full font is several megabytes, so only the characters
// found in `src/` are requested. Anything else, such as a new character typed
// in the search box, falls back to the visitor's system font.

const CHINESE = /[\u2e80-\u9fff\uf900-\ufaff\uff00-\uffef]/g;
const TEXT_FILE = /\.(md|mdx|astro|ts|tsx)$/;

/** Google ignores the character list and sends the full font if it is too long. */
const MAX_CHARACTERS = 400;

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

/** Google Fonts, limited to the Chinese characters this site uses. */
export function chineseFontProvider(): ReturnType<typeof fontProviders.google> {
  const google = fontProviders.google();

  return {
    ...google,
    name: "google-chinese",
    async resolveFont(options) {
      const characters = findCharacters("src");
      const groups = Array.from(
        { length: Math.ceil(characters.length / MAX_CHARACTERS) },
        (_, index) =>
          characters.slice(index * MAX_CHARACTERS, (index + 1) * MAX_CHARACTERS)
      );

      // Google lists the characters of each file, so browsers only download the
      // files that a page needs.
      const results = await Promise.all(
        groups.map(glyphs =>
          google.resolveFont({
            ...options,
            options: { experimental: { glyphs } },
          })
        )
      );
      return { fonts: results.flatMap(result => result?.fonts ?? []) };
    },
  };
}
