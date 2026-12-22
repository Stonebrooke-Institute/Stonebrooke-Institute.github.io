---
layout: default
title: "Open Problems & Roadmap"
lede: "These are the questions we are actively trying to answer, stated as precisely as we can - and for each, the specific thing that would unblock progress."
description: "The exact biological questions and computational bottlenecks Stonebrooke Institute for Life Sciences is tackling next - and what would unblock each one."
permalink: /roadmap/
---

<div class="prose">
<nav class="roadmap-nav" aria-label="On this page">
<a href="#cancer-states">Cancer states</a>
<a href="#structural-biochemistry">Structural biochemistry</a>
<a href="#synthetic-data">Synthetic data</a>
<a href="#bottlenecks">Bottlenecks</a>
<a href="#contact">Contact</a>
</nav>

<div class="callout">
<h2>Find a gap you could fill</h2>
<p>If you can supply a cohort, an assay, an annotation, or compute, this page is the fastest way to find the exact gap you could fill. Most decisive experiments below are already designed and frozen; they wait on partners, data or compute, not on us.</p>
</div>

<div class="topic" id="cancer-states">
<h2>Cancer states: from association to mechanism</h2>
<div class="tags">
<span class="tag tag--live">Active</span>
<span class="tag">Validation</span>
<span class="tag">Partner-gated in places</span>
</div>

<div class="q">
<h3>What drives the medulloblastoma dissemination state?</h3>
<p>A frozen 192-gene score (MB-H1) has qualified external survival support. The open problem is causal: which cell state or upstream driver produces it?</p>
<p class="unblock"><span>Unblocked by</span>a partner cohort with &ge;260 events and single-cell or spatial resolution (MB-EXP-1 design ready).</p>
</div>

<div class="q">
<h3>Is the gastric CD8/TGFB1 state causal, and is it druggable via TGFBR1?</h3>
<p>The state survives external transport and T/NK-content adjustment. The decisive test is designed - donor-paired TGFBR1 blockade in primary gastric T/NK or organoid co-culture (STAD-EXP-2, &ge;16 evaluable donors).</p>
<p class="unblock"><span>Unblocked by</span>a partner wet lab.</p>
</div>

<div class="q">
<h3>Does the Ewing adaptive-resistance program transport?</h3>
<p>Protective in the discovery cohort (EFS HR 0.539), directionally consistent but underpowered in independent cohorts (85 patients, 34 events).</p>
<p class="unblock"><span>Unblocked by</span>an annotated independent Ewing cohort.</p>
</div>

<div class="q">
<h3>Peripheral T-cell lymphoma annotation</h3>
<p>A 98-event cohort exists publicly without per-sample subtype or IPI.</p>
<p class="unblock"><span>Unblocked by</span>the custodian releasing those annotations.</p>
</div>
</div>

<div class="topic" id="structural-biochemistry">
<h2>Structural biochemistry: variant to structure to rescue</h2>
<div class="tags">
<span class="tag tag--live">Active</span>
<span class="tag">In-house</span>
</div>

<div class="q">
<h3>Does compound rescue of arylsulfatase A depend on variant class?</h3>
<p>We have classified 263 variants by measured stability and activity (47 stable-but-dead among them) and frozen a four-arm, native-3&prime;UTR partner experiment (L9-EXP-1 pilot &rarr; EXP-2). A structure-based rule predicts activity from active-site distance and stability from burial.</p>
<p class="unblock"><span>Unblocked by</span>an assay partner running the pilot.</p>
</div>

<div class="q">
<h3>Where does AlphaFold confidently disagree with experiment?</h3>
<p>Across our portfolios (the two-state protein TGM2, the agonist-bound receptor TBXA2R, FLI1's ETS domain, the Fields sickle-cell complexes), confident-but-discordant regions are candidate functional conformations and cryptic pockets.</p>
<p class="unblock"><span>Unblocked by</span>nothing - this atlas runs in-house.</p>
</div>

<div class="q">
<h3>Where exactly does backbone tracing break in a cryo-EM map?</h3>
<p>With resolution and noise graded independently on synthetic ground truth (SD-004), the output is a phase-boundary curve in the (resolution, SNR) plane and the mechanism that predicts it residue by residue.</p>
<p class="unblock"><span>Unblocked by</span>nothing - runs on our own GPU.</p>
</div>
</div>

<div class="topic" id="synthetic-data">
<h2>Synthetic data with known ground truth</h2>
<div class="tags">
<span class="tag tag--live">Active</span>
<span class="tag">Open for collaborators</span>
</div>

<div class="q">
<h3>Can generators be trusted?</h3>
<p>We build synthetic single-cell, proteogenomic, cohort, and cryo-EM datasets, and grade each by whether a frozen, unmodified pipeline recovers known findings in held-out real data.</p>
<p class="unblock"><span>Unblocked by</span>collaborators willing to run their frozen pipelines against our generators.</p>
</div>
</div>

<div class="topic" id="bottlenecks">
<h2>The bottlenecks, stated plainly</h2>
<ul>
<li><strong>Partner cohorts and wet labs.</strong> Several decisive experiments are designed and frozen; they wait on partners, not on us.</li>
<li><strong>Annotations.</strong> Public cohorts missing subtype/IPI-style fields cap entire portfolios at 98 events or fewer.</li>
<li><strong>Compute.</strong> One GPU node. The synthetic-data and structure programs are sized to it; larger questions wait on sponsors.</li>
</ul>
</div>

<div class="topic" id="contact">
<h2>Contact</h2>
<p><a href="mailto:research@stonebrookeinstitute.org">research@stonebrookeinstitute.org</a> - especially if you hold a cohort, an assay, an annotation, or compute that matches a gap above.</p>
</div>
</div>
