const THEME_KEY = "theme";
const LIGHT = "light";
const DARK = "dark";
const AUTO = "auto";

type Mode = typeof AUTO | typeof LIGHT | typeof DARK;

// The button steps through the modes in this order.
const NEXT: Record<Mode, Mode> = { auto: LIGHT, light: DARK, dark: AUTO };

const systemDark = window.matchMedia("(prefers-color-scheme: dark)");

// Only an explicit choice is stored. No stored value means "follow the system".
function getMode(): Mode {
  const stored = localStorage.getItem(THEME_KEY);
  return stored === LIGHT || stored === DARK ? stored : AUTO;
}

function setMode(mode: Mode): void {
  if (mode === AUTO) localStorage.removeItem(THEME_KEY);
  else localStorage.setItem(THEME_KEY, mode);
  reflect();
}

function reflect(): void {
  const mode = getMode();
  const theme = mode === AUTO ? (systemDark.matches ? DARK : LIGHT) : mode;

  const root = document.documentElement;
  root.setAttribute("data-theme", theme);
  root.setAttribute("data-theme-mode", mode);
  root.classList.toggle("dark", theme === DARK);

  const button = document.querySelector<HTMLElement>("#theme-btn");
  const label = button?.dataset[mode];
  if (button && label) {
    button.setAttribute("aria-label", label);
    button.title = label;
  }

  // Fill <meta name="theme-color"> with the computed background colour so
  // Android's browser chrome matches the page background.
  const bg = window.getComputedStyle(document.body).backgroundColor;
  document
    .querySelector("meta[name='theme-color']")
    ?.setAttribute("content", bg);
}

function setup(): void {
  reflect();
  document
    .querySelector("#theme-btn")
    ?.addEventListener("click", () => setMode(NEXT[getMode()]));
}

setup();

// Re-run after View Transitions navigation.
document.addEventListener("astro:after-swap", setup);

// Carry the theme-color value across View Transitions to prevent the
// Android navigation bar from flashing during page transitions.
document.addEventListener("astro:before-swap", event => {
  const color = document
    .querySelector("meta[name='theme-color']")
    ?.getAttribute("content");
  if (color) {
    (event as { newDocument: Document }).newDocument
      .querySelector("meta[name='theme-color']")
      ?.setAttribute("content", color);
  }
});

// Follow OS-level changes. An explicit choice still wins inside reflect().
systemDark.addEventListener("change", reflect);
