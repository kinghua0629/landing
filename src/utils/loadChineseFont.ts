type OgFont = {
  name: string;
  data: ArrayBuffer;
  weight: 400 | 700;
  style: "normal";
};

/**
 * Google Sans Code has no Chinese characters, so OG images need a second font
 * for them. Fetches Noto Sans SC at build time, cut down to the characters in
 * `text`. Returns nothing when `text` has no characters that need it.
 */
export async function loadChineseFont(text: string): Promise<OgFont[]> {
  const chars = [...new Set(text.match(/[^\x00-\x7F]/gu) ?? [])].join("");
  if (!chars) return [];

  return Promise.all(
    ([400, 700] as const).map(async weight => {
      const url = `https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@${weight}&text=${encodeURIComponent(chars)}`;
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

      const res = await fetch(src);
      if (!res.ok) {
        throw new Error(`Failed to load Noto Sans SC. Status: ${res.status}`);
      }
      return {
        name: "Noto Sans SC",
        data: await res.arrayBuffer(),
        weight,
        style: "normal" as const,
      };
    })
  );
}
