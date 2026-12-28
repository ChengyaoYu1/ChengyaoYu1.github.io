---
layout: academic
permalink: /
title: About
seo_title: "Chengyao Yu"
description: "Chengyao Yu is an M.S. student at SUSTech researching statistics, trustworthy and efficient AI, and embodied intelligence."
redirect_from:
  - /about/
  - /about.html
---
<div class="intro">
  <figure class="portrait">
    <img src="{{ site.author.avatar | prepend: '/images/' | relative_url }}" alt="Chengyao Yu" width="3000" height="2000" fetchpriority="high">
  </figure>
  <p>I joined SUSTech’s Department of Statistics and Data Science in September 2025. My advisor is Professor <a href="https://sai.cuhk.edu.cn/en/teacher/162">Bingyi Jing</a>. I expect to graduate in June 2027.</p>
  <p>I work at the intersection of statistics and artificial intelligence. My current research interests span four areas.</p>
  <ul id="research-interests" aria-label="Research interests">
    <li><strong>Embodied intelligence</strong></li>
    <li><strong>Trustworthy and efficient AI</strong></li>
    <li><strong>Multiple hypothesis testing</strong></li>
    <li><strong>High-dimensional asymptotic theory</strong></li>
  </ul>
  <p>During my undergraduate studies, I received guidance from Professors <a href="https://bs.ustc.edu.cn/chinese/profile-106.html">Zhanfeng Wang</a>, <a href="https://mypage.zjgsu.edu.cn/tjysjkx/mrx/main.htm">Ruixing Ming</a>, and <a href="https://sai.cuhk.edu.cn/en/teacher/162">Bingyi Jing</a>. I also benefited from the advice and support of Professors <a href="https://phs.queensu.ca/faculty-research/dongsheng-tu">Dongsheng Tu</a> and <a href="https://tjsj.zjgsu.edu.cn/2021/1222/c2634a105088/page.htm">Min Xiao</a>.</p>
  <p class="contact"><a href="mailto:{{ site.author.email }}">{{ site.author.email }}</a> · <a href="{{ site.author.googlescholar | escape }}">Google Scholar</a> · <a href="{{ site.author.orcid }}">ORCID</a></p>
</div>

<section id="news">
  <h2>News</h2>
  <table>
    <tbody>
      <tr>
        <th scope="row">Dec 2026</th>
        <td>Two papers were accepted at <strong>ICLR 2027</strong> — <a href="{{ '/publication/2026-09-27-verbalized' | relative_url }}">On the Pitfalls of Verbalized Confidence Priors for Calibrating Large Reasoning Models</a> and <a href="{{ '/publication/2026-12-18-Drifting' | relative_url }}">High-Order Drifting Models</a>.</td>
      </tr>
      <tr>
        <th scope="row">Sep 2026</th>
        <td><a href="{{ '/publication/2026-05-22-calibration' | relative_url }}">Residual Calibration via Local Feature-Space Refinement</a> was accepted at <strong>NeurIPS 2026</strong>.</td>
      </tr>
      <tr>
        <th scope="row">May 2026</th>
        <td><a href="{{ '/publication/2026-01-31-anytime-safe-pac' | relative_url }}">Anytime Safe PAC Efficient Reasoning</a> was accepted at <strong>ICML 2026</strong>.</td>
      </tr>
      <tr>
        <th scope="row">Oct 2025</th>
        <td><a href="{{ '/publication/2025-10-15-random-weighting' | relative_url }}">Random Weighting Approximation of M-estimators with Increasing Dimensions of Parameter</a> was accepted by <strong>Statistica Sinica</strong>.</td>
      </tr>
    </tbody>
  </table>
</section>

<section id="academic-services">
  <h2>Academic Services</h2>
  <table>
    <tbody>
      <tr>
        <th scope="row">Journal reviewer</th>
        <td><a href="https://ieeexplore.ieee.org/xpl/issues?punumber=7755&amp;isnumber=11676226">IEEE Transactions on Mobile Computing (TMC)</a></td>
      </tr>
      <tr>
        <th scope="row">Conference reviewer</th>
        <td><a href="https://www2027.thewebconf.org/">The Web Conference (WWW)</a><br>
          <a href="https://iclr.cc/">International Conference on Learning Representations (ICLR)</a><br>
          <a href="https://aaai.org/">Association for the Advancement of Artificial Intelligence (AAAI)</a></td>
      </tr>
    </tbody>
  </table>
</section>

<section id="awards">
  <h2>Awards</h2>
  <table>
    <tbody>
      <tr><th scope="row">Nov 2026</th><td>Outstanding Student (master’s level), SUSTech</td></tr>
      <tr><th scope="row">Oct 2026</th><td>National Scholarship (master’s level), Ministry of Education (MOE)</td></tr>
      <tr><th scope="row">Oct 2026</th><td>BYD Scholarship (master’s level), BYD</td></tr>
      <tr><th scope="row">Jun 2024</th><td>National Second Prize in BdRace, CUMCM</td></tr>
      <tr><th scope="row">May 2024</th><td>National First Prize in CRA, CSSC</td></tr>
      <tr><th scope="row">Dec 2023</th><td>First Prize in the National Undergraduate Mathematics Competition, CMS</td></tr>
      <tr><th scope="row">Oct 2020</th><td>Third Prize in the National High School Mathematics Competition, CMS</td></tr>
    </tbody>
  </table>
</section>

<section id="education">
  <h2>Education</h2>
  <table>
    <tbody>
      <tr>
        <th scope="row">2025 – Present</th>
        <td><strong>M.S. in Mathematics</strong><br>Southern University of Science and Technology (ranked 1/20)</td>
      </tr>
      <tr>
        <th scope="row">2021 – 2025</th>
        <td><strong>B.S. in Applied Statistics</strong><br>Zhejiang Gongshang University (ranked 1/256)</td>
      </tr>
    </tbody>
  </table>
</section>

<section id="selected-publications">
  <h2><a href="{{ '/publications/' | relative_url }}">Selected Publications</a></h2>
  {% include contributions.html %}
  <ol class="bibliography">
    {% assign selected = site.publications | where: 'selected', true | sort: 'date' | reverse %}
    {% for paper in selected %}
      <li>{% include paper.html paper=paper %}</li>
    {% endfor %}
  </ol>
  <p><a href="{{ '/publications/' | relative_url }}">All Publications</a></p>
</section>

<div class="social" role="group" aria-label="Contact and academic profiles">
  <a href="mailto:{{ site.author.email }}" aria-label="Email Chengyao Yu" title="Email" class="mail">&#xf0e0;</a>
  <a href="{{ site.author.googlescholar | escape }}" aria-label="Google Scholar" title="Google Scholar" class="scholar">&#xe9d4;</a>
  <a href="https://github.com/{{ site.author.github }}" aria-label="GitHub" title="GitHub">&#xf09b;</a>
  <a href="{{ site.author.orcid }}" aria-label="ORCID" title="ORCID">&#xf8d2;</a>
</div>
