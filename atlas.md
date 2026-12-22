---
layout: default
title: "Atlas"
description: "A map of the institute's diseases, cohorts, papers and accessions as one graph."
permalink: /atlas/
---

<main class="wrap newpage">
  <div class="label mono">Research atlas</div>
  <p class="stmt">What the institute knows, as one graph.</p>
  <p>Diseases as hubs, cohorts orbiting them, papers on the outer ring. Claret marks the disease a cohort belongs to; bone lines are papers using cohorts. Every node comes from the cohort ledger - nothing is inferred.</p>
  <img src="{{ '/assets/img/atlas.svg' | relative_url }}" alt="Atlas graph of diseases, cohorts and papers" style="width:100%;margin-top:40px;border:1px solid rgba(237,230,214,.10)">
  <p class="mono" style="color:var(--dim);margin-top:18px">Source: data/ledger/cohort_ledger.jsonl (504 rows) &middot; generated deterministically</p>
</main>
