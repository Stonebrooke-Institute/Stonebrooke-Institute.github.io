import React from 'react';

interface PageProps {
  onNavigate: (target: string, e?: React.MouseEvent) => void;
}

export function ProgrammesPage() {
  return (
    <section id="page-programmes">
      <div className="wrap subpage">
        <div className="page-head">
          <h1>Programmes</h1>
          <p className="lede">Five Initiatives, one shared foundation.</p>
        </div>

        <div className="prose">
          <p>
            Each Initiative has a scientific question, a public record, and an explicit list of what
            it has not yet answered. Names come from the house register; the work is what matters.
          </p>
          <article className="programme-entry">
            <h2>Bramwell &middot; Protein &amp; Structure</h2>
            <dl className="facts">
              <dt>Question</dt>
              <dd>
                How do sequence, structure and dynamics explain what a variant does to a protein?
              </dd>
              <dt>Built</dt>
              <dd>
                ESM2-650M zero-shot transport tested on 30 proteins (26 transports, ConSurf beaten on
                25 of 27 tested); a calibrated variant atlas (2 of 5 genes calibrated with the
                anchor); structural axes where burial predicts stability/abundance and distance
                predicts activity; a 3D missense-hotspot census; pocket and allosteric coordinates
                tested and mostly rejected.
              </dd>
              <dt>Open</dt>
              <dd>
                The axes are decodable from ESM but not causally used by it; calibration does not
                yet transport across genes.
              </dd>
            </dl>
          </article>
          <article className="programme-entry">
            <h2>Marloew &middot; Virtual Cell</h2>
            <dl className="facts">
              <dt>Question</dt>
              <dd>When is a perturbation model&apos;s claim actually trustworthy?</dd>
              <dt>Built</dt>
              <dd>
                The T5/T6 benchmark on real perturbation data; a measured matching-tolerance
                envelope; a split-half reliability ceiling near 0.53; a donor-confound rule; FlyMB
                and CROSS-WORM circuit benchmarks with a cross-substrate dose-transfer law;
                SYNTHEBENCH&apos;s frozen design.
              </dd>
              <dt>Open</dt>
              <dd>
                The variance leg is not distinct from the mean leg; connectome models do not explain
                worm ablation behaviour.
              </dd>
            </dl>
          </article>
          <article className="programme-entry">
            <h2>Harrowgate &middot; Cancer &amp; Disease States</h2>
            <dl className="facts">
              <dt>Question</dt>
              <dd>
                Which transcriptional states are real, where do they transport, and what do they
                predict?
              </dd>
              <dt>Built</dt>
              <dd>
                STAD-H1 (three-cohort gastric state), CLL/FL/LUSC/MB state programmes with external
                tests, a trial-metadata line, and a transport record that names its failures.
              </dd>
              <dt>Open</dt>
              <dd>
                Stage-adjusted multi-cohort validation, and the causal test for the gastric state (a
                partner experiment).
              </dd>
            </dl>
          </article>
          <article className="programme-entry">
            <h2>Calderwick &middot; Data &amp; Provenance</h2>
            <dl className="facts">
              <dt>Question</dt>
              <dd>
                What public data exists, who is it really from, and which &ldquo;independent&rdquo;
                validations are the same patients?
              </dd>
              <dt>Built</dt>
              <dd>
                The 504-row cohort ledger with independence annotations; archive rotations across
                GEO, PRIDE, cBioPortal, EGA, CNCB/CNGB, atlases and BioStudies; metadata recovery
                (0.9994 of omitted phenotype cells); the legacy cDNA census (35 cohorts new to the
                ledger); retrieval for every other Initiative.
              </dd>
              <dt>Open</dt>
              <dd>
                A typed evidence graph, accession-identity drift, and the published reuse census.
              </dd>
            </dl>
          </article>
          <article className="programme-entry">
            <h2>Fenmoor &middot; Immunology</h2>
            <dl className="facts">
              <dt>Question</dt>
              <dd>
                Which tumour-immune states exist, what do they answer to, and do they predict
                therapy?
              </dd>
              <dt>Built</dt>
              <dd>
                A supported TGFB1 ligand-receptor circuit in gastric T/NK cells; the STAD-H1 state
                predicting TGFBR1-inhibitor sensitivity in gastric lines (compound-specific, not
                class-level); a subset-resolved state map; checkpoint blockade tested in IMvigor210
                (response predicted, control inconclusive).
              </dd>
              <dt>Open</dt>
              <dd>
                The causal test (a partner experiment), spatial resolution, and independent
                drug-response cohorts.
              </dd>
            </dl>
          </article>
        </div>
      </div>
    </section>
  );
}

