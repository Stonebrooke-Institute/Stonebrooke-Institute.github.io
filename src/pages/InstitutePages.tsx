import React from 'react';
import { FaqItem } from '../components/FaqItem';
import { InteractiveAtlas } from '../components/InteractiveAtlas';

interface PageProps {
  onNavigate: (target: string, e?: React.MouseEvent) => void;
}

export function InstitutePage() {
  return (
    <section id="page-institute">
      <div className="wrap subpage">
        <div className="page-head">
          <h1>Institute</h1>
          <p className="lede">
            Stonebrooke is an independent research and translation institute for computational
            biology, founded in 2026 and based in the United States.
          </p>
        </div>

        <div className="prose">
          <p>
            We work on long-horizon questions in molecular design, cellular modelling and human
            disease: finding biological states and mechanisms, designing the models and datasets that
            make them usable, and testing both against independent patient cohorts.
          </p>
          <p>
            Our aim is to make biological discovery trustworthy - and to use it to design better
            medicines. Modern biology produces claims faster than it can check them; we exist to
            close that gap.
          </p>
          <h2>Our model</h2>
          <p>
            Five permanent research programmes run on one shared computational foundation, with a
            commercial department that turns finished work into data products, evaluations and
            partnerships. Data retrieval, provenance and independence tracking are shared institute
            functions, so no programme has to trust a cohort it did not check.
          </p>
          <h2>How our work is checked</h2>
          <ul className="checks">
            <li>
              Every claim is pre-registered before it is tested, fixed in a hashed design the
              analysis refuses to run without.
            </li>
            <li>
              A separate reviewer independently re-derives the numbers from the committed records.
            </li>
            <li>Bars are never moved after seeing data.</li>
            <li>
              Negatives are published with the same care as positives, and every result carries its
              explicit limits.
            </li>
          </ul>
          <h2>Leadership</h2>
          <p>
            Stonebrooke is founded and led by its director, with collaborators and advisors engaged
            programme by programme. We are small by design and say so.
          </p>
          <h2>Contact</h2>
          <div className="contact-lines">
            <p>
              <span className="label">Research and wet-lab collaborations</span>
              <a href="mailto:research@stonebrookeinstitute.org">
                research@stonebrookeinstitute.org
              </a>
            </p>
            <p>
              <span className="label">Data licensing and partnerships</span>
              <a href="mailto:partnerships@stonebrookeinstitute.org">
                partnerships@stonebrookeinstitute.org
              </a>
            </p>
            <p>
              <span className="label">Open repositories</span>
              <a
                href="https://github.com/Stonebrooke-Institute"
                target="_blank"
                rel="noreferrer"
              >
                github.com/Stonebrooke-Institute
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function TranslationPage() {
  return (
    <section id="page-translation">
      <div className="wrap subpage">
        <div className="page-head">
          <h1>Translation</h1>
          <p className="lede">Advancing science into the clinic and the lab.</p>
        </div>

        <div className="prose">
          <p>
            Stonebrooke pairs internal research programmes with collaborations across biotechnology,
            pharmaceuticals and academic medicine. We are small by design, and we say exactly what a
            partner gets.
          </p>
          <section className="offer">
            <h2>Therapeutic &amp; target co-development</h2>
            <p>
              We work with wet laboratories and biopharma teams to validate high-conviction oncology
              targets, state-dependent vulnerabilities and engineered neoantigen candidates in
              experimental models. Stonebrooke brings the computational discovery and design; the
              partner brings the bench.
            </p>
          </section>
          <section className="offer">
            <h2>Data &amp; benchmark licensing</h2>
            <p>
              We license derived assets only - deduplicated cohort annotations, provenance maps,
              benchmark definitions and calibrated synthetic datasets - to organizations developing
              biological AI models. We never resell raw public data. Every licence states what is
              included, what stays with us, and what the underlying data terms allow.
            </p>
            <p>
              Typical packages: a provenance-annotated cohort set with an independence map and data
              dictionary; a benchmark package (definition, baseline results, evaluation script); or
              a synthetic-data licence scoped to a named claim class. Custom curation agreements are
              possible.
            </p>
          </section>
          <section className="offer">
            <h2>Independent diligence &amp; evaluation</h2>
            <p>
              We run pre-registered, out-of-sample evaluations for R&amp;D teams and life-sciences
              investors assessing candidate biomarkers, perturbation models and target-discovery
              platforms: does the claim replicate on genuinely independent cohorts, and what survives
              transport.
            </p>
          </section>
          <section className="offer">
            <h2>Start a conversation</h2>
            <p>
              Email{' '}
              <a href="mailto:research@stonebrookeinstitute.org">
                research@stonebrookeinstitute.org
              </a>{' '}
              or{' '}
              <a href="mailto:partnerships@stonebrookeinstitute.org">
                partnerships@stonebrookeinstitute.org
              </a>{' '}
              with:
            </p>
            <ul>
              <li>your question in one sentence, and the decision it informs;</li>
              <li>the data or model you would bring;</li>
              <li>what a useful deliverable would look like to you.</li>
            </ul>
          </section>
          <section className="offer">
            <h2>How an engagement works</h2>
            <ul>
              <li>
                <strong>Scope</strong> - one question, one deliverable, written down.
              </li>
              <li>
                <strong>Pre-registered plan</strong> - the design is frozen before any analysis, and
                shared with the partner.
              </li>
              <li>
                <strong>Fixed-fee pilot</strong> - a small, defined first project.
              </li>
              <li>
                <strong>Delivery</strong> - the report, the reproducible records, and an explicit
                statement of limits.
              </li>
            </ul>
          </section>
        </div>
      </div>
    </section>
  );
}

export function JournalPage() {
  return (
    <section id="page-journal">
      <div className="wrap subpage">
        <div className="page-head">
          <h1>Journal</h1>
          <p className="lede">Notes from the institute.</p>
        </div>

        <article className="note">
          <h2>On measuring trust</h2>
          <div className="date">2026-12-21</div>
          <p>
            Biology has never had more claims, and it has rarely had fewer reasons to believe any
            particular one. The tools that now write a plausible paragraph about a disease will
            write a plausible analysis of it too, and the two are getting harder to tell apart. What
            is scarce is not generation. It is the ability to say, of one specific claim: this one
            holds, here is why, and here is where it stops holding.
          </p>
          <p>
            That is the work we have chosen. It means preferring a measured limit to an impressive
            number - a reliability ceiling of about half, honestly reported, over a benchmark that
            quietly exceeds it. It means writing the design down before touching the data, and
            letting a second reader re-derive every figure from the records. It means publishing the
            assay that failed as carefully as the one that worked, because the failure is what tells
            the next person where the edge is.
          </p>
          <p>
            None of this is novel as an ideal. It is novel as a practice, at scale, by a group that
            generates its own hypotheses. The bet behind Stonebrooke is that the institutes which
            survive the next decade of biological AI will be the ones whose claims can be trusted
            when the volume is too large to check by hand. We intend to be one of them.
          </p>
          <p>
            More notes will follow as the programmes run: what we found, what we killed, and what
            we changed our minds about.
          </p>
        </article>
      </div>
    </section>
  );
}

export function FaqPage({ onNavigate }: PageProps) {
  return (
    <section id="page-faq">
      <div className="wrap subpage">
        <div className="page-head">
          <h1>FAQ</h1>
          <p className="lede">Questions we get.</p>
        </div>

        <div className="faq-list">
          <FaqItem question={<>What is Stonebrooke?</>} initiallyOpen>
            <p>
              An independent research and translation institute for computational biology, founded in
              2026, running five permanent programmes: protein and structure, virtual cell, cancer
              and disease states, data and provenance, and immunology.
            </p>
          </FaqItem>
          <FaqItem question={<>Do you run experiments?</>}>
            <p>
              Not in-house. We do computational discovery, design and evaluation; experimental
              validation happens with wet-lab partners. Several validated designs are waiting on
              those partners.
            </p>
          </FaqItem>
          <FaqItem question={<>What do you mean by &ldquo;independent cohorts&rdquo;?</>}>
            <p>
              Patient sets that are genuinely distinct - not the same patients under a different
              accession. We maintain a deduplicated cohort ledger precisely to tell the difference,
              and we check it before calling anything a validation.
            </p>
          </FaqItem>
          <FaqItem question={<>Are your results audited?</>}>
            <p>
              Yes. Every claim is pre-registered before analysis, and a separate reviewer
              independently re-derives the numbers from the committed records. Bars are never moved
              after seeing data. Records that have not been audited say so.
            </p>
          </FaqItem>
          <FaqItem question={<>Can I use your data or code?</>}>
            <p>
              Public preprints, data packages and code are in our GitHub organization under their
              stated licences. Derived annotations and benchmark assets are licensed on request -
              see{' '}
              <a href="/translation" onClick={(e) => onNavigate('/translation', e)}>
                Translation
              </a>
              .
            </p>
          </FaqItem>
          <FaqItem question={<>Do you take on outside projects?</>}>
            <p>
              Yes: wet-lab co-development, data and benchmark licensing, and independent diligence
              and evaluation. Write to{' '}
              <a href="mailto:research@stonebrookeinstitute.org">
                research@stonebrookeinstitute.org
              </a>{' '}
              or{' '}
              <a href="mailto:partnerships@stonebrookeinstitute.org">
                partnerships@stonebrookeinstitute.org
              </a>
              .
            </p>
          </FaqItem>
          <FaqItem question={<>Is anything you publish medical advice?</>}>
            <p>
              No. Our work is research. Nothing here is a diagnosis, a treatment recommendation, or
              a clinical claim.
            </p>
          </FaqItem>
        </div>
      </div>
    </section>
  );
}

export function PrivacyPage() {
  return (
    <section id="page-privacy">
      <div className="wrap subpage">
        <div className="page-head">
          <h1>Privacy</h1>
          <p className="lede">What this site does with your data.</p>
        </div>

        <div className="prose">
          <p>
            This site sets no cookies and runs no advertising or tracking scripts. Standard server
            request logs (IP address, user agent, requested page) may be recorded as part of
            operating the service.
          </p>
          <p>
            If you email us, we receive your message and address, and we use them only to reply. We
            do not sell or share contact information.
          </p>
          <p>Pages embed only fonts from Google Fonts; no other third-party content is loaded.</p>
          <p>
            Questions:{' '}
            <a href="mailto:research@stonebrookeinstitute.org">research@stonebrookeinstitute.org</a>
          </p>
        </div>
      </div>
    </section>
  );
}

export function AtlasPage() {
  return (
    <section id="page-atlas">
      <div className="wrap subpage">
        <div className="page-head">
          <h1>Atlas</h1>
        </div>

        <div className="newpage">
          <div className="label mono">Research atlas</div>
          <p className="stmt">What the institute knows, as one graph.</p>
          <p>
            Explore the institute&apos;s original research drawing. Move through the network, zoom
            into the fine detail, and select a label to inspect its place in the graph. The explorer
            preserves the supplied artwork; it does not infer new research records or relationships.
          </p>
          <InteractiveAtlas />
        </div>
      </div>
    </section>
  );
}

export function NotFoundPage({ onNavigate }: PageProps) {
  return (
    <section id="page-404">
      <div className="wrap subpage">
        <div className="page-head">
          <h1>Not Found</h1>
          <p className="lede">This page is not in the record.</p>
        </div>

        <div className="prose">
          <p>The address you followed does not exist (or it moved). The useful places:</p>
          <ul>
            <li>
              <a href="/" onClick={(e) => onNavigate('/', e)}>
                Research
              </a>{' '}
              - the programmes
            </li>
            <li>
              <a href="/preprints" onClick={(e) => onNavigate('/preprints', e)}>
                Publications
              </a>{' '}
              - the preprints
            </li>
            <li>
              <a href="/benchmarks" onClick={(e) => onNavigate('/benchmarks', e)}>
                Benchmarks &amp; audits
              </a>
            </li>
            <li>
              <a href="/institute" onClick={(e) => onNavigate('/institute', e)}>
                Institute
              </a>{' '}
              - about and contact
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
