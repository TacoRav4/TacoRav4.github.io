import type { CSSProperties } from "react";
import { AudienceLink } from "../../site-chrome";
import { sitePath } from "../../site-path";

function ResponsiveTonalFigure({
  src,
  mobileSrc,
  width,
  height,
  mobileWidth,
  mobileHeight,
  alt,
  caption,
  breakout = false,
}: {
  src: string;
  mobileSrc?: string;
  width: number;
  height: number;
  mobileWidth?: number;
  mobileHeight?: number;
  alt: string;
  caption: string;
  breakout?: boolean;
}) {
  const figureStyle =
    mobileWidth && mobileHeight
      ? ({
          "--case-figure-ratio": `${width} / ${height}`,
          "--case-figure-mobile-ratio": `${mobileWidth} / ${mobileHeight}`,
        } as CSSProperties)
      : undefined;

  return (
    <figure
      className={`case-figure${breakout ? " case-figure-breakout" : ""}${figureStyle ? " case-figure-responsive" : ""}`}
      style={figureStyle}
    >
      <picture>
        {mobileSrc ? (
          <source media="(max-width: 540px)" srcSet={sitePath(mobileSrc)} />
        ) : null}
        <img
          src={sitePath(src)}
          width={width}
          height={height}
          loading="lazy"
          decoding="async"
          alt={alt}
        />
      </picture>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

export default function TonalInferenceCaseStudy() {
  return (
    <main className="page-shell" id="main">
      <article>
        <header className="case-hero">
          <AudienceLink className="back-link" href="/#work">
            ← Back to selected work
          </AudienceLink>
          <p className="eyebrow">
            Case study 02 · Research · Computational music
          </p>
          <h1>Keeping all twelve pitch classes moved the model closer to listeners</h1>
          <div className="case-summary">
            <p>
              Earlier work showed that forcing musical input into single triad
              labels hid tonal evidence before memory could use it. I tested
              that diagnosis directly against continuous human probe-tone ratings
              for Bach&apos;s BWV 805 (Toiviainen &amp; Krumhansl, 2003; data
              provided by Petri Toiviainen). Retaining twelve pitch-class
              strengths outscored triad labels in every paired comparison.
            </p>
            <ul className="meta-list">
              <li>PyTorch · EMA+MLP &amp; Elman SRN</li>
              <li>BWV 805 probe-tone ratings</li>
              <li>Readout comparison</li>
              <li>Controlled seed pairing</li>
            </ul>
          </div>
          <div className="proof case-proof">
            <span>
              paired comparisons: 12/12 original and 6/6 extended favor 12 pitch classes
            </span>
            <span>
              best group mean: r = .751 with training profiles vs .740 static A minor
            </span>
          </div>
        </header>

        <nav className="chapter-row" aria-label="Case-study chapters">
          <ol>
            <li>
              <a href="#question">Research question</a>
            </li>
            <li>
              <a href="#prior-stage">Earlier stage</a>
            </li>
            <li>
              <a href="#direct-test">Direct listener test</a>
            </li>
            <li>
              <a href="#second-reversal">Second reversal</a>
            </li>
            <li>
              <a href="#readout">Readout and references</a>
            </li>
            <li>
              <a href="#boundaries">Boundaries</a>
            </li>
            <li>
              <a href="#attribution-next">Attribution and next step</a>
            </li>
          </ol>
        </nav>

        <div className="case-body">
          <section className="chapter" id="question">
            <p className="eyebrow">01 · Research question</p>
            <h2>What evidence does memory actually receive?</h2>
            <p>
              The earlier MIDI failure shifted the project away from comparing
              memory rules in isolation. If the front end collapses recent music
              into a single triad label, no recurrent unit can recover the pitch
              relationships that label threw away.
            </p>
            <p>
              Testing that claim required human tone-fit judgments rather than
              synthetic key labels alone. The question became whether keeping
              all twelve pitch-class strengths brings both fixed-decay and
              recurrent networks closer to continuous listener ratings.
            </p>
          </section>

          <section className="chapter" id="prior-stage">
            <p className="eyebrow">02 · Earlier synthetic and MIDI stage</p>
            <h2>Synthetic accuracy had already diverged from real MIDI</h2>
            <p>
              In the first stage of the project, an Elman SRN beat a fixed
              exponential-smoothing MLP on synthetic key-labeled sequences
              (0.8101 versus 0.7529 overall accuracy). When those models moved
              to real MIDI excerpts, recurrence changed trajectory smoothness
              without fixing dominant key biases.
            </p>
            <p>
              A 54-condition timestep-gate sensitivity grid showed a Pareto
              tradeoff between minor-mode recovery and stability damage. A
              leading-tone cue recovered strict minor proportions from 0 to
              0.2925 on the Für Elise excerpt and from 0 to 0.4074 on the
              Chopin prelude, while most minor windows stayed unresolved.
            </p>
            <p className="boundary">
              Those earlier accuracy and MIDI figures come from a separate
              prior pipeline. They are not subtracted against or pooled with
              the BWV 805 listener correlations below.
            </p>
          </section>

          <section className="chapter" id="direct-test">
            <p className="eyebrow">03 · Direct test against listeners</p>
            <h2>Twelve pitch classes won all twelve paired comparisons</h2>
            <p>
              Both architectures ran from one shared 0.5-s front end that kept
              0.6 of its prior state, added 0.4 of the new pitch-class vector,
              and zeroed entries below 10% of the frame maximum. One branch
              forced that state into a 24-unit one-hot triad label; the paired
              branch kept all twelve max-normalized pitch-class strengths.
            </p>
            <ResponsiveTonalFigure
              src="/tonal/network-architectures.svg"
              mobileSrc="/tonal/network-architectures-mobile.svg"
              width={900}
              height={390}
              mobileWidth={430}
              mobileHeight={720}
              alt="Architecture comparison between EMA+MLP with fixed 0.8 unit-wise hidden carryover and Elman SRN with learned connections across hidden units."
              caption="Both 48-hidden-unit networks receive either 12 pitch-class strengths or 24 chord units and output softmax probabilities over 24 keys."
            />
            <p>
              Key probabilities were mapped to twelve tone-fit predictions and
              scored across 214 complete 0.8-s intervals against continuous
              probe-tone ratings for J. S. Bach&apos;s Duetto in A minor, BWV
              805 (Toiviainen &amp; Krumhansl, 2003; stimulus and ratings
              provided by Petri Toiviainen). Across natural-minor training
              (Condition A) and raised-seventh training (Condition B), the
              twelve-value input outscored chord input in all 12 original paired
              comparisons, and in all 6 pairs after extended training.
            </p>
            <ResponsiveTonalFigure
              src="/tonal/paired-input-agreement.svg"
              mobileSrc="/tonal/paired-input-agreement-mobile.svg"
              width={920}
              height={420}
              mobileWidth={420}
              mobileHeight={580}
              breakout
              alt="Paired dot plot for Condition A showing twelve-value input outscoring chord input in every seed for EMA+MLP and Elman SRN against BWV 805 listener ratings (Toiviainen & Krumhansl, 2003; data provided by Petri Toiviainen)."
              caption="Condition A listener agreement over 214 BWV 805 intervals using Krumhansl-Kessler profiles (ratings from Toiviainen & Krumhansl, 2003; data provided by Petri Toiviainen)."
            />
          </section>

          <section className="chapter reversal" id="second-reversal">
            <p className="eyebrow">04 · Second reversal</p>
            <h2>The synthetic winner was not the listener winner</h2>
            <p>
              In the listener comparison under Condition A with K-K profiles,
              the simpler EMA+MLP led the Elman SRN. Twelve-value EMA+MLP
              averaged r = .739 across seeds (paired gains +.087, +.089, +.086),
              whereas twelve-value SRN averaged .632 with wide seed spread
              (+.068, +.031, +.165). Generated-test accuracy followed the same
              order for twelve-value inputs (62.5% versus 60.7%).
            </p>
            <p>
              Longer training widened the gap between synthetic fit and listener
              agreement. Extending EMA+MLP training from 12 to 110 epochs raised
              generated-test accuracy from 62.49% to 64.15% while lowering
              listener agreement from .739 to .727. Extending SRN training from
              25 to 100 epochs lowered mean r for both twelve-value input (.632
              to .567) and chord input (.544 to .534), though twelve-value input
              still beat chord input in all three seeds.
            </p>
            <p className="case-takeaway reversal">
              Earlier synthetic accuracy (SRN 0.8101 vs EMA+MLP 0.7529) came
              from an earlier pipeline and data bank. Across stages, the
              direction reversed: learned recurrence no longer outperformed
              fixed decay once evaluated against continuous listener ratings.
            </p>
          </section>

          <section className="chapter" id="readout">
            <p className="eyebrow">05 · Readout and references</p>
            <h2>Key profiles changed agreement without changing network weights</h2>
            <p>
              To test how much the key-to-tone dictionary mattered, I held the
              saved Condition A key probabilities fixed and replaced raw
              Krumhansl-Kessler (1982) profiles with templates averaged from the
              generated training passages. For the primary twelve-value EMA+MLP
              group, mean listener agreement rose from r = .739 to .751, a
              paired gain of .012 from unrounded means (.7393 to .7512). Every
              primary seed and all nine supporting models improved.
            </p>
            <ResponsiveTonalFigure
              src="/tonal/readout-profiles.svg"
              mobileSrc="/tonal/readout-profiles-mobile.svg"
              width={840}
              height={410}
              mobileWidth={420}
              mobileHeight={415}
              alt="Comparison of K-K profiles versus training-derived profiles at identical Condition A key probabilities for primary EMA+MLP seeds, plotted against adapted T&K memory and both static A-minor references."
              caption="Holding key probabilities fixed and switching to training-derived templates raised all three primary seeds, leaving only that group above the .740 static A-minor reference."
            />
            <p>
              Two static A-minor references separate the profile effect from
              dynamic tracking. With K-K profiles, a constant A-minor profile
              scored .681, leaving the primary group ahead by .058. With
              training-derived profiles, the constant A-minor profile reached
              .740; only the primary twelve-value EMA+MLP exceeded that matched
              reference (by .012 from unrounded means), while all nine
              supporting models fell below it.
            </p>
            <div className="case-table-wrap">
              <table className="gate-table score-table">
                <thead>
                  <tr>
                    <th scope="col">Model or reference</th>
                    <th scope="col">Condition A r</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Adapted T&amp;K pitch-class memory (Toiviainen &amp; Krumhansl, 2003)</td>
                    <td>.763</td>
                  </tr>
                  <tr>
                    <td>EMA+MLP, 12 pitch classes (training-derived readout)</td>
                    <td>.751</td>
                  </tr>
                  <tr>
                    <td>Fixed A minor (training-derived profile)</td>
                    <td>.740</td>
                  </tr>
                  <tr>
                    <td>EMA+MLP, 12 pitch classes (K-K readout)</td>
                    <td>.739</td>
                  </tr>
                  <tr>
                    <td>Fixed A minor (K-K profile)</td>
                    <td>.681</td>
                  </tr>
                  <tr>
                    <td>EMA+MLP, chord input (K-K readout)</td>
                    <td>.652</td>
                  </tr>
                  <tr>
                    <td>Elman SRN, 12 pitch classes (K-K readout)</td>
                    <td>.632</td>
                  </tr>
                  <tr>
                    <td>Elman SRN, chord input (K-K readout)</td>
                    <td>.544</td>
                  </tr>
                  <tr>
                    <td>Direct 12-value input (before key estimation)</td>
                    <td>.432</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <ResponsiveTonalFigure
              src="/tonal/bwv805-heatmap.png"
              width={2700}
              height={3180}
              breakout
              alt="Five-panel heatmap of within-interval standardized tone fit over 214 intervals of Bach BWV 805 comparing listener ratings against neural models and static or memory references."
              caption="Relative tone fit over time in BWV 805 for training seed 269 (twelve-value EMA+MLP .737 vs chord .650; adapted memory reference .763). The bottom panel shows Fixed A minor, K-K profile (r = .681). Listener ratings are from Toiviainen & Krumhansl (2003), data provided by Petri Toiviainen."
            />
          </section>

          <section className="chapter" id="boundaries">
            <p className="eyebrow">06 · Boundaries</p>
            <h2>What these results do not establish</h2>
            <div className="boundary-block">
              <ul className="boundary-list">
                <li>
                  The primary twelve-value EMA+MLP exceeded its matched
                  training-derived static A-minor reference by .012 (from
                  unrounded means). A temporal-order control is still needed to
                  separate dynamic tracking from an effective static profile.
                </li>
                <li>
                  Longer training improved fit to single-key synthetic labels
                  while lowering listener agreement, showing that key-label
                  accuracy is an incomplete proxy for tone-fit perception.
                </li>
                <li>
                  All listener evaluations use one Bach piece rated by eight
                  highly trained musicians (Toiviainen &amp; Krumhansl, 2003;
                  data provided by Petri Toiviainen).
                </li>
              </ul>
            </div>
          </section>

          <section className="chapter" id="attribution-next">
            <p className="eyebrow">07 · Attribution and next step</p>
            <h2>Manuscript status and collaboration</h2>
            <p>
              These experiments are reported in a manuscript in preparation:{" "}
              <em>
                Connectionist Modeling of the Perception of Tonality: Input
                Representation and Key Profile
              </em>
              , by Jason Zhang and Ramesh Balasubramaniam.
            </p>
            <dl className="provenance">
              <div>
                <dt>Jason</dt>
                <dd>
                  Designed and executed the modeling comparisons and readout
                  intervention.
                </dd>
              </div>
              <div>
                <dt>Co-author</dt>
                <dd>
                  Ramesh Balasubramaniam reviewed the manuscript.
                </dd>
              </div>
              <div>
                <dt>Listener data</dt>
                <dd>
                  BWV 805 stimulus and continuous probe-tone ratings from
                  Toiviainen &amp; Krumhansl (2003); data provided by Petri
                  Toiviainen.
                </dd>
              </div>
              <div>
                <dt>AI assistance</dt>
                <dd>
                  Claude and Codex supported implementation and numerical
                  cross-checks under author review.
                </dd>
              </div>
            </dl>
            <h3>What would test tracking further</h3>
            <p>
              A temporal-order control would isolate how much of the remaining
              advantage above the .740 static template comes from tracking the
              changing music. Evaluating another piece would test whether the
              input advantage and the profile comparison extend across music.
            </p>
            <AudienceLink
              className="card-link"
              href="/work/harmonic-surprisal/"
            >
              Related project: harmonic surprisal at corpus scale →
            </AudienceLink>
          </section>
        </div>
      </article>
    </main>
  );
}