export function PreprintsPage({ onNavigate }: PageProps) {
  return (
    <section id="page-preprints">
      <div className="wrap subpage">
        <div className="page-head">
          <h1>Publications</h1>
          <p className="lede">
            Every circulated manuscript is listed here; preprints are the only public form so far.
            Each entry links its PDF, LaTeX source and data where available.
          </p>
        </div>

        <div className="prose">
          <div className="statline">
            <span>
              <b>3</b> manuscripts
            </span>
            <span>
              <b>3</b> Ewing sarcoma
            </span>
          </div>
          <div className="record-list index-section">
            <article className="record">
              <span className="id">ES-002</span>
              <h2>
                <a href="/preprints/ES-002/ES_002.pdf" target="_blank" rel="noreferrer">
                  Ewing sarcoma transcriptional states are continuous, near-independent axes rather
                  than fixed subclones
                </a>{' '}
                <span className="filetag">PDF</span>
              </h2>
              <div className="meta">
                <span>Ewing sarcoma &middot; 2026</span>
                <span>
                  <a href="https://arxiv.org/abs/2612.19117" target="_blank" rel="noreferrer">
                    arXiv:2612.19117
                  </a>{' '}
                  &middot;{' '}
                  <a href="/preprints/ES-002/ES_002.zip" download>
                    LaTeX source (zip)
                  </a>{' '}
                  &middot;{' '}
                  <a
                    href="/data/ewing-es002"
                    onClick={(e) => onNavigate('/data/ewing-es002', e)}
                  >
                    Data
                  </a>
                </span>
              </div>
            </article>
            <article className="record">
              <span className="id">ES-004</span>
              <h2>
                <a
                  href="/preprints/ES-004/ES_004.pdf"
                  target="_blank"
                  rel="noreferrer"
                >
                  Transcriptional state and the expression of candidate surface antigens in Ewing
                  sarcoma
                </a>{' '}
                <span className="filetag">PDF</span>
              </h2>
              <div className="meta">
                <span>Ewing sarcoma &middot; 2026 &middot; Preprint</span>
                <span>
                  <a href="/preprints/ES-004/preprint-ES-004.tex" download>
                    LaTeX source
                  </a>{' '}
                  &middot;{' '}
                  <a
                    href="/data/ewing-es004"
                    onClick={(e) => onNavigate('/data/ewing-es004', e)}
                  >
                    Data
                  </a>{' '}
                  &middot;{' '}
                  <a
                    href="/code/ewing-es004"
                    onClick={(e) => onNavigate('/code/ewing-es004', e)}
                  >
                    Code
                  </a>
                </span>
              </div>
            </article>
            <article className="record">
              <span className="id">ES-007</span>
              <h2>
                <a href="/preprints/ES-007/ES_007.pdf" target="_blank" rel="noreferrer">
                  An exploration of JAK1/STAT6/GAS6/TAM expression module associated with relative
                  doxorubicin resistance in Ewing sarcoma cell lines
                </a>{' '}
                <span className="filetag">PDF</span>
              </h2>
              <div className="meta">
                <span>Ewing sarcoma &middot; 2026 &middot; Preprint</span>
                <span>
                  <a href="/preprints/ES-007/preprint-ES-007.tex" download>
                    LaTeX source
                  </a>
                </span>
              </div>
            </article>
          </div>
          <p className="index-section">
            The full internal catalogue (48 manuscripts) is held by the institute.
          </p>
        </div>
      </div>
    </section>
  );
}

