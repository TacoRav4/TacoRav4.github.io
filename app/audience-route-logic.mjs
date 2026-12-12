export const AUDIENCE_ROUTE_STORAGE_KEY = "audience-route";

export const audienceDocumentLinks = Object.freeze({
  industry: Object.freeze({
    label: "Resume",
    href: "/resume.pdf",
    download: "Zihao_Jason_Zhang_Resume.pdf",
  }),
  research: Object.freeze({
    label: "Academic CV",
    href: "/academic-cv-2026-11.pdf",
    download: "Zihao_Jason_Zhang_Academic_CV.pdf",
  }),
});

export const heroEyebrows = Object.freeze({
  industry: "Research Engineer · Merced, CA",
  research: "Computational music cognition · Merced, CA",
});

export const heroHeadings = Object.freeze({
  industry:
    "I build machine-learning systems and the benchmarks that decide whether they actually work.",
  research:
    "I build computational models of music cognition and test them against human listeners.",
});

export const routeCopy = Object.freeze({
  industry: Object.freeze({
    status:
      "Industry view. Same projects, reordered so the systems work comes first.",
    goal:
      "The cards introduce the system or question, then show how the result was tested.",
  }),
  research: Object.freeze({
    status:
      "Research view. Same projects, reordered so the modeling questions lead.",
    goal:
      "The cards introduce the question or phenomenon, then show how the result held up.",
    line:
      "I compare computational models with listener judgments to test how statistical structure becomes musical expectation.",
  }),
});

export function audienceRouteFromSearch(search) {
  return new URLSearchParams(search).get("view") === "research"
    ? "research"
    : "industry";
}

export function resolveAudienceRoute(search, storedRoute) {
  const param = new URLSearchParams(search).get("view");
  if (param === "research" || param === "industry") {
    return param;
  }
  if (storedRoute === "research" || storedRoute === "industry") {
    return storedRoute;
  }
  return "industry";
}

export function audienceHref(path, route) {
  if (route !== "research") {
    return path;
  }
  const hashIndex = path.indexOf("#");
  const base = hashIndex >= 0 ? path.slice(0, hashIndex) : path;
  const hash = hashIndex >= 0 ? path.slice(hashIndex) : "";
  const separator = base.includes("?") ? "&" : "?";
  return `${base}${separator}view=research${hash}`;
}
