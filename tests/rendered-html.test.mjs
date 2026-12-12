import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { access, readFile } from "node:fs/promises";
import test from "node:test";
import {
  audienceDocumentLinks,
  audienceHref,
  audienceRouteFromSearch,
  heroHeadings,
  resolveAudienceRoute,
} from "../app/audience-route-logic.mjs";

const routes = {
  home: new URL("../dist/index.html", import.meta.url),
  quickbin: new URL("../dist/work/quickbin/index.html", import.meta.url),
  tonal: new URL("../dist/work/tonal-inference/index.html", import.meta.url),
  connectFour: new URL(
    "../dist/work/connect-four/index.html",
    import.meta.url,
  ),
  astar: new URL("../dist/work/astar/index.html", import.meta.url),
  harmonic: new URL(
    "../dist/work/harmonic-surprisal/index.html",
    import.meta.url,
  ),
  structuredReview: new URL(
    "../dist/work/structured-review-lab/index.html",
    import.meta.url,
  ),
};
const rawBasePath = process.env.SITE_BASE_PATH ?? "/";
const basePath =
  rawBasePath === "/"
    ? "/"
    : `/${rawBasePath.replace(/^\/+|\/+$/g, "")}/`;
const escapedBasePath = basePath.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

async function readRoute(route) {
  return readFile(route, "utf8");
}

function assertInOrder(html, markers) {
  let previous = -1;
  for (const marker of markers) {
    const next = html.indexOf(marker);
    assert.ok(next > previous, `Expected ${marker} after the previous marker`);
    previous = next;
  }
}

function readCard(html, id) {
  const start = html.indexOf(`data-flip="${id}"`);
  const end = html.indexOf("</article>", start);
  assert.ok(start >= 0 && end > start, `Expected a rendered card for ${id}`);
  return html.slice(start, end);
}

test("keeps audience routes and document links aligned", () => {
  assert.equal(audienceRouteFromSearch("?view=research"), "research");
  assert.equal(audienceRouteFromSearch("?view=industry"), "industry");
  assert.equal(audienceRouteFromSearch("?view=unknown"), "industry");
  assert.equal(audienceRouteFromSearch(""), "industry");
  assert.equal(resolveAudienceRoute("?view=research", null), "research");
  assert.equal(resolveAudienceRoute("", "research"), "research");
  assert.equal(resolveAudienceRoute("?view=industry", "research"), "industry");
  assert.equal(resolveAudienceRoute("", "unknown"), "industry");
  assert.equal(resolveAudienceRoute("", null), "industry");
  assert.equal(
    heroHeadings.industry,
    "I build machine-learning systems and the benchmarks that decide whether they actually work.",
  );
  assert.equal(
    heroHeadings.research,
    "I build computational models of music cognition and test them against human listeners.",
  );
  assert.equal(audienceHref("/#work", "research"), "/?view=research#work");
  assert.equal(
    audienceHref("/work/tonal-inference/", "research"),
    "/work/tonal-inference/?view=research",
  );
  assert.equal(audienceHref("/#work", "industry"), "/#work");
  assert.deepEqual(audienceDocumentLinks.industry, {
    label: "Resume",
    href: "/resume.pdf",
    download: "Zihao_Jason_Zhang_Resume.pdf",
  });
  assert.deepEqual(audienceDocumentLinks.research, {
    label: "Academic CV",
    href: "/academic-cv-2026-11.pdf",
    download: "Zihao_Jason_Zhang_Academic_CV.pdf",
  });
});

