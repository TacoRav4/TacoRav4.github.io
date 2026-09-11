export const audienceDocumentLinks = Object.freeze({
  industry: Object.freeze({
    label: "Resume",
    href: "/resume.pdf",
    download: "Zihao_Jason_Zhang_Resume.pdf",
  }),
  research: Object.freeze({
    label: "Academic CV",
    href: "/academic-cv-2026-09-03.pdf",
    download: "Zihao_Jason_Zhang_Academic_CV.pdf",
  }),
});

export function audienceRouteFromSearch(search) {
  return new URLSearchParams(search).get("view") === "research"
    ? "research"
    : "industry";
}
