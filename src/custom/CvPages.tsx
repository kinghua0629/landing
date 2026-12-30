import { useEffect, useRef, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";
import "./cv.css";
// `pdfjs-dist` must be the exact version react-pdf depends on, or the worker
// refuses to start.
import workerUrl from "pdfjs-dist/build/pdf.worker.min.mjs?worker&url";

pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;

type Props = {
  src: string;
  onReady: (getData: () => Promise<Uint8Array>) => void;
  onRendered: () => void;
};

/** Safari on iPhone and iPad draws nothing on a canvas above this size. */
const MAX_CANVAS_PIXELS = 16_777_216;

/** Follows browser zoom and moves between screens. */
function useDevicePixelRatio() {
  const [ratio, setRatio] = useState(() => window.devicePixelRatio || 1);

  useEffect(() => {
    const query = window.matchMedia(`(resolution: ${ratio}dppx)`);
    const update = () => setRatio(window.devicePixelRatio || 1);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, [ratio]);

  return ratio;
}

/**
 * Draws at twice the screen's resolution, so the text also stays sharp when
 * pinch-zooming, which does not change the device pixel ratio.
 */
function getRenderRatio(width: number, screenRatio: number) {
  // 1.5 leaves room for the height of Letter and A4 pages.
  const limit = Math.sqrt(MAX_CANVAS_PIXELS / (width * width * 1.5));
  const doubled = screenRatio * 2;
  return doubled <= limit ? doubled : Math.min(screenRatio, limit);
}

/**
 * Draws every page of the PDF at the width of its container. react-pdf throws
 * when the PDF cannot be read, so the parent needs an error boundary.
 */
export default function CvPages({ src, onReady, onRendered }: Props) {
  const container = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [pageCount, setPageCount] = useState(0);
  const screenRatio = useDevicePixelRatio();

  useEffect(() => {
    if (!container.current) return;
    setWidth(container.current.clientWidth);
    const observer = new ResizeObserver(([entry]) =>
      setWidth(Math.floor(entry.contentRect.width))
    );
    observer.observe(container.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={container}>
      <Document
        file={src}
        loading={null}
        externalLinkTarget="_blank"
        externalLinkRel="noopener noreferrer"
        onLoadSuccess={pdf => {
          setPageCount(pdf.numPages);
          onReady(() => pdf.getData());
        }}
      >
        {width > 0 &&
          Array.from({ length: pageCount }, (_, index) => (
            <Page
              key={index}
              pageNumber={index + 1}
              width={width}
              devicePixelRatio={getRenderRatio(width, screenRatio)}
              loading={null}
              onRenderSuccess={onRendered}
            />
          ))}
      </Document>
    </div>
  );
}