test("prerenders the portfolio homepage without starter content", async () => {
  const html = await readRoute(routes.home);
  assert.match(html, /Zihao \(Jason\) Zhang/);
  assert.match(html, /<title>Zihao \(Jason\) Zhang<\/title>/);
  assert.doesNotMatch(
    html,
    /<title>Zihao \(Jason\) Zhang: Research Engineer<\/title>/,
  );
  assert.match(html, /Research Engineer/);
  assert.match(html, /After the first result/);
  assert.match(html, /Selected Work/);
  assert.match(html, /Six projects, one habit/);
  assert.match(html, /Adapting QuickBin for PacBio metagenome binning/);
  assert.match(
    html,
    /A document-review workflow that checks its own evidence/,
  );
  assert.match(html, /Terrain-aware pathfinding with A\* heuristics/);
  assert.match(
    html,
    /Keeping all twelve pitch classes moved the model closer to listeners/,
  );
  assert.match(
    html,
    /only model group above a matched static reference \(\.740\)/,
  );
  assert.match(html, /Harmonic surprisal across a century of popular music/);
  assert.match(html, /Benchmarking an old Connect Four agent/);
  assert.match(
    html,
    new RegExp(`href="${escapedBasePath}work/astar/"`),
  );
  assert.match(
    html,
    new RegExp(`href="${escapedBasePath}work/harmonic-surprisal/"`),
  );
  assert.match(
    html,
    new RegExp(`href="${escapedBasePath}work/structured-review-lab/"`),
  );
  assert.match(
    html,
    /class="project-card wide figure-first" data-flip="structured-review"/,
  );
  const structuredCard = readCard(html, "structured-review");
  assert.match(structuredCard, /class="wide-card-heading"/);
  assert.match(structuredCard, /class="wide-card-copy figure-first-copy"/);
  assert.match(structuredCard, /class="card-detail-figure wide-card-visual"/);
  assert.match(structuredCard, /2-case recorded provider smoke/);
  assert.match(structuredCard, /does not include the ReviewService policy/);
  assertInOrder(structuredCard, [
    'class="wide-card-heading"',
    'class="card-detail-figure wide-card-visual"',
    'class="wide-card-copy figure-first-copy"',
  ]);
  assertInOrder(html, [
    'data-flip="quickbin"',
    'data-flip="astar"',
    'data-flip="tonal"',
    'data-flip="harmonic"',
    'data-flip="structured-review"',
    'data-flip="connect-four"',
  ]);
  assert.match(
    html,
    new RegExp(`src="${escapedBasePath}structured-review/review-flow\\.svg"`),
  );
  assert.match(
    html,
    /Retaining all twelve pitch classes moved both architectures closer to human listeners\./,
  );
  assert.match(
    html,
    new RegExp(`href="${escapedBasePath}#writing">Writing</a>`),
  );
  assert.match(html, /Writing and talks/);
  assert.match(html, /Experience and education/);
  assert.match(html, /most recent first/);
  assert.doesNotMatch(html, /in chronological order/);
  assert.match(html, /M\.S\. in Cognitive and Information Sciences, UC Merced/);
  assert.match(
    html,
    /Affiliate Intern, Machine Learning and Metagenomics, Joint Genome Institute, Lawrence Berkeley National Laboratory/,
  );
  assert.match(
    html,
    /B\.S\. in Cognitive Science \(Computational emphasis\), UC Davis/,
  );
  assert.match(
    html,
    /Volunteer Research Assistant, Janata Lab, UC Davis/,
  );
  assert.match(
    html,
    /Connectionist Modeling of the Perception of Tonality: Input Representation and Key Profile/,
  );
  assert.match(html, /Toiviainen &amp; Krumhansl, 2003/);
  assert.match(html, /Petri Toiviainen/);
  assert.match(
    html,
    new RegExp(`src="${escapedBasePath}headshot\\.jpg"`),
  );
  assert.doesNotMatch(html, /Portrait placeholder|Pending Jason's photo/);
  assert.doesNotMatch(
    html,
    /codex-preview|SkeletonPreview|react-loading-skeleton|vinext|wrangler/i,
  );
  assert.match(html, /introduce the system or question/);
  assert.match(
    html,
    /Retraining lowered contamination internally, but the external ranking did not hold\./,
  );
  assert.match(html, /Fewer expansions came with a measured path-cost tradeoff\./);
  assert.match(
    html,
    /The apparent inverted-U did not survive weighting for unequal decade samples\./,
  );
  assert.match(html, /narrow a claim than defend one/);
  assert.match(html, /M\.S\. in Cognitive and Information Sciences/);
  assert.doesNotMatch(
    html,
    /conferral is pending|conferral pending|Graduating in August 2026|M\.S\. candidate/i,
  );
  assert.doesNotMatch(
    html,
    /looking for machine-learning and data-engineering roles/,
  );
});

test("prerenders both deep case studies", async () => {
  const [quickbinHtml, tonalHtml] = await Promise.all([
    readRoute(routes.quickbin),
    readRoute(routes.tonal),
  ]);

  assert.match(quickbinHtml, /Five gates decide every merge/);
  assert.match(
    quickbinHtml,
    /<h1>Building trustworthy evidence for neural metagenome binning<\/h1>/,
  );
  assert.match(
    quickbinHtml,
    /The Total Score leader changed: AM1 internally, Shipping on CAMI II/,
  );
  assert.match(quickbinHtml, /shared-U2500 universe/);
  assert.match(quickbinHtml, /Internal and external Total Score rankings/);
  assert.match(quickbinHtml, /Shipping: Rank 3 → Rank 1 on CAMI II/);
  assert.match(quickbinHtml, /External community: N = 1/);
  assert.match(quickbinHtml, /Contamination fell in one CAMI II community too/);
  assert.doesNotMatch(quickbinHtml, /The same direction appeared/);
  assert.match(quickbinHtml, /no JGI code or data/);
  assert.match(quickbinHtml, /class="chapter-row"/);
  assert.match(
    quickbinHtml,
    new RegExp(`src="${escapedBasePath}quickbin/merge-decision\\.svg"`),
  );
  assert.match(
    quickbinHtml,
    new RegExp(
      `srcSet="${escapedBasePath}quickbin/heldout-contamination-mobile\\.svg"`,
    ),
  );
  assert.match(
    tonalHtml,
    /<h1>Keeping all twelve pitch classes moved the model closer to listeners<\/h1>/,
  );
  assert.match(tonalHtml, /12\/12 original and 6\/6 extended/);
  assert.match(tonalHtml, /Toiviainen &amp; Krumhansl, 2003/);
  assert.match(tonalHtml, /Petri Toiviainen/);
  assert.match(tonalHtml, /Fixed A minor, K-K profile \(r = \.681\)/);
  assert.match(tonalHtml, /\.740/);
  assert.match(
    tonalHtml,
    new RegExp(`src="${escapedBasePath}tonal/network-architectures\\.svg"`),
  );
  assert.match(
    tonalHtml,
    new RegExp(`src="${escapedBasePath}tonal/paired-input-agreement\\.svg"`),
  );
  assert.match(
    tonalHtml,
    new RegExp(`src="${escapedBasePath}tonal/readout-profiles\\.svg"`),
  );
  assert.match(
    tonalHtml,
    new RegExp(`src="${escapedBasePath}tonal/bwv805-heatmap\\.png"`),
  );
  assert.doesNotMatch(
    tonalHtml,
    /circle-of-fifths-ema-vs-srn\.png|gate-sensitivity-pareto\.png/,
  );
  assert.match(tonalHtml, /Attribution and next step/);
});

test("prerenders the A-star case study", async () => {
  const html = await readRoute(routes.astar);
  assert.match(html, /Terrain-aware pathfinding with A\* heuristics/);
  assert.match(html, /81\.25% fewer/);
  assert.match(html, /98\.57% fewer/);
  assert.match(html, /1\.83% higher/);
  assert.match(
    html,
    /The course material and clean reconstruction stay separate/,
  );
  assert.match(html, /A code-release page needs a separate license decision/);
  assert.match(
    html,
    new RegExp(
      "src=\"" + escapedBasePath + "astar/path-comparison\\.svg\"",
    ),
  );
});

test("prerenders the harmonic surprisal case study", async () => {
  const html = await readRoute(routes.harmonic);
  assert.match(html, /Harmonic surprisal across a century of popular music/);
  assert.match(html, /667,858 rows/);
  assert.match(html, /277,925 songs/);
  assert.match(html, /Weighting changed the temporal conclusion/);
  assert.match(html, /Neither weighted model retained an in-range inverted-U/);
  assert.match(html, /Code terms and dataset terms are separate/);
  assert.match(html, /Apache-2\.0/);
  assert.match(html, /CC BY-NC-4\.0/);
  assert.match(
    html,
    new RegExp(
      "src=\"" +
        escapedBasePath +
        "harmonic/temporal-sensitivity\\.png\"",
    ),
  );
  assert.match(html, /raw-data download/);
});

test("prerenders the Structured Review Lab case study", async () => {
  const html = await readRoute(routes.structuredReview);
  assert.match(html, /A document-review workflow that can refuse to guess/);
  assert.match(html, /exact-substring evidence/i);
  assert.match(html, /Human review required/);
  assert.match(html, /open-question synthetic document/);
  assert.match(html, /20 synthetic fixtures/);
  assert.match(html, /Two synthetic fixtures/);
  assert.match(
    html,
    new RegExp(
      `src="${escapedBasePath}structured-review/review-flow\\.svg"`,
    ),
  );
  assert.match(
    html,
    new RegExp(
      `srcSet="${escapedBasePath}structured-review/review-flow-mobile\\.svg"`,
    ),
  );
  assert.match(
    html,
    new RegExp(
      `srcSet="${escapedBasePath}structured-review/normal-result-mobile\\.png"`,
    ),
  );
  assert.match(
    html,
    new RegExp(
      `src="${escapedBasePath}structured-review/question-review\\.png"`,
    ),
  );
  assert.match(
    html,
    new RegExp(
      `srcSet="${escapedBasePath}structured-review/question-review-mobile\\.png"`,
    ),
  );
  assert.match(
    html,
    /href="https:\/\/github\.com\/TacoRav4\/structured-review-lab"/,
  );
  assert.match(html, /The source is public in the/);
  assert.doesNotMatch(html, /<dt>Source link<\/dt>/);
  assert.match(html, /Runtime direct dependencies are pinned/);
  assert.match(html, /Mock quality gate against the current 20-fixture set/);
  assert.match(
    html,
    /Review precision: not defined because the run produced no positive review predictions/,
  );
  assert.match(html, /Review recall: 0\.0/);
  assert.match(html, /4,523\.49 ms/);
  assert.match(html, /does not execute ReviewService orchestration/);
  assert.match(html, /production reliability/);
  assert.doesNotMatch(
    html,
    /There is no source link yet|This is a local candidate|2,608\.8 ms/,
  );
  assert.match(html, /not model-accuracy results/);
  assert.match(html, /not evidence of broad model accuracy/);
});

test("Structured Review flow SVGs embed IBM Plex Sans", async () => {
  for (const asset of ["review-flow.svg", "review-flow-mobile.svg"]) {
    const svg = await readFile(
      new URL(`../dist/structured-review/${asset}`, import.meta.url),
      "utf8",
    );
    assert.match(svg, /data:font\/woff2;base64,/);
    assert.match(svg, /font-weight: 400/);
    assert.match(svg, /font-weight: 700/);
    assert.match(svg, /font-family: "IBM Plex Sans"/);
  }
});

test("prerenders the Connect Four evidence card", async () => {
  const html = await readRoute(routes.home);
  assert.match(html, /Benchmarking an old Connect Four agent/);
  assert.match(html, /The benchmark, not the agent, was the bug/);
  assert.match(html, /93\/100 on held-out seeds 40-139/);
  assert.match(html, /fixed (?:search )?depth(?: at)? 6/i);
  assert.match(html, /(?:unmodified|unchanged) 1001-rollout Monte Carlo baseline/i);
  assert.match(html, /The recovered source is not in a public repository yet/);
  assert.match(
    html,
    new RegExp(
      `src="${escapedBasePath}connect-four/final-evidence\\.svg"`,
    ),
  );
  assert.doesNotMatch(html, /benchmark-sequence\.svg/);
  assert.match(html, /class="card-detail-figure wide-card-visual"/);
  assert.match(
    html,
    new RegExp(`href="${escapedBasePath}work/connect-four/"`),
  );
});

test("prerenders the Connect Four case study from final evidence", async () => {
  const html = await readRoute(routes.connectFour);
  assert.match(html, /Rerunning an old Connect Four agent/);
  assert.match(html, /93\/100 held out/);
  assert.match(html, /Wilson 95% \[86\.3%, 96\.6%\]/);
  assert.match(html, /140\/140 outcomes matched/);
  assert.match(html, /unchanged 1001-rollout Monte Carlo baseline/);
  assert.match(html, /publication remains a separate decision/);
  assert.doesNotMatch(html, /32%|80%|39\/40|35\/40|27\/40|62\/100/);
  assert.match(
    html,
    new RegExp(
      `src="${escapedBasePath}connect-four/heldout-evidence\\.svg"`,
    ),
  );
  assert.match(
    html,
    new RegExp(
      `srcSet="${escapedBasePath}connect-four/heldout-evidence-mobile\\.svg"`,
    ),
  );
});

test("prerenders the approved contact and resume links", async () => {
  const html = await readRoute(routes.home);
  assert.match(html, /href="https:\/\/github\.com\/TacoRav4"/);
  assert.match(html, /href="https:\/\/www\.linkedin\.com\/in\/jasonzzh"/);
  assert.match(html, /href="mailto:jasonzhang5@ucmerced\.edu"/);
  assert.match(
    html,
    new RegExp(
      `href="${escapedBasePath}resume\\.pdf" download="Zihao_Jason_Zhang_Resume\\.pdf"`,
    ),
  );
  assert.match(
    html,
    new RegExp(
      `href="${escapedBasePath}academic-cv-2026-11\\.pdf" download="Zihao_Jason_Zhang_Academic_CV\\.pdf"`,
    ),
  );
  await access(new URL("../dist/resume.pdf", import.meta.url));
  await access(new URL("../dist/academic-cv-2026-09-03.pdf", import.meta.url));
  const clientScript = html.match(
    /<script type="module" src="([^"]+\.js)"><\/script>/,
  );
  assert.ok(clientScript, "Expected a client entry in the prerendered page");
  const clientBundle = await readFile(
    new URL(
      `../dist/${clientScript[1].replace(/^\/+/, "")}`,
      import.meta.url,
    ),
    "utf8",
  );
  assert.match(clientBundle, /Zihao_Jason_Zhang_Academic_CV\.pdf/);
  assert.match(clientBundle, /academic-cv-2026-11\.pdf/);
  const academicCv = await readFile(
    new URL("../dist/academic-cv-2026-11.pdf", import.meta.url),
  );
  assert.equal(
    createHash("sha256").update(academicCv).digest("hex"),
    "2257e144e80501a0972ea0b90cf0283ff52716aa61d3de971e5f2bbceac75fdb",
  );
});

