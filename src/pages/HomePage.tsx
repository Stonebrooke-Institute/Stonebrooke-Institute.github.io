import React from 'react';
import { CinematicHero } from '../components/CinematicHero';
import { AnimatedFigure } from '../components/AnimatedFigure';

interface HomePageProps {
  onNavigate: (target: string, e?: React.MouseEvent) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <section id="page-home">
      <CinematicHero onNavigate={onNavigate} />

      <section className="statement wrap" id="mission">
        <span className="label">Mission</span>
        <p className="big">
          To make biological discovery trustworthy &mdash; and to use it to design better medicines.
        </p>
        <p className="txt">
          Biology now produces claims faster than it can check them. Stonebrooke is an independent
          research institute that discovers biological states and mechanisms, designs the models and
          datasets that make them usable, and tests both against independent patient cohorts &mdash;
          so what we publish about disease holds up when someone else tests it. We work in the open
          where we can, and publish what fails as carefully as what works.
        </p>
        <p>
          <span className="label next">Where we are going</span>
        </p>
        <ol className="goals">
          <li>
            A virtual cell you can trust: models of cellular response whose limits are measured, not
            assumed.
          </li>
          <li>
            A map of disease states across human cancer: every state we can find, and where it
            transports.
          </li>
          <li>
            Medicines designed from state maps: targets and neoantigens chosen because a state says
            so.
          </li>
          <li>
            A theory of learning in circuit form: connectome-constrained laws that predict plasticity
            across animals.
          </li>
          <li>Clean data for everyone: a public provenance map of the literature&apos;s cohorts.</li>
        </ol>
        <p>
          <span className="label next">How our work is checked</span>
        </p>
        <ul className="checks">
          <li>
            Every claim is pre-registered before it is tested, fixed in a hashed design the analysis
            refuses to run without.
          </li>
          <li>A separate reviewer independently re-derives the numbers from the records.</li>
          <li>
            Bars are never moved after seeing data, and negatives are published with the same care as
            positives.
          </li>
        </ul>
        <p className="note">
          Stonebrooke is an independent research and translation institute running five permanent
          programmes on one shared computational foundation.
        </p>
        <p className="cta">
          <a
            className="button button--solid"
            href="#research"
            onClick={(e) => onNavigate('#research', e)}
          >
            Explore our research
          </a>
          <a className="button" href="#contact" onClick={(e) => onNavigate('#contact', e)}>
            Partner with us
          </a>
        </p>
      </section>

      <div id="research" className="wrap">
        <section className="section">
          <div className="hd">
            <h2>Research Programmes</h2>
            <span className="label">Five permanent programmes</span>
          </div>
          <div className="programme-list">
            <article className="programme">
              <span className="idx">01</span>
              <div className="body">
                <h3 className="name">Biochemistry &amp; Structure</h3>
                <div className="cat">Protein engineering &middot; Bramwell Initiative</div>
              </div>
              <div className="stat">
                <AnimatedFigure value={25} suffix="/27" /><small>vs ConSurf</small>
              </div>
              <p className="note">
                DMS benchmarks where zero-shot structural scoring outperformed ConSurf
              </p>
            </article>
            <article className="programme">
              <span className="idx">02</span>
              <div className="body">
                <h3 className="name">Virtual Cell</h3>
                <div className="cat">Perturbation &amp; circuit modelling &middot; Marloew Initiative</div>
              </div>
              <div className="stat">
                <AnimatedFigure value={0.53} decimals={2} /><small>Reliability ceiling</small>
              </div>
              <p className="note">Measured reliability ceiling for single-cell perturbation transfer</p>
            </article>
            <article className="programme">
              <span className="idx">03</span>
              <div className="body">
                <h3 className="name">Oncology</h3>
                <div className="cat">
                  Tumour states &amp; therapeutic vulnerabilities &middot; Harrowgate Initiative
                </div>
              </div>
              <div className="stat">
                <AnimatedFigure value={2.2} decimals={1} suffix="×" /><small>In-sample vs external</small>
              </div>
              <p className="note">In-sample vs external HR for one published glioma signature</p>
            </article>
            <article className="programme">
              <span className="idx">04</span>
              <div className="body">
                <h3 className="name">Biological Data Infrastructure</h3>
                <div className="cat">
                  Cohort provenance &amp; reference atlases &middot; Calderwick Initiative
                </div>
              </div>
              <div className="stat">
                <AnimatedFigure value={504} /><small>Cohort rows</small>
              </div>
              <p className="note">
                Clinical and molecular cohorts mapped in our deduplicated provenance ledger
              </p>
            </article>
            <article className="programme">
              <span className="idx">05</span>
              <div className="body">
                <h3 className="name">Immunology</h3>
                <div className="cat">
                  Tumour-immune circuits &amp; neoantigen design &middot; Fenmoor Initiative
                </div>
              </div>
              <div className="stat">
                <AnimatedFigure value={1.51} decimals={2} /><small>IMvigor210</small>
              </div>
              <p className="note">
                Checkpoint-inhibitor non-benefit signal in IMvigor210 (p 0.0029; preliminary, control
                inconclusive)
              </p>
            </article>
          </div>
        </section>

