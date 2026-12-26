---
layout: default
title: "Open Problems & Roadmap"
description: "The exact biological questions and computational bottlenecks Stonebrooke Institute for Life Sciences is tackling next - and what would unblock each one."
permalink: /roadmap/
---

<main class="wrap newpage">
  <div class="label mono">Open problems</div>
  <p class="stmt">These are the questions we are actively trying to answer, stated as precisely as we can - and for each, the specific thing that would unblock progress.</p>

  <div class="searchbar">Search by disease, assay, cohort or compute &mdash; index</div>

  <div class="two">
    <div>
      <h2 style="margin-top:0">Find a gap you could fill</h2>
      <p>If you can supply a cohort, an assay, an annotation, or compute, this page is the fastest way to find the exact gap you could fill. Most decisive experiments below are already designed and frozen; they wait on partners, data or compute, not on us.</p>
    </div>
    <div class="panel">Four bottlenecks &middot; partners &middot; annotations &middot; compute</div>
  </div>

  <h2>Cancer states: from association to mechanism</h2>

  <div class="chiprow mono">STATUS &middot; ACTIVE &middot; VALIDATION &middot; PARTNER-GATED IN PLACES</div>

  <div class="q"><strong>What drives the medulloblastoma dissemination state?</strong> A frozen 192-gene score (MB-H1) has qualified external survival support. The open problem is causal: which cell state or upstream driver produces it? <span class="mono">Unblocked by</span> a partner cohort with &ge;260 events and single-cell or spatial resolution (MB-EXP-1 design ready).</div>

  <div class="q"><strong>Is the gastric CD8/TGFB1 state causal, and is it druggable via TGFBR1?</strong> The state survives external transport and T/NK-content adjustment. The decisive test is designed - donor-paired TGFBR1 blockade in primary gastric T/NK or organoid co-culture (STAD-EXP-2, &ge;16 evaluable donors). <span class="mono">Unblocked by</span> a partner wet lab.</div>

  <div class="q"><strong>Does the Ewing adaptive-resistance program transport?</strong> Protective in the discovery cohort (EFS HR 0.539), directionally consistent but underpowered in independent cohorts (85 patients, 34 events). <span class="mono">Unblocked by</span> an annotated independent Ewing cohort.</div>

  <div class="q"><strong>Peripheral T-cell lymphoma annotation.</strong> A 98-event cohort exists publicly without per-sample subtype or IPI. <span class="mono">Unblocked by</span> the custodian releasing those annotations.</div>

  <h2>Structural biochemistry: variant to structure to rescue</h2>

  <div class="chiprow mono">STATUS &middot; ACTIVE &middot; IN-HOUSE</div>

  <div class="q"><strong>Does compound rescue of arylsulfatase A depend on variant class?</strong> We have classified 263 variants by measured stability and activity (47 stable-but-dead among them) and frozen a four-arm, native-3&prime;UTR partner experiment (L9-EXP-1 pilot &rarr; EXP-2). A structure-based rule predicts activity from active-site distance and stability from burial. <span class="mono">Unblocked by</span> an assay partner running the pilot.</div>

  <div class="q"><strong>Where does AlphaFold confidently disagree with experiment?</strong> Across our portfolios (the two-state protein TGM2, the agonist-bound receptor TBXA2R, FLI1's ETS domain, the Fields sickle-cell complexes), confident-but-discordant regions are candidate functional conformations and cryptic pockets. <span class="mono">Unblocked by</span> nothing - this atlas runs in-house.</div>

  <div class="q"><strong>Where exactly does backbone tracing break in a cryo-EM map?</strong> With resolution and noise graded independently on synthetic ground truth (SD-004), the output is a phase-boundary curve in the (resolution, SNR) plane and the mechanism that predicts it residue by residue. <span class="mono">Unblocked by</span> nothing - runs on our own GPU.</div>

  <h2>Synthetic data with known ground truth</h2>

  <div class="chiprow mono">STATUS &middot; ACTIVE &middot; OPEN FOR COLLABORATORS</div>

  <div class="q"><strong>Can generators be trusted?</strong> We build synthetic single-cell, proteogenomic, cohort, and cryo-EM datasets, and grade each by whether a frozen, unmodified pipeline recovers known findings in held-out real data. <span class="mono">Unblocked by</span> collaborators willing to run their frozen pipelines against our generators.</div>

  <h2>The bottlenecks, stated plainly</h2>
  <ul>
    <li><strong style="color:var(--bone);font-weight:400">Partner cohorts and wet labs.</strong> Several decisive experiments are designed and frozen; they wait on partners, not on us.</li>
    <li><strong style="color:var(--bone);font-weight:400">Annotations.</strong> Public cohorts missing subtype/IPI-style fields cap entire portfolios at 98 events or fewer.</li>
    <li><strong style="color:var(--bone);font-weight:400">Compute.</strong> One GPU node. The synthetic-data and structure programs are sized to it; larger questions wait on sponsors.</li>
  </ul>

  <h2>Contact</h2>
  <p><a class="u" href="mailto:research@stonebrookeinstitute.org">research@stonebrookeinstitute.org</a> - especially if you hold a cohort, an assay, an annotation, or compute that matches a gap above.</p>
</main>