export function DataPage({ onNavigate }: PageProps) {
  return (
    <section id="page-data">
      <div className="wrap subpage">
        <div className="page-head">
          <h1>Data</h1>
          <p className="lede">
            Cleaned, de-identified data and machine-readable results that accompany our preprints.
            All input data are public (GEO); no controlled-access or patient-level data are
            included.
          </p>
        </div>

        <div className="prose">
          <div className="statline">
            <span>
              <b>2</b> datasets
            </span>
            <span>
              <b>2</b> Ewing sarcoma
            </span>
          </div>
          <div className="record-list index-section">
            <article className="record">
              <span className="id">ES-002</span>
              <h2>
                <a
                  href="/data/ewing-es002"
                  onClick={(e) => onNavigate('/data/ewing-es002', e)}
                >
                  Ewing sarcoma ES-002 &mdash; machine-readable results
                </a>
              </h2>
              <div className="meta">
                <span>Ewing sarcoma &middot; continuous transcriptional states</span>
                <span>
                  <a
                    href="/data/ewing-es002"
                    onClick={(e) => onNavigate('/data/ewing-es002', e)}
                  >
                    Record &amp; manifest
                  </a>
                </span>
              </div>
            </article>
            <article className="record">
              <span className="id">ES-004</span>
              <h2>
                <a
                  href="/data/ewing-es004"
                  onClick={(e) => onNavigate('/data/ewing-es004', e)}
                >
                  Ewing sarcoma ES-004 &mdash; machine-readable results and final-run bundle
                </a>
              </h2>
              <div className="meta">
                <span>Ewing sarcoma &middot; state-resolved surface antigens</span>
                <span>
                  <a
                    href="/data/ewing-es004"
                    onClick={(e) => onNavigate('/data/ewing-es004', e)}
                  >
                    Record &amp; manifest
                  </a>
                </span>
              </div>
            </article>
          </div>
          <h2>Provenance</h2>
          <ul>
            <li>Each bundle documents its own inputs, code commit and analysis plan on its page above.</li>
            <li>
              All input data are public (NCBI Gene Expression Omnibus); no controlled-access or
              patient-level data are included.
            </li>
            <li>No new data were generated.</li>
          </ul>
          <h2>Reuse</h2>
          <p>
            Provided as-is for reproducibility. Cite the associated preprint and the original GEO
            series when reusing.
          </p>
        </div>
      </div>
    </section>
  );
}

export function CapabilitiesPage({ onNavigate }: PageProps) {
  return (
    <section id="page-capabilities">
      <div className="wrap subpage">
        <div className="page-head">
          <h1>Capabilities</h1>
          <p className="lede">What we can do, what we cannot, and what we do about it.</p>
        </div>

        <div className="prose">
          <h2>What we can do</h2>
          <ul>
            <li>
              <strong>Variant-effect modelling against measured truth</strong> &mdash; zero-shot
              protein-language-model scoring calibrated on deep mutational scans, with
              structure-guided axes (burial, distance, pockets, allostery).
            </li>
            <li>
              <strong>Disease-state discovery and transport</strong> &mdash; derive a state in one
              cohort, test it in independent ones, and report where it stops holding.
            </li>
            <li>
              <strong>Perturbation-model evaluation</strong> &mdash; distributional matching
              diagnostics, reliability ceilings, donor-structure rules, and benchmark construction.
            </li>
            <li>
              <strong>Connectome-constrained circuit modelling</strong> &mdash; dopamine-plasticity
              laws tested across substrates in <em>Drosophila</em> and <em>C. elegans</em>.
            </li>
            <li>
              <strong>Synthetic data with known ground truth</strong> &mdash; generators calibrated
              on real data and graded by whether unmodified pipelines recover planted findings.
            </li>
            <li>
              <strong>Archive mining and provenance</strong> &mdash; cohort registration,
              independence mapping, metadata recovery, and retrieval for the rest of the institute.
            </li>
          </ul>
          <h2>What we cannot do yet</h2>
          <ul>
            <li>
              <strong>Wet-lab work</strong> &mdash; no synthesis, no assays, no animal models.
              Designs wait on partners.
            </li>
            <li>
              <strong>Prospective patient recruitment or clinical-trial operation.</strong>
            </li>
            <li>
              <strong>Proprietary clinical data or sequencing networks.</strong>
            </li>
            <li>
              <strong>Large-scale model training</strong> &mdash; the compute is one workstation,
              and our work is sized to it.
            </li>
            <li>
              <strong>Regulatory or diagnostic claims</strong> &mdash; nothing we publish is
              medical advice or a clinical claim.
            </li>
          </ul>
          <h2>How we handle the limits</h2>
          <p>
            Each limit is labelled, never hidden: a data gate on every hypothesis, an explicit
            minimum detectable effect on every negative, and a partner route in{' '}
            <a href="/translation" onClick={(e) => onNavigate('/translation', e)}>
              Translation
            </a>{' '}
            when an experiment is the only way forward.
          </p>
        </div>
      </div>
    </section>
  );
}

