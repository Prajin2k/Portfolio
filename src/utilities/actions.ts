import pdf from "../assets/Prajin_M_Resume.pdf";
export { pdf };
export function download() {
  const a = document.createElement("a");
  a.href = pdf;
  a.download = "Prajin_M_Resume.pdf";
  a.click();
}
