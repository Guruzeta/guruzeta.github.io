---
layout: site
title: Projects
permalink: /projects/
excerpt: "Applied projects in sensor physics, laser-plasma accelerators, time-series forecasting and housing supply, alongside my research in statistical physics."
portfolio: true
illustrations: true
sitemap: true
---

<div class="portfolio index-page">
  <header class="work-head">
    <h1>Applied projects</h1>
    <a href="{{ '/files/Guru_Jayasingh_Resume.pdf' | relative_url }}">Résumé ↗</a>
  </header>
  {% include components/project-list.html %}
  <section class="home-sec">
    <div class="work-head"><h2>Research projects</h2><a href="{{ '/publications/' | relative_url }}">All research →</a></div>
    {% include components/research-list.html with_feature=true %}
  </section>
</div>
