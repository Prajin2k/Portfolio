import { useEffect, useRef, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/TextLayer.css";
import "react-pdf/dist/Page/AnnotationLayer.css";
import worker from "pdfjs-dist/build/pdf.worker.min.mjs?url";
import {
  FileText,
  Minus,
  Plus,
  Maximize,
  MoveHorizontal,
  Download,
  X,
  ChevronLeft,
  ChevronRight,
  type LucideIcon,
} from "lucide-react";
import { pdf } from "../utilities/actions";
import { filename, LoadingSheet, PdfFailure } from "./ResumeActions";

pdfjs.GlobalWorkerOptions.workerSrc = worker.startsWith("data:")
  ? URL.createObjectURL(
      new Blob(
        [Uint8Array.from(atob(worker.split(",")[1]), (c) => c.charCodeAt(0))],
        { type: "text/javascript" },
      ),
    )
  : worker;

function Tool({
  label,
  icon: Icon,
  action,
  disabled = false,
}: {
  label: string;
  icon: LucideIcon;
  action: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={action}
      disabled={disabled}
    >
      <Icon aria-hidden />
    </button>
  );
}
function Viewer({
  toggle,
  full,
  number,
  change,
}: {
  toggle: () => void;
  full: boolean;
  number: number;
  change: (n: number) => void;
}) {
  const frame = useRef<HTMLDivElement>(null);
  const [width, resize] = useState(0),
    [zoom, scale] = useState(100),
    [count, pages] = useState(0),
    [failed, fail] = useState(false);
  useEffect(() => {
    const el = frame.current;
    if (!el) return;
    // Keep the painted page during transient viewport changes.
    let timer: number;
    let last = 0;
    const obs = new ResizeObserver(([entry]) => {
      const w = Math.floor(entry.contentRect.width);
      if (w <= 0 || last === w) return;
      window.clearTimeout(timer);
      if (!last) resize(w);
      else timer = window.setTimeout(() => resize(w), 120);
      last = w;
    });
    obs.observe(el);
    return () => {
      obs.disconnect();
      window.clearTimeout(timer);
    };
  }, []);
  const size = Math.floor((width * zoom) / 100);
  function fit() {
    scale(100);
    if (frame.current) frame.current.scrollLeft = 0;
  }
  function next(n: number) {
    change(n);
    frame.current?.scrollIntoView({ block: "start", behavior: "instant" });
  }
  return (
    <div className="cvReader" role="region" aria-label="Resume PDF">
      <div className="cvToolbar">
        <span className="cvFile">
          <FileText aria-hidden />
          {filename}
        </span>
        <div className="cvTools" role="group" aria-label="Document controls">
          <Tool
            label="Zoom out"
            icon={Minus}
            disabled={zoom <= 50}
            action={() => scale(zoom - 25)}
          />
          <output aria-label="Zoom relative to fit width">{zoom}%</output>
          <Tool
            label="Zoom in"
            icon={Plus}
            disabled={zoom >= 250}
            action={() => scale(zoom + 25)}
          />
          <Tool label="Fit to width" icon={MoveHorizontal} action={fit} />
          {!full && (
            <Tool label="Fullscreen preview" icon={Maximize} action={toggle} />
          )}
          <a
            href={pdf}
            download={filename}
            title="Download PDF"
            aria-label="Download PDF"
          >
            <Download aria-hidden />
          </a>
          {full && <Tool label="Close fullscreen" icon={X} action={toggle} />}
        </div>
      </div>
      <div
        className="cvStage"
        role="group"
        ref={frame}
        tabIndex={zoom > 100 ? 0 : undefined}
        aria-label="Resume document"
      >
        {failed ? (
          <PdfFailure />
        ) : size > 0 ? (
          <Document
            suspense={false}
            file={pdf}
            onLoadSuccess={(doc) => pages(doc.numPages)}
            onLoadError={() => fail(true)}
            onSourceError={() => fail(true)}
            loading={<LoadingSheet />}
            error={<PdfFailure />}
          >
            <Page
              suspense={false}
              pageNumber={number}
              width={size}
              devicePixelRatio={Math.min(
                2.5,
                Math.max(1, 3200 / size),
                Math.max(2, devicePixelRatio),
              )}
              onRenderAnnotationLayerSuccess={() => {
                frame.current
                  ?.querySelectorAll<HTMLAnchorElement>(
                    ".annotationLayer a[href]",
                  )
                  .forEach((a) => {
                    if (!a.textContent?.trim() && !a.getAttribute("aria-label"))
                      a.setAttribute("aria-label", a.title || a.href);
                  });
              }}
              onLoadError={() => fail(true)}
              onRenderError={() => fail(true)}
              loading={<LoadingSheet />}
              error={<PdfFailure />}
            />
          </Document>
        ) : (
          <LoadingSheet />
        )}
      </div>
      {count > 0 && !failed && (
        <div className="cvPages">
          {count > 1 && (
            <Tool
              label="Previous page"
              icon={ChevronLeft}
              disabled={number <= 1}
              action={() => next(number - 1)}
            />
          )}
          <span aria-live="polite">
            Page {number} of {count}
          </span>
          {count > 1 && (
            <Tool
              label="Next page"
              icon={ChevronRight}
              disabled={number >= count}
              action={() => next(number + 1)}
            />
          )}
        </div>
      )}
    </div>
  );
}
export default function ResumeReader() {
  const modal = useRef<HTMLDialogElement>(null);
  const [full, setFull] = useState(false),
    [number, change] = useState(1);
  useEffect(() => {
    if (!full) return;
    const dialog = modal.current!;
    const root = document.documentElement,
      previous = root.style.overflow;
    const opener = document.activeElement;
    dialog.showModal();
    root.style.overflow = "hidden";
    dialog
      .querySelector<HTMLButtonElement>('[aria-label="Close fullscreen"]')
      ?.focus({ preventScroll: true });
    return () => {
      root.style.overflow = previous;
      dialog.close();
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true });
    };
  }, [full]);
  return (
    <>
      <Viewer
        full={false}
        toggle={() => setFull(true)}
        number={number}
        change={change}
      />
      {full && (
        <dialog
          className="cvDialog"
          ref={modal}
          aria-label="Fullscreen resume"
          onCancel={(e) => {
            e.preventDefault();
            setFull(false);
          }}
        >
          <Viewer
            full
            toggle={() => setFull(false)}
            number={number}
            change={change}
          />
        </dialog>
      )}
    </>
  );
}
