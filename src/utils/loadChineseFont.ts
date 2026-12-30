import { findMiSansFiles } from "../custom/miSans";

type OgFont = {
  name: string;
  data: ArrayBuffer;
  weight: 400 | 700;
  style: "normal";
};

async function download(url: string) {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Failed to load ${url}. Status: ${res.status}`);
  }
  return res.arrayBuffer();
}

/** Noto Sans SC, cut down to `characters`. */
async function loadNotoSansSC(characters: string[]): Promise<OgFont[]> {
  if (characters.length === 0) return [];

  return Promise.all(
    ([400, 700] as const).map(async weight => {
      const url = `https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@${weight}&text=${encodeURIComponent(characters.join(""))}`;
      // Satori can't read woff2. An old user agent makes Google send TrueType.
      const css = await fetch(url, {
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Macintosh; U; Intel Mac OS X 10_6_8; de-at) AppleWebKit/533.21.1 (KHTML, like Gecko) Version/5.0.5 Safari/533.21.1",
        },
      }).then(res => res.text());

      const src = css.match(
        /src: url\((.+?)\) format\('(opentype|truetype)'\)/
      )?.[1];
      if (!src) throw new Error("Failed to load Noto Sans SC for OG images.");

      return {
        name: "Noto Sans SC",
        data: await download(src),
        weight,
        style: "normal" as const,
      };
    })
  );
}

/**
 * Google Sans Code has no Chinese characters, so OG images need a second font
 * for them. Fetches the MiSans files that hold the characters in `text` at
 * build time, and Noto Sans SC for any that MiSans leaves out. Returns nothing
 * when `text` has no characters that need it.
 */
export async function loadChineseFont(text: string): Promise<OgFont[]> {
  const characters = [...new Set(text.match(/[^\x00-\x7F]/gu) ?? [])];
  if (characters.length === 0) return [];

  const { files, missing } = await findMiSansFiles(characters);
  const miSans = files.map(async file => ({
    // Satori keeps one font per name and weight, so each file needs its own
    // name. It tries every font until one has the character.
    name: `MiSans ${file.ttf.split(".").at(-2)}`,
    data: await download(file.ttf),
    weight: file.weight,
    style: "normal" as const,
  }));

  return [...(await Promise.all(miSans)), ...(await loadNotoSansSC(missing))];
}
