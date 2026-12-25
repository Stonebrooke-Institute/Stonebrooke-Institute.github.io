import React from 'react';

interface PageProps {
  onNavigate: (target: string, e?: React.MouseEvent) => void;
}

const ES002_PDF = '/preprints/ES-002/ES_002.pdf';
const ES004_PDF = '/preprints/ES-004/ES_004.pdf';
const ES002_DATA = '/data/ewing-es002/q_ew2_es002.json';
const ES004_DATA = '/data/ewing-es004/q_ew4_es004.json';
const ES004_RERUN = '/data/ewing-es004/q_ew4b_final_rerun.txt';
const ES004_CODE = '/code/ewing-es004';

export function DataEs002Page({ onNavigate }: PageProps) {
  return (
    <section id="page-data-ewing-es002">
      <div className="wrap subpage record-page">
        <div className="backlink">
          <a href="/data" onClick={(e) => onNavigate('/data', e)}>
            &larr; All data
          </a>
        </div>

        <h1>Ewing ES-002 &mdash; machine-readable results</h1>
        <p className="cta">
          <a className="button button--solid button--download" href={ES002_DATA} download>
            Download results (JSON)
          </a>
          <a className="button" href={ES002_PDF} target="_blank" rel="noreferrer">
            Read the preprint
          </a>
        </p>
        <p>
          <strong>Companion preprint:</strong>{' '}
          <a href={ES002_PDF} target="_blank" rel="noreferrer">
            <em>
              Ewing sarcoma transcriptional states are continuous, near-independent axes rather than
              fixed subclones
            </em>
          </a>{' '}
          (ES-002), Stonebrooke Institute.
        </p>
        <p>
          <strong>Files:</strong>
        </p>
        <ul>
          <li>
            <a href={ES002_DATA} download>
              <code>q_ew2_es002.json</code>
            </a>{' '}
            &mdash; machine-readable results (module scores, correlations, co-expression,
            discreteness, PC1, modelled transition); 51 KB. SHA-256{' '}
            <code>f0e1649d81aa613821cd4e79a37a2dd48330c8e58af0a67d4d1183a87566e8f4</code>.
          </li>
        </ul>
        <p>
          <strong>Inputs (public):</strong>
        </p>
        <ul>
          <li>
            <code>GSE332630</code> (GPL24676/GPL30173; 22 samples, 14 cell lines; multiome
            RNA+ATAC). The four GEX libraries used are L1&ndash;L4 = GSM9751723, GSM9751725,
            GSM9751727, GSM9751729 (pooled multi-line, untreated). The TGFB1-stimulated samples
            GSM9751737/GSM9751738 were not used.
          </li>
          <li>
            <code>GSE277083</code> (Goodspeed et al. 2025; 7 untreated patients; 5,253 malignant
            cells).
          </li>
        </ul>
        <p>
          <strong>Code:</strong> <code>scripts/ewings/q_ew2_es002.py</code> (commit{' '}
          <code>f6acfa9</code>). <strong>Plan:</strong>{' '}
          <code>research-questions/ewings/Q-EW2-es002-module-transition-design.md</code> (commit{' '}
          <code>08f9df5</code>).
        </p>
        <p>
          <strong>Key result:</strong> modules are near-independent (mean pairwise &rho; 0.023
          patient / 0.096 cell-line); 0/4 meet the discrete-subclone criterion; co-expression
          (0.52&ndash;0.54) is below the independent-module expectation (~0.69) and does not support
          the continuous reading; the evidence is the near-zero correlations and absence of discrete
          modes.
        </p>
        <p>
          <strong>Non-claims:</strong> no clinical, causal or metastasis claim; cross-sectional
          data; the transition rate is modelled, not measured.
        </p>
      </div>
    </section>
  );
}

