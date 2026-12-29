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

/**
 * Draws every page of the PDF at the width of its container. react-pdf throws
 * when the PDF cannot be read, so the parent needs an error boundary.
 */
export default function CvPages({ src, onReady, onRendered }: Props) {
  const container = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [pageCount, setPageCount] = useState(0);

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
              loading={null}
              onRenderSuccess={onRendered}
            />
          ))}
      </Document>
    </div>
  );
}
