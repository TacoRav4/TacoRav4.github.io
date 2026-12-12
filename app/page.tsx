import AudienceProjectGrid from "./audience-project-grid";

export default function Home() {
  return (
    <main className="page-shell" id="main">
      <AudienceProjectGrid />

      <section className="section" aria-labelledby="thread-title">
        <div className="section-heading">
          <h2 id="thread-title">One research thread</h2>
          <p>
            The two music projects ask how statistical structure becomes
            expectation. They also ask how representation and evidence reshape
            the explanation.
          </p>
        </div>
        <div className="thread">
          <article>
            <p className="eyebrow">Corpus scale</p>
            <h3>Harmonic surprisal</h3>
            <p>How chord statistics drift across a century of songs.</p>
          </article>
          <span className="thread-link" aria-hidden="true">
            trace →
          </span>
          <article>
            <p className="eyebrow">Moment-to-moment</p>
            <h3>Tonal inference</h3>
            <p>
              How input representation and key profiles affect agreement with
              continuous listener ratings.
            </p>
          </article>
        </div>
      </section>

      <section
        className="section"
        id="approach"
        aria-labelledby="approach-title"
      >
        <div className="section-heading">
          <h2 id="approach-title">How I work</h2>
          <p>
            The method matters more than the tool list. Each step leaves
            something another person can check.
          </p>
        </div>
        <div className="method-grid">
          <article>
            <p className="section-number">01</p>
            <h3>Frame</h3>
            <p>Define the comparison and its evidence universe.</p>
          </article>
          <article>
            <p className="section-number">02</p>
            <h3>Build</h3>
            <p>Create a reproducible system and explicit contracts.</p>
          </article>
          <article>
            <p className="section-number">03</p>
            <h3>Stress</h3>
            <p>Push the result somewhere harder and watch what breaks.</p>
          </article>
          <article>
            <p className="section-number">04</p>
            <h3>Revise</h3>
            <p>Narrow the claim and explain what changed.</p>
          </article>
        </div>
      </section>

      <section className="section" aria-labelledby="skills-title">
        <div className="section-heading">
          <h2 id="skills-title">Demonstrated skills</h2>
          <p>Grouped by where they were used, not presented as a logo cloud.</p>
        </div>
        <div className="skill-grid">
          <article>
            <h3>Scientific ML</h3>
            <ul className="skill-list">
              <li>PyTorch and recurrent models</li>
              <li>Held-out evaluation</li>
              <li>Benchmark design</li>
              <li>Model–listener comparison (probe-tone ratings)</li>
            </ul>
          </article>
          <article>
            <h3>Data and statistics</h3>
            <ul className="skill-list">
              <li>Python and Pandas</li>
              <li>R</li>
              <li>Regression and ANOVA</li>
              <li>Markov models</li>
            </ul>
          </article>
          <article>
            <h3>Scientific systems</h3>
            <ul className="skill-list">
              <li>Java</li>
              <li>Bash and Linux</li>
              <li>Git and Slurm/HPC</li>
              <li>Integration testing</li>
            </ul>
          </article>
          <article>
            <h3>Bioinformatics</h3>
            <ul className="skill-list">
              <li>BBTools/QuickBin and minimap2</li>
              <li>FASTA/SAM/TSV validation</li>
              <li>Synthetic-genome benchmarks</li>
            </ul>
          </article>
          <article>
            <h3>Research infrastructure</h3>
            <ul className="skill-list">
              <li>HTML/JavaScript</li>
              <li>Django ORM</li>
              <li>Behavioral-study workflows</li>
            </ul>
          </article>
        </div>
      </section>

      <section className="section" id="writing" aria-labelledby="writing-title">
        <div className="section-heading">
          <h2 id="writing-title">Writing and talks</h2>
          <p>
            Research manuscripts and presentations behind the modeling work.
          </p>
        </div>
        <dl className="provenance writing-list">
          <div>
            <dt>Manuscript in preparation</dt>
            <dd>
              <em>
                Connectionist Modeling of the Perception of Tonality: Input
                Representation and Key Profile
              </em>
              . Jason Zhang and Ramesh Balasubramaniam.
            </dd>
          </div>
          <div>
            <dt>Poster · Oct 26, 2026</dt>
            <dd>
              Preliminary BWV 805 model–listener comparison presented at UC
              Merced&apos;s CIS poster session (ratings from Toiviainen &amp;
              Krumhansl, 2003; data provided by Petri Toiviainen).
            </dd>
          </div>
          <div>
            <dt>Course paper · May 15, 2026</dt>
            <dd>
              <em>
                Emergent Tonal Inference: Bridging Triadic Models and Melodic
                Reality
              </em>
              . COGS 202 paper that motivated the later recurrent and listener
              comparisons.
            </dd>
          </div>
        </dl>
      </section>

      <section
        className="section"
        id="background"
        aria-labelledby="background-title"
      >
        <div className="section-heading">
          <h2 id="background-title">Experience and education</h2>
          <p>Degrees and research appointments in chronological order.</p>
        </div>
        <table className="timeline-list">
          <tbody>
            <tr>
              <th scope="row">Aug 2026</th>
              <td>M.S. in Cognitive and Information Sciences, UC Merced</td>
            </tr>
            <tr>
              <th scope="row">May–Jul 2026</th>
              <td>
                Affiliate Intern, Machine Learning and Metagenomics, Joint
                Genome Institute, Lawrence Berkeley National Laboratory
              </td>
            </tr>
            <tr>
              <th scope="row">Jun 2025</th>
              <td>
                B.S. in Cognitive Science (Computational emphasis), UC Davis
              </td>
            </tr>
            <tr>
              <th scope="row">Jun 2024–Jun 2025</th>
              <td>Volunteer Research Assistant, Janata Lab, UC Davis</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section className="section" id="about" aria-labelledby="about-title">
        <div className="section-heading">
          <h2 id="about-title">About</h2>
          <p>
            I hold an M.S. in Cognitive and Information Sciences from UC Merced
            (2026). Most of my work starts the same way: a model looks better
            than the thing it replaced, and I want to know whether that survives
            a harder test. At the Joint Genome Institute I retrained
            QuickBin&apos;s terminal network for PacBio data and built the
            leakage-safe evaluation around it. Contamination fell on genomes
            the training had never seen; an external benchmark then exposed a
            recovery tradeoff, which became the next round of questions. My
            music-cognition research asks how statistical structure turns into
            expectation. After a synthetic sequence win and a real-MIDI
            representation bottleneck, I tested those models directly against
            continuous human listener ratings. I would rather narrow a claim
            than defend one the data has outgrown.
          </p>
        </div>
      </section>
    </main>
  );
}
