import {
  Component,
  lazy,
  Suspense,
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from "react";

const CvPages = lazy(() => import("./CvPages"));

type Props = {
  /** Address of the PDF. Its host must allow cross-origin reads. */
  src: string;
  /** File name the visitor gets when downloading. */
  fileName: string;
  /** Black version with links written out, for printing. Same host rules. */
  printSrc: string;
  /** File name the visitor gets when downloading the printable version. */
  printFileName: string;
};

const BUTTON =
  "inline-flex items-center gap-2 rounded border border-border px-3 py-1.5 text-sm no-underline hover:border-accent hover:text-accent";

const Icon = ({ children }: { children: ReactNode }) => (
  <svg
    aria-hidden="true"
    className="size-4"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {children}
  </svg>
);

async function fetchPdf(url: string) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Could not load ${url}`);
  return new Uint8Array(await response.arrayBuffer());
}

/**
 * Browsers ignore `download` on links to another domain and open the file
 * instead, so save a copy made from its data. Opens the file if that fails.
 */
async function savePdf(
  getData: () => Promise<Uint8Array>,
  src: string,
  fileName: string
) {
  try {
    const data = await getData();
    const url = URL.createObjectURL(
      new Blob([new Uint8Array(data)], { type: "application/pdf" })
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = fileName;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 10_000);
  } catch {
    window.location.assign(src);
  }
}

/** Keeps the buttons usable when the viewer or the PDF fails to load. */
class ErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

export default function CvViewer({
  src,
  fileName,
  printSrc,
  printFileName,
}: Props) {
  const [mounted, setMounted] = useState(false);
  const [rendered, setRendered] = useState(false);
  const getData = useRef<(() => Promise<Uint8Array>) | null>(null);

  // PDF.js only runs in the browser, so the static page holds an empty sheet.
  useEffect(() => setMounted(true), []);

  // The viewer already holds this file, so there is no need to fetch it again.
  function download(event: MouseEvent) {
    if (!getData.current) return;
    event.preventDefault();
    void savePdf(getData.current, src, fileName);
  }

  function downloadPrintable(event: MouseEvent) {
    event.preventDefault();
    void savePdf(() => fetchPdf(printSrc), printSrc, printFileName);
  }

  return (
    <div className="not-prose @container mt-6">
      <div className="mb-4 flex flex-wrap gap-3">
        <a className={BUTTON} href={src} download={fileName} onClick={download}>
          <Icon>
            <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2" />
            <path d="M7 11l5 5l5 -5" />
            <path d="M12 4v12" />
          </Icon>
          Download PDF
        </a>
        <a
          className={BUTTON}
          href={printSrc}
          download={printFileName}
          onClick={downloadPrintable}
        >
          <Icon>
            <path d="M17 17h2a2 2 0 0 0 2 -2v-4a2 2 0 0 0 -2 -2h-14a2 2 0 0 0 -2 2v4a2 2 0 0 0 2 2h2" />
            <path d="M17 9v-4a2 2 0 0 0 -2 -2h-6a2 2 0 0 0 -2 2v4" />
            <path d="M7 15a2 2 0 0 1 2 -2h6a2 2 0 0 1 2 2v4a2 2 0 0 1 -2 2h-6a2 2 0 0 1 -2 -2z" />
          </Icon>
          Download printable PDF
        </a>
        <a
          className={BUTTON}
          href={src}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Icon>
            <path d="M12 6h-6a2 2 0 0 0 -2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-6" />
            <path d="M11 13l9 -9" />
            <path d="M15 4h5v5" />
          </Icon>
          Open in new tab
        </a>
      </div>

      <ErrorBoundary
        fallback={
          <p role="alert">
            The CV could not be shown here. Please use the buttons above.
          </p>
        }
      >
        {/* US Letter ratio, so the page does not jump when the PDF appears. */}
        <div className="border-border relative min-h-[calc(100cqw*792/612)] overflow-hidden rounded border bg-white shadow-md">
          {mounted && !rendered && (
            <p
              role="status"
              className="absolute inset-x-0 top-1/3 text-center text-sm text-gray-500"
            >
              Loading CV...
            </p>
          )}
          {mounted && (
            <Suspense fallback={null}>
              <CvPages
                src={src}
                onReady={read => {
                  getData.current = read;
                }}
                onRendered={() => setRendered(true)}
              />
            </Suspense>
          )}
        </div>
      </ErrorBoundary>
    </div>
  );
}