        <section className="section">
          <div className="hd">
            <h2>Capabilities</h2>
            <a
              className="textlink"
              href="/capabilities"
              onClick={(e) => onNavigate('/capabilities', e)}
            >
              Full capabilities
            </a>
          </div>
          <p className="intro">
            Every programme is supported by shared technical infrastructure designed to move
            discoveries from hypothesis to experimental validation without false positives.
          </p>
          <div className="cap-grid">
            <div className="cap">
              <span className="idx">01</span>
              <h3>Target &amp; antigen discovery</h3>
              <p>
                Single-cell transcriptomics, structural modelling and clinical survival data
                integrated to identify state-specific oncology targets and calibrated neoantigen
                candidates.
              </p>
            </div>
            <div className="cap">
              <span className="idx">02</span>
              <h3>Out-of-sample clinical validation</h3>
              <p>
                Pre-registered before analysis, then tested against the deduplicated cohort ledger
                for true generalisation across independent populations.
              </p>
            </div>
            <div className="cap">
              <span className="idx">03</span>
              <h3>Full-stack biological modelling</h3>
              <p>
                Sequence-level variant effects linked to pathway circuits, perturbation responses and
                patient outcomes.
              </p>
            </div>
            <div className="cap">
              <span className="idx">04</span>
              <h3>Calibrated data assets</h3>
              <p>
                Clean reference datasets and synthetic single-cell benchmarks engineered to train and
                stress-test biological foundation models.
              </p>
            </div>
            <div className="cap">
              <span className="idx">05</span>
              <h3>Programme-level rigour</h3>
              <p>
                Every claim carries a frozen design, an independent audit, and its explicit limits -
                negatives are recorded, not hidden.
              </p>
            </div>
            <div className="cap">
              <span className="idx">06</span>
              <h3>Open, reproducible code</h3>
              <p>Code, manifests and machine-readable results accompany the publications.</p>
            </div>
          </div>
        </section>