export function DataEs004Page({ onNavigate }: PageProps) {
  return (
    <section id="page-data-ewing-es004">
      <div className="wrap subpage record-page">
        <div className="backlink">
          <a href="/data" onClick={(e) => onNavigate('/data', e)}>
            &larr; All data
          </a>
        </div>

        <h1>Ewing ES-004 &mdash; machine-readable results</h1>
        <p className="cta">
          <a className="button button--solid button--download" href={ES004_DATA} download>
            Download analysis record (JSON)
          </a>
          <a className="button button--download" href={ES004_RERUN} download>
            Download final-run bundle (TXT)
          </a>
        </p>
        <p>
          <strong>Companion preprint:</strong>{' '}
          <a href={ES004_PDF} target="_blank" rel="noreferrer">
            <em>
              Transcriptional state and the expression of candidate surface antigens in Ewing
              sarcoma
            </em>
          </a>{' '}
          (ES-004), Stonebrooke Institute.
        </p>
        <p>
          <strong>Files:</strong>
        </p>
        <ul>
          <li>
            <a href={ES004_DATA} download>
              <code>q_ew4_es004.json</code>
            </a>{' '}
            &mdash; original analysis record; 108 KB. SHA-256{' '}
            <code>9be12c595657ef4198a4d9fb90a0fb30292eebfd1a8d3b06eb70f724557efdd9</code>.
          </li>
          <li>
            <a href={ES004_RERUN} download>
              <code>q_ew4b_final_rerun.txt</code>
            </a>{' '}
            &mdash; corrected final-run console bundle (antigen table, patient-level models,
            leave-one-out, rank stability, bulk statistics); 13 KB.
          </li>
        </ul>
        <p>
          <strong>Inputs (public):</strong> GSE277083 (patient scRNA; 7 patients, 5,253 malignant
          cells), GSE332630 (EW4 cell-line context), GSE17618, GSE63155 and GSE63156 (bulk cohorts).
        </p>
        <p>
          <strong>Code:</strong>{' '}
          <a href="/code/ewing-es004" onClick={(e) => onNavigate('/code/ewing-es004', e)}>
            <code>code/ewing-es004/</code>
          </a>{' '}
          (commit <code>c0aab7b</code>).
        </p>
        <p>
          <strong>Key result:</strong> in 5,253 malignant cells from seven patients,
          transcriptional state explained 5&ndash;13% of the variance in seven of eight candidate
          antigens; the effect persisted after accounting for patient for six. Part of the CD99 and
          STEAP1 signal is built into the state definition. In 129 bulk tumors, five antigens
          exceeded their null expectation, three after multiplicity correction. These are RNA-level
          predictions for protein-level validation, not evidence of therapeutic suitability.
        </p>
      </div>
    </section>
  );
}

export function CodeEs004Page({ onNavigate }: PageProps) {
  return (
    <section id="page-code-ewing-es004">
      <div className="wrap subpage record-page">
        <div className="backlink">
          <a href="/preprints" onClick={(e) => onNavigate('/preprints', e)}>
            &larr; Publications
          </a>
        </div>

        <h1>Ewing ES-004 &mdash; analysis code</h1>
        <p className="cta">
          <a
            className="button button--solid button--download"
            href={`${ES004_CODE}/es004_rerun.py`}
            download
          >
            Download corrected pipeline
          </a>
          <a className="button button--download" href={`${ES004_CODE}/q_ew4_es004.py`} download>
            Download original driver
          </a>
        </p>
        <p>
          <strong>Source commit:</strong> <code>c0aab7b</code> (private repository). The files below
          are the archival copies published with the preprint.
        </p>
        <table>
          <thead>
            <tr>
              <th>File</th>
              <th>Role</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <a href={`${ES004_CODE}/q_ew4_es004.py`} download>
                  <code>q_ew4_es004.py</code>
                </a>
              </td>
              <td>Original analysis driver (four-module run, raw-count antigen table).</td>
            </tr>
            <tr>
              <td>
                <a href={`${ES004_CODE}/es004_rerun.py`} download>
                  <code>es004_rerun.py</code>
                </a>
              </td>
              <td>
                Corrected single-run pipeline: five modules including PROLIF, normalised antigen
                matrix, patient mixed model, cluster bootstrap, leave-one-out states, continuous
                associations, rank stability, bulk statistics.
              </td>
            </tr>
            <tr>
              <td>
                <a href={`${ES004_CODE}/es004_loader.py`} download>
                  <code>es004_loader.py</code>
                </a>
              </td>
              <td>
                Loads the cached GSE277083 malignant cells and exports the bulk cohort CSVs for{' '}
                <code>es004_rerun.py</code>.
              </td>
            </tr>
            <tr>
              <td>
                <a href={`${ES004_CODE}/test_q_ew4_es004.py`} download>
                  <code>test_q_ew4_es004.py</code>
                </a>
              </td>
              <td>Unit tests for the original driver.</td>
            </tr>
          </tbody>
        </table>
        <p>
          <strong>Run (corrected):</strong> requires Python with <code>numpy</code>,{' '}
          <code>pandas</code> and <code>scipy</code>. From this directory, with the public inputs
          downloaded:
        </p>
        <pre>
          <code>{`python es004_rerun.py --h5ad GSE277083_malignant.h5ad --patient-col patient \\
  --g2m-file hallmark_g2m.txt --outdir es004_out \\
  --bulk GSE17618=GSE17618.csv --bulk GSE63155=GSE63155.csv --bulk GSE63156=GSE63156.csv`}</code>
        </pre>
        <p>
          A smoke test without data: <code>python es004_rerun.py --demo --outdir demo_out</code>.
        </p>
        <p>
          Raw input data are public (GEO) and are not redistributed here; see the{' '}
          <a href="/data/ewing-es004" onClick={(e) => onNavigate('/data/ewing-es004', e)}>
            ES-004 data record
          </a>
          .
        </p>
      </div>
    </section>
  );
}