export function BenchmarksPage() {
  return (
    <section id="page-benchmarks">
      <div className="wrap subpage">
        <div className="page-head">
          <h1>Benchmarks &amp; Audits</h1>
          <p className="lede">The yardsticks we build, and what they have said so far.</p>
        </div>

        <div className="prose">
          <h2>Pairing tolerance for single-cell comparisons</h2>
          <p>
            The envelope within which a perturbation-model comparison remains meaningful - library
            depth, zero-inflation and batch mismatch measured on real data. It conditions every
            biology reading we make from a matched comparison, and it is the base of our licence
            table.
          </p>
          <h2>The reliability ceiling</h2>
          <p>
            Split-half reliability of perturbation transfer is about <span className="mono">0.53</span>{' '}
            (mean response) and <span className="mono">0.46</span> (variance) on the data we hold.
            A benchmark reporting more than the ceiling on comparable data is measuring something
            else - usually leakage.
          </p>
          <h2>The cohort independence map</h2>
          <p>
            504 clinical and molecular cohort rows annotated for role, reuse and independence, with
            evidence. It separates a true external validation from the same patients under another
            accession.
          </p>
          <h2>SYNTHEBENCH</h2>
          <p>
            A truth-anchored benchmark for synthetic single-cell data: which generator is safe for
            which downstream claim. Design frozen; the licence table is the deliverable.
          </p>
          <h2>Connectome circuits (FlyMB, CROSS-WORM)</h2>
          <p>
            Pre-registered circuit benchmarks in <em>Drosophila</em> and <em>C. elegans</em>, with a
            measured dose-transfer law across substrates and published failures where the model does
            not predict behaviour.
          </p>
          <h2>Availability</h2>
          <p>
            Benchmark definitions and preprints are open; records, licence tables and evaluation runs
            are available under partnership (
            <a href="mailto:partnerships@stonebrookeinstitute.org">
              partnerships@stonebrookeinstitute.org
            </a>
            ). Nothing here is a clinical or diagnostic claim.
          </p>
        </div>
      </div>
    </section>
  );
}