test("emits static assets and route-specific metadata", async () => {
  const [
    homeHtml,
    quickbinHtml,
    tonalHtml,
    connectFourHtml,
    astarHtml,
    harmonicHtml,
    structuredReviewHtml,
  ] = await Promise.all([
    readRoute(routes.home),
    readRoute(routes.quickbin),
    readRoute(routes.tonal),
    readRoute(routes.connectFour),
    readRoute(routes.astar),
    readRoute(routes.harmonic),
    readRoute(routes.structuredReview),
  ]);

  assert.match(
    homeHtml,
    new RegExp(
      `<script type="module" src="${escapedBasePath}assets/.+\\.js"></script>`,
    ),
  );
  assert.match(
    homeHtml,
    new RegExp(
      `<link rel="stylesheet" href="${escapedBasePath}assets/.+\\.css" />`,
    ),
  );
  assert.match(
    homeHtml,
    new RegExp(`<link rel="icon" href="${escapedBasePath}favicon\\.svg" type="image/svg\\+xml" />`),
  );
  assert.match(
    homeHtml,
    /<meta property="og:title" content="Zihao \(Jason\) Zhang" \/>/,
  );
  assert.match(
    homeHtml,
    /<meta property="og:description" content="Machine-learning systems and cognitive models tested against harder benchmarks and human data\." \/>/,
  );
  assert.match(homeHtml, /<meta property="og:type" content="website" \/>/);
  assert.match(
    homeHtml,
    /<meta property="og:url" content="https:\/\/tacorav4\.github\.io\/" \/>/,
  );
  assert.match(
    homeHtml,
    /<meta property="og:image" content="https:\/\/tacorav4\.github\.io\/og-card\.png" \/>/,
  );
  assert.match(homeHtml, /<meta property="og:image:width" content="1200" \/>/);
  assert.match(homeHtml, /<meta property="og:image:height" content="630" \/>/);
  assert.match(
    homeHtml,
    /<meta property="og:image:alt" content="Zihao \(Jason\) Zhang: machine-learning systems and cognitive models tested against harder benchmarks and human data\." \/>/,
  );
  assert.match(
    homeHtml,
    /<meta name="twitter:card" content="summary_large_image" \/>/,
  );
  assert.match(
    tonalHtml,
    /<meta property="og:title" content="Tonal Inference Modeling: Zihao \(Jason\) Zhang" \/>/,
  );
  assert.match(
    tonalHtml,
    /<meta property="og:description" content="Retaining twelve pitch classes beat single triads in every paired comparison against continuous listener ratings for Bach's BWV 805\." \/>/,
  );
  assert.match(
    tonalHtml,
    /<meta property="og:url" content="https:\/\/tacorav4\.github\.io\/work\/tonal-inference\/" \/>/,
  );
  assert.match(
    tonalHtml,
    /<meta property="og:image" content="https:\/\/tacorav4\.github\.io\/og-card\.png" \/>/,
  );
  assert.match(tonalHtml, /<meta property="og:image:width" content="1200" \/>/);
  assert.match(tonalHtml, /<meta property="og:image:height" content="630" \/>/);
  assert.match(
    tonalHtml,
    /<meta property="og:image:alt" content="Zihao \(Jason\) Zhang: machine-learning systems and cognitive models tested against harder benchmarks and human data\." \/>/,
  );
  assert.match(
    tonalHtml,
    /<meta name="twitter:card" content="summary_large_image" \/>/,
  );
  assert.match(quickbinHtml, /<title>QuickBin \/ JGI Experience/);
  assert.match(tonalHtml, /<title>Tonal Inference Modeling/);
  assert.match(connectFourHtml, /<title>Connect Four Benchmark Audit/);
  assert.match(astarHtml, /<title>A\* Terrain Pathfinding/);
  assert.match(
    harmonicHtml,
    /<title>Harmonic Surprisal Across Popular Music/,
  );
  assert.match(
    structuredReviewHtml,
    /<title>Structured Review Lab/,
  );

  for (const asset of [
    "favicon.svg",
    "og-card.png",
    "headshot.jpg",
    "astar/path-comparison.svg",
    "connect-four/final-evidence.svg",
    "connect-four/heldout-evidence.svg",
    "connect-four/heldout-evidence-mobile.svg",
    "harmonic/temporal-sensitivity.png",
    "harmonic/surprisal-over-time.png",
    "quickbin/heldout-contamination.png",
    "quickbin/heldout-contamination-mobile.svg",
    "quickbin/heldout-dotplot.svg",
    "quickbin/heldout-dotplot-mobile.svg",
    "quickbin/merge-decision.svg",
    "tonal/bwv805-heatmap.png",
    "tonal/network-architectures.svg",
    "tonal/network-architectures-mobile.svg",
    "tonal/paired-input-agreement.svg",
    "tonal/paired-input-agreement-mobile.svg",
    "tonal/readout-profiles.svg",
    "tonal/readout-profiles-mobile.svg",
    "structured-review/review-flow.svg",
    "structured-review/review-flow-mobile.svg",
    "structured-review/normal-result.png",
    "structured-review/normal-result-mobile.png",
    "structured-review/question-review.png",
    "structured-review/question-review-mobile.png",
    "structured-review/human-review-required.png",
    "structured-review/human-review-required-mobile.png",
  ]) {
    await access(new URL(`../dist/${asset}`, import.meta.url));
  }
});
