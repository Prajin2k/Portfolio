import { Download, ArrowUpRight, FileWarning } from "lucide-react";
import { pdf } from "../utilities/actions";
export const filename = "Prajin_M_Resume.pdf";
// The portable build embeds the original PDF. Browsers restrict opening data URLs directly.
function openEmbedded() {
  const bytes = Uint8Array.from(atob(pdf.split(",")[1]), (c) =>
    c.charCodeAt(0),
  );
  const url = URL.createObjectURL(
    new Blob([bytes], { type: "application/pdf" }),
  );
  window.open(url, "_blank", "noopener,noreferrer");
  setTimeout(() => URL.revokeObjectURL(url), 120000);
}
export function PdfActions() {
  return (
    <div className="cvActions">
      <a className="btn primary" download={filename} href={pdf}>
        <Download aria-hidden />
        Download Resume
      </a>
      {pdf.startsWith("data:") ? (
        <button className="btn" onClick={openEmbedded}>
          Open PDF
          <ArrowUpRight aria-hidden />
        </button>
      ) : (
        <a className="btn" href={pdf} target="_blank" rel="noopener noreferrer">
          Open PDF
          <ArrowUpRight aria-hidden />
        </a>
      )}
    </div>
  );
}
export function PdfFailure() {
  return (
    <div className="cvFailure" role="alert">
      <FileWarning aria-hidden />
      <p>Preview unavailable. Open or download the original PDF.</p>
      <PdfActions />
    </div>
  );
}
export function LoadingSheet() {
  return (
    <div className="cvLoading" role="status" aria-label="Loading resume">
      <i />
      <i />
      <i />
      <i />
      <i />
    </div>
  );
}
