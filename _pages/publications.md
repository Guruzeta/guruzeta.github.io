---
layout: site
title: Research
excerpt: "I study how local interactions shape the behavior of a whole system, from turbulent flows to trained neural networks."
permalink: /publications/
portfolio: true
---

<article class="portfolio research-index">
  <header>
    <div class="v3-page-eyebrow">Research</div>
    <h1>Statistical mechanics across scales</h1>
    <p>{{ page.excerpt }}</p>
  </header>

  {% assign ordered = site.publications | sort: "order" %}
  {% for work in ordered %}
  <section class="research-entry" id="{{ work.section_id | default: work.slug }}">
    {% if work.paperurl %}
    <div class="work-meta">{{ work.venue }} · {{ work.date | date: "%Y" }}</div>
    <h2><a href="{{ work.url | relative_url }}">{{ work.title }}</a></h2>
    {% if work.authors %}<p>{{ work.authors }}</p>{% endif %}
    <div class="work-links">
      <a href="{{ work.url | relative_url }}">Explore the result →</a>
      <a href="{{ work.paperurl }}">Paper ↗</a>
      {% if work.coverage %}<a href="{{ work.coverage }}">UC San Diego News ↗</a>{% endif %}
    </div>
    {% else %}
    <h2><a href="{{ work.url | relative_url }}">{{ work.question | default: work.title }}</a></h2>
    <div class="v3-prose">{{ work.overview | default: work.excerpt | markdownify }}</div>
    <div class="work-links">
      <span class="work-meta">{{ work.venue }}</span>
      {% if work.collaborators %}<span>With {{ work.collaborators }}</span>{% endif %}
      <a href="{{ work.url | relative_url }}" aria-label="Project details for {{ work.title | escape }}">Project details →</a>
    </div>
    {% endif %}
  </section>
  {% endfor %}

  <div class="work-links">
    <a href="{{ '/#selected-research' | relative_url }}">← Selected research</a>
    <a href="{{ '/talks/' | relative_url }}">Talks →</a>
    <a href="mailto:gjayasingh@ucsd.edu">gjayasingh@ucsd.edu</a>
  </div>
</article>
