---
layout: site
permalink: /
title: "Guru Kalyan Jayasingh"
seo_title: "Guru Kalyan Jayasingh — Statistical Physics, Turbulence & Machine Learning"
excerpt: "I’m a fifth-year physics PhD student at UC San Diego. I study turbulence and the stability of neural networks using statistical mechanics."
portfolio: true
illustrations: true
sitemap: true
redirect_from:
  - /about/
  - /about.html
---

<div class="portfolio home">
  <header class="home-intro">
    <h1>Hi, I'm Guru.</h1>
    <p>I'm a fifth-year Physics PhD student at <a href="https://physics.ucsd.edu/">UC San Diego</a>, advised by <a href="https://guava.physics.ucsd.edu/~nigel/">Nigel Goldenfeld</a>.</p>
    <p>I use statistical mechanics to study how turbulence starts in fluids and how training shapes the stability of neural networks.</p>
    <div class="work-links">
      <a href="{{ '/publications/' | relative_url }}">Research →</a>
      <a href="{{ '/files/Guru_Jayasingh_CV.pdf' | relative_url }}">Academic CV ↗</a>
      <a href="{{ '/files/Guru_Jayasingh_Resume.pdf' | relative_url }}">Résumé ↗</a>
    </div>
  </header>

  <section class="home-sec questions" id="questions">
    <h2>Questions that guide my work</h2>
    <details open>
      <summary>How do fluids become turbulent?</summary>
      <p>Near the onset of turbulence, a pipe can carry long stretches of smooth flow interrupted by turbulent patches. I study how often those patches split or die out, and how forces acting on the fluid change the transition.</p>
      <a href="#featured-research">See the result for curved pipes ↓</a>
    </details>
    <details>
      <summary>What sets the threshold for turbulence in the ocean and atmosphere?</summary>
      <p>Ocean currents can change speed with depth, just as winds can change speed with altitude. This shear supplies energy to turbulent patches. In a stably stratified fluid, buoyancy resists vertical motion. I study when those patches can sustain themselves and spread.</p>
      <a href="{{ '/publications/#stratification' | relative_url }}">Stratified shear flows →</a>
    </details>
    <details>
      <summary>How does training change a neural network’s stability?</summary>
      <p>In a large network of randomly connected units, a small disturbance can grow. I’m investigating which patterns in the connections emerge during training and whether they help the network recover from a disturbance.</p>
      <a href="{{ '/publications/#stability' | relative_url }}">Complexity and stability →</a>
    </details>
  </section>

  {% assign paper = site.publications | where: "order", 1 | first %}
  <section class="home-sec research-feature" id="featured-research">
    <figure class="billows">
      <a href="https://commons.wikimedia.org/wiki/File:Kelvin_Helmholtz_cloud_formation_during_Hartford_sunset.jpg">
        <img src="{{ '/images/kelvin-helmholtz-hartford.jpg' | relative_url }}" width="1920" height="1680" alt="A row of Kelvin–Helmholtz billows curling like breaking waves against a golden sky. View the full photograph.">
      </a>
      <figcaption>Kelvin–Helmholtz billows over Hartford, CT. Photo by Paul Danese.</figcaption>
    </figure>
    <div>
      <div class="work-meta">Featured research</div>
      <h2><a href="{{ paper.url | relative_url }}">Can a bend in a pipe change how turbulence begins?</a></h2>
      <p>We predicted that enough curvature can turn a gradual transition into a sudden jump in turbulence.</p>
      <p class="byline">G. K. Jayasingh &amp; N. Goldenfeld · <em>Physical Review Letters</em>, 2025</p>
      <div class="work-links">
        <a href="{{ paper.url | relative_url }}">Explore the result →</a>
        <a href="{{ paper.paperurl }}">Paper ↗</a>
        <a href="{{ paper.coverage }}">UC San Diego News ↗</a>
      </div>
    </div>
  </section>

  <section class="home-sec" id="selected-research">
    <div class="work-head"><h2>Selected research</h2><a href="{{ '/publications/' | relative_url }}">All research →</a></div>
    {% include components/research-list.html %}
  </section>

  <section class="home-sec" id="projects">
    <div class="work-head"><h2>Applied projects</h2><a href="{{ '/projects/' | relative_url }}">All projects →</a></div>
    {% include components/project-list.html %}
  </section>

  <section class="home-sec" id="writing">
    <div class="work-head"><h2>Writing &amp; experiments</h2><a href="{{ '/blog/' | relative_url }}">Blog →</a></div>
    {% include components/essay-list.html limit=3 %}
  </section>

  <section class="home-sec bio" id="about">
    <div>
      <h2>About me</h2>
      <p>For my PhD at UC San Diego, I use stochastic models and finite-size scaling to study the onset of turbulence in pipes and stratified flows. I also use random matrix theory to test ideas from ecology about the stability of trained neural networks.</p>
      <p>I earned a dual degree in engineering physics at <a href="https://www.iitb.ac.in/">IIT Bombay</a>. During that time, I held research internships at <a href="https://theory.tifr.res.in/">TIFR Mumbai</a> and <a href="https://www.aalto.fi/en">Aalto University</a>. For my master’s thesis with <a href="https://www.phy.iitb.ac.in/en/content/hridis-kumar-pal">Hridis Kumar Pal</a>, I studied what happens where a topological insulator meets a superconductor.</p>
      <p>During my internship at <a href="{{ '/projects/laser-plasma-accelerators/' | relative_url }}">TAU Systems</a>, I built models to predict properties of electron beams from laser and plasma parameters.</p>
      <div class="work-links">
        <a href="{{ '/cv/' | relative_url }}">Academic CV →</a>
        <a href="{{ '/talks/' | relative_url }}">Talks →</a>
        <a href="{{ '/teaching/' | relative_url }}">Teaching →</a>
      </div>
    </div>
    <ol class="career" id="affiliations" aria-label="Affiliations">
      <li class="current-degree">
        <span class="career-present">Present</span>
        <ol class="branches" aria-label="Internship during my PhD at UC San Diego">
          <li>
            <img class="tau-logo" src="{{ '/images/tau-systems.svg' | relative_url }}" alt="" width="36" height="36">
            <div class="career-entry">
              <h3><a href="https://www.tausystems.com/">TAU Systems</a></h3><span>Jun – Sep 2026</span>
              <p>Machine Learning Researcher (Internship)</p>
            </div>
          </li>
        </ol>
        <div class="degree">
          <img src="{{ '/images/ucsd_seal.png' | relative_url }}" alt="" width="54" height="54">
          <div class="career-entry">
            <h3>UC San Diego</h3><span>2022 – present</span>
            <p>PhD in Physics</p>
          </div>
        </div>
      </li>
      <li>
        <ol class="branches" aria-label="Research internships and master’s thesis during my time at IIT Bombay">
          <li>
            <img src="{{ '/images/iitb_logo.svg' | relative_url }}" alt="" width="36" height="36">
            <div class="career-entry">
              <h3><a href="{{ '/publications/#superconductivity' | relative_url }}">Master’s thesis</a></h3><span>2021 – 2022</span>
              <p>Topological insulator–superconductor junctions</p>
            </div>
          </li>
          <li>
            <img class="aalto-logo" src="{{ '/images/aalto.png' | relative_url }}" alt="" width="36" height="36">
            <div class="career-entry">
              <h3>Aalto University</h3><span>Apr 2020 – May 2021</span>
              <p>Research intern</p>
            </div>
          </li>
          <li>
            <img src="{{ '/images/tifr.svg' | relative_url }}" alt="" width="36" height="36">
            <div class="career-entry">
              <h3>TIFR Mumbai</h3><span>Feb 2020 – Sep 2021</span>
              <p>Research intern</p>
            </div>
          </li>
        </ol>
        <div class="degree">
          <img src="{{ '/images/iitb_logo.svg' | relative_url }}" alt="" width="54" height="54">
          <div class="career-entry">
            <h3>IIT Bombay</h3><span>2017 – 2022</span>
            <p>Dual Degree in Engineering Physics</p>
          </div>
        </div>
      </li>
    </ol>
    <script defer src="{{ '/assets/js/timeline.js' | relative_url }}"></script>
  </section>

  <div class="home-sec updates">
    <section id="news">
      <h2>News</h2>
      <ul>
        <li><time datetime="2026-12">Dec 2026</time><span>Attended the final <a href="https://www.simonsfoundation.org/event/simons-collaboration-on-wave-turbulence-annual-meeting-2026/">Simons Collaboration on Wave Turbulence</a> meeting in New York.</span></li>
        <li><time datetime="2026-09">Sep 2026</time><span>Gave an <a href="{{ '/talks/2026-09-18-talk-7' | relative_url }}">invited talk</a> on the onset of turbulence at the Simons Center in Stony Brook. <a href="https://scgp.stonybrook.edu/video_portal/video.php?id=7842">Video ↗</a></span></li>
        <li><time datetime="2026-06">Jun 2026</time><span>Joined <a href="{{ '/projects/laser-plasma-accelerators/' | relative_url }}">TAU Systems</a> for a summer research internship on laser-plasma accelerators.</span></li>
        <li><time datetime="2025-12">Dec 2025</time><span>Attended the <a href="https://www.simonsfoundation.org/mathematics-physical-sciences/wave-turbulence/">Wave Turbulence</a> annual meeting in New York.</span></li>
        <li><time datetime="2025-10">Oct 2025</time><span>Presented our work on tricritical directed percolation at the <a href="{{ '/talks/2025-10-18-talk-2' | relative_url }}">JIFT Workshop on Strong Turbulence</a> at UC San Diego.</span></li>
        <li><time datetime="2025-09">Sep 2025</time><span>Our paper appeared in <a href="{{ paper.paperurl }}"><em>Physical Review Letters</em></a>. <a href="{{ paper.coverage }}">UC San Diego News</a> covered the results.</span></li>
        <li><time datetime="2025-03">Mar 2025</time><span>Spoke about pipe flow with body forces at the <a href="{{ '/talks/2025-03-17-talk-1' | relative_url }}">APS Global Physics Summit</a> in Anaheim.</span></li>
      </ul>
    </section>
    <section id="honors">
      <h2>Honors</h2>
      <ul>
        <li><time>2022</time><span>Institute Silver Medal, IIT Bombay</span></li>
        <li><time>2022</time><span>K. Seshia Research Excellence Award for the best master’s thesis in Physics, IIT Bombay</span></li>
        <li><time>2022</time><span>Physics Excellence Award, UC San Diego</span></li>
        <li><time>2021</time><span>Third place nationally, Indian Young Physicists’ League</span></li>
        <li><span class="year">2019, 2021</span><span>Institute Academic Prizes for the highest GPA in Physics, IIT Bombay</span></li>
        <li><time>2020</time><span>Aalto Science Institute Fellowship, Finland</span></li>
        <li><time>2017</time><span>KVPY Fellowship, Department of Science &amp; Technology, India</span></li>
      </ul>
    </section>
  </div>

  <section class="home-sec" id="contact">
    <h2>Contact</h2>
    <div class="work-links">
      <a href="mailto:gjayasingh@ucsd.edu">gjayasingh@ucsd.edu</a>
      <a href="mailto:gurukalyan1.618@gmail.com">gurukalyan1.618@gmail.com</a>
      <span>San Diego, CA</span>
    </div>
  </section>
</div>
