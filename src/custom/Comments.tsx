import Giscus, { type GiscusProps } from "@giscus/react";
import { useEffect, useState } from "react";

const GISCUS: GiscusProps = {
  repo: "kinghua0629/landing",
  repoId: "R_kgDORpjDaA",
  category: "Announcements",
  categoryId: "DIC_kwDORpjDaM4C4_VU",
  mapping: "pathname",
  reactionsEnabled: "0",
  emitMetadata: "0",
  inputPosition: "bottom",
  lang: "en",
  loading: "lazy",
};

const currentTheme = () =>
  document.documentElement.dataset.theme === "dark" ? "dark" : "light";

export default function Comments() {
  const [theme, setTheme] = useState(currentTheme);

  // Follow the site's theme, whether the button or the system changes it.
  useEffect(() => {
    const observer = new MutationObserver(() => setTheme(currentTheme()));
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div className="mt-8">
      <Giscus theme={theme} {...GISCUS} />
    </div>
  );
}