export function RoadmapPage({ onNavigate }: PageProps) {
  return (
    <section id="page-roadmap">
      <div className="wrap subpage">
        <div className="page-head">
          <h1>Open Problems &amp; Roadmap</h1>
          <p className="lede">
            These are the questions we are actively trying to answer, stated as precisely as we can
            - and for each, the specific thing that would unblock progress.
          </p>
        </div>

        <div className="prose">
          <nav className="roadmap-nav" aria-label="On this page">
            <a href="#cancer-states" onClick={(e) => onNavigate('#cancer-states', e)}>
              Cancer states
            </a>
            <a
              href="#structural-biochemistry"
              onClick={(e) => onNavigate('#structural-biochemistry', e)}
            >
              Structural biochemistry
            </a>
            <a href="#synthetic-data" onClick={(e) => onNavigate('#synthetic-data', e)}>
              Synthetic data
            </a>
            <a href="#bottlenecks" onClick={(e) => onNavigate('#bottlenecks', e)}>
              Bottlenecks
            </a>
            <a href="#roadmap-contact" onClick={(e) => onNavigate('#roadmap-contact', e)}>
              Contact
            </a>
          </nav>
          <div className="callout">
            <h2>Find a gap you could fill</h2>
            <p>
              If you can supply a cohort, an assay, an annotation, or compute, this page is the
              fastest way to find the exact gap you could fill. Most decisive experiments below are
              already designed and frozen; they wait on partners, data or compute, not on us.
            </p>
          </div>
          <div className="topic" id="cancer-states">
            <h2>Cancer states: from association to mechanism</h2>
            <div className="tags">
              <span className="tag tag--live">Active</span>
              <span className="tag">Validation</span>
              <span className="tag">Partner-gated in places</span>
            </div>
            <div className="q">
              <h3>What drives the medulloblastoma dissemination state?</h3>
              <p>
                A frozen 192-gene score (MB-H1) has qualified external survival support. The open
                problem is causal: which cell state or upstream driver produces it?
              </p>
              <p className="unblock">
                <span>Unblocked by</span>a partner cohort with &ge;260 events and single-cell or
                spatial resolution (MB-EXP-1 design ready).
              </p>
            </div>
            <div className="q">
              <h3>Is the gastric CD8/TGFB1 state causal, and is it druggable via TGFBR1?</h3>
              <p>
                The state survives external transport and T/NK-content adjustment. The decisive test
                is designed - donor-paired TGFBR1 blockade in primary gastric T/NK or organoid
                co-culture (STAD-EXP-2, &ge;16 evaluable donors).
              </p>
              <p className="unblock">
                <span>Unblocked by</span>a partner wet lab.
              </p>
            </div>
            <div className="q">
              <h3>Does the Ewing adaptive-resistance program transport?</h3>
              <p>
                Protective in the discovery cohort (EFS HR 0.539), directionally consistent but
                underpowered in independent cohorts (85 patients, 34 events).
              </p>
              <p className="unblock">
                <span>Unblocked by</span>an annotated independent Ewing cohort.
              </p>
            </div>
            <div className="q">
              <h3>Peripheral T-cell lymphoma annotation</h3>
              <p>A 98-event cohort exists publicly without per-sample subtype or IPI.</p>
              <p className="unblock">
                <span>Unblocked by</span>the custodian releasing those annotations.
              </p>
            </div>
          </div>
          <div className="topic" id="structural-biochemistry">
            <h2>Structural biochemistry: variant to structure to rescue</h2>
            <div className="tags">
              <span className="tag tag--live">Active</span>
              <span className="tag">In-house</span>
            </div>
            <div className="q">
              <h3>Does compound rescue of arylsulfatase A depend on variant class?</h3>
              <p>
                We have classified 263 variants by measured stability and activity (47
                stable-but-dead among them) and frozen a four-arm, native-3&prime;UTR partner
                experiment (L9-EXP-1 pilot &rarr; EXP-2). A structure-based rule predicts activity
                from active-site distance and stability from burial.
              </p>
              <p className="unblock">
                <span>Unblocked by</span>an assay partner running the pilot.
              </p>
            </div>
            <div className="q">
              <h3>Where does AlphaFold confidently disagree with experiment?</h3>
              <p>
                Across our portfolios (the two-state protein TGM2, the agonist-bound receptor
                TBXA2R, FLI1&apos;s ETS domain, the Fields sickle-cell complexes),
                confident-but-discordant regions are candidate functional conformations and cryptic
                pockets.
              </p>
              <p className="unblock">
                <span>Unblocked by</span>nothing - this atlas runs in-house.
              </p>
            </div>
            <div className="q">
              <h3>Where exactly does backbone tracing break in a cryo-EM map?</h3>
              <p>
                With resolution and noise graded independently on synthetic ground truth (SD-004),
                the output is a phase-boundary curve in the (resolution, SNR) plane and the
                mechanism that predicts it residue by residue.
              </p>
              <p className="unblock">
                <span>Unblocked by</span>nothing - runs on our own GPU.
              </p>
            </div>
          </div>
          <div className="topic" id="synthetic-data">
            <h2>Synthetic data with known ground truth</h2>
            <div className="tags">
              <span className="tag tag--live">Active</span>
              <span className="tag">Open for collaborators</span>
            </div>
            <div className="q">
              <h3>Can generators be trusted?</h3>
              <p>
                We build synthetic single-cell, proteogenomic, cohort, and cryo-EM datasets, and
                grade each by whether a frozen, unmodified pipeline recovers known findings in
                held-out real data.
              </p>
              <p className="unblock">
                <span>Unblocked by</span>collaborators willing to run their frozen pipelines against
                our generators.
              </p>
            </div>
          </div>
          <div className="topic" id="bottlenecks">
            <h2>The bottlenecks, stated plainly</h2>
            <ul>
              <li>
                <strong>Partner cohorts and wet labs.</strong> Several decisive experiments are
                designed and frozen; they wait on partners, not on us.
              </li>
              <li>
                <strong>Annotations.</strong> Public cohorts missing subtype/IPI-style fields cap
                entire portfolios at 98 events or fewer.
              </li>
              <li>
                <strong>Compute.</strong> One GPU node. The synthetic-data and structure programs
                are sized to it; larger questions wait on sponsors.
              </li>
            </ul>
          </div>
          <div className="topic" id="roadmap-contact">
            <h2>Contact</h2>
            <p>
              <a href="mailto:research@stonebrookeinstitute.org">research@stonebrookeinstitute.org</a>{' '}
              - especially if you hold a cohort, an assay, an annotation, or compute that matches a
              gap above.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