        <section className="section" id="publications">
          <div className="hd">
            <h2>Publications</h2>
            <a className="textlink" href="/preprints" onClick={(e) => onNavigate('/preprints', e)}>
              All preprints
            </a>
          </div>
          <div className="record-list">
            <article className="record">
              <span className="id">ES-002</span>
              <h3>
                <a href="/preprints/ES-002/ES_002.pdf" target="_blank" rel="noreferrer">
                  Ewing sarcoma transcriptional states are continuous, near-independent axes rather
                  than fixed subclones
                </a>{' '}
                <span className="filetag">PDF</span>
              </h3>
              <div className="meta">
                <span>Ewing sarcoma &middot; 2026</span>
                <a href="https://arxiv.org/abs/2612.19117" target="_blank" rel="noreferrer">
                  arXiv:2612.19117
                </a>
              </div>
            </article>
            <article className="record">
              <span className="id">ES-004</span>
              <h3>
                <a href="/preprints/ES-004/ES_004.pdf" target="_blank" rel="noreferrer">
                  Transcriptional state and the expression of candidate surface antigens in Ewing
                  sarcoma
                </a>{' '}
                <span className="filetag">PDF</span>
              </h3>
              <div className="meta">
                <span>Ewing sarcoma &middot; 2026</span>
                <span>Preprint</span>
              </div>
            </article>
            <article className="record">
              <span className="id">ES-007</span>
              <h3>
                <a href="/preprints/ES-007/ES_007.pdf" target="_blank" rel="noreferrer">
                  An exploration of JAK1/STAT6/GAS6/TAM expression module associated with relative
                  doxorubicin resistance in Ewing sarcoma cell lines
                </a>{' '}
                <span className="filetag">PDF</span>
              </h3>
              <div className="meta">
                <span>Ewing sarcoma &middot; 2026</span>
                <span>Preprint</span>
              </div>
            </article>
          </div>
        </section>
      </div>

      <section className="band" id="partnerships">
        <div className="wrap">
          <div className="label">Translation &amp; Partnerships</div>
          <p className="big">Advancing science into the clinic and the lab.</p>
          <p className="blurb">
            Stonebrooke pairs internal research programmes with collaborations across biotechnology,
            pharmaceuticals and academic medicine.
          </p>
          <div className="nums">
            <div className="num">
              <h3>Therapeutic &amp; target co-development</h3>
              <p>
                With wet laboratories and biopharma teams to validate high-conviction oncology
                targets, state-dependent vulnerabilities and engineered neoantigen candidates.
              </p>
            </div>
            <div className="num">
              <h3>Data &amp; benchmark licensing</h3>
              <p>
                Deduplicated clinical cohorts, provenance maps and calibrated synthetic datasets for
                organizations developing biological AI models.
              </p>
            </div>
            <div className="num">
              <h3>Independent diligence &amp; evaluation</h3>
              <p>
                Pre-registered, out-of-sample evaluations for R&amp;D teams and life-sciences
                investors assessing biomarkers, perturbation models and target-discovery platforms.
              </p>
            </div>
            <div className="num">
              <h3>Institute</h3>
              <p>
                Independent research and translation institute founded in 2026, focused on
                long-horizon questions in molecular design, cellular modelling and human disease.
              </p>
            </div>
          </div>
          <a
            className="link"
            href="/translation"
            onClick={(e) => onNavigate('/translation', e)}
          >
            Work with us
          </a>
        </div>
      </section>

      <section className="contact wrap" id="contact">
        <h2>Connecting with us</h2>
        <p className="intro">
          Collaborations, licensing and independent evaluations all start with an email to the right
          desk.
        </p>
        <div className="contact-grid">
          <div className="contact-card">
            <span className="label">Therapeutic &amp; wet-lab collaborations</span>
            <a className="email" href="mailto:research@stonebrookeinstitute.org">
              research@stonebrookeinstitute.org
            </a>
          </div>
          <div className="contact-card">
            <span className="label">Data licensing &amp; partnerships</span>
            <a className="email" href="mailto:partnerships@stonebrookeinstitute.org">
              partnerships@stonebrookeinstitute.org
            </a>
          </div>
          <div className="contact-card">
            <span className="label">Open repositories</span>
            <a
              className="email"
              href="https://github.com/Stonebrooke-Institute"
              target="_blank"
              rel="noreferrer"
            >
              github.com/Stonebrooke-Institute
            </a>
            <p>Code, manifests and machine-readable results.</p>
          </div>
        </div>
      </section>
    </section>
  );
}
