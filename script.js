/* Renders the page from data.js — edit data.js to update content. */
(function () {
  const d = window.PORTFOLIO;
  const el = (id) => document.getElementById(id);
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  el("brand").textContent = d.shortName;
  el("availability").textContent = "● " + d.availability;
  el("name").textContent = d.name;
  el("role").textContent = d.role;
  el("tagline").textContent = d.tagline;
  el("profile-name").textContent = d.name;
  el("profile-loc").textContent = "📍 " + d.location;
  el("highlights").innerHTML = (d.highlights || []).map((h) => `<li>${esc(h)}</li>`).join("");
  el("stats").innerHTML = (d.stats || [])
    .map((s) => `<div class="stat"><span class="stat-value">${esc(s.value)}</span><span class="stat-label">${esc(s.label)}</span></div>`)
    .join("");
  el("hero-linkedin").href = d.linkedin;
  el("hero-github").href = d.github;

  el("about-body").innerHTML = d.about.map((p) => `<p>${esc(p)}</p>`).join("");

  el("skills-grid").innerHTML = d.skills
    .map(
      (s) => `<div class="card"><h3>${esc(s.group)}</h3>
        <div class="chips">${s.items.map((i) => `<span class="chip">${esc(i)}</span>`).join("")}</div></div>`
    )
    .join("");

  el("experience-list").innerHTML = d.experience
    .map(
      (j) => `<div class="job">
        <div class="job-head"><h3>${esc(j.role)}</h3><span class="period">${esc(j.period)}</span></div>
        <p class="org">${esc(j.org)}</p>
        <ul>${j.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
      </div>`
    )
    .join("");

  el("projects-grid").innerHTML = d.projects
    .map(
      (p) => `<div class="card"><h3>${esc(p.name)}</h3><p>${esc(p.description)}</p>
        <div class="chips">${p.tech.map((t) => `<span class="chip">${esc(t)}</span>`).join("")}</div>
        ${p.link ? `<p style="margin-top:14px"><a class="more" href="${esc(p.link)}" target="_blank" rel="noopener">View on GitHub →</a></p>` : ""}
      </div>`
    )
    .join("");

  el("education-list").innerHTML = d.education
    .map(
      (e) => `<div class="edu"><div class="job-head"><h3>${esc(e.degree)}</h3><span class="period">${esc(e.period)}</span></div>
        <p>${esc(e.school)} · ${esc(e.detail)}</p></div>`
    )
    .join("");
  el("certs-list").innerHTML = d.certifications.map((c) => `<li>${esc(c)}</li>`).join("");

  el("resume-links").innerHTML = d.resumes
    .map((r) => `<a class="btn" href="${esc(r.file)}" target="_blank" rel="noopener"> ${esc(r.label)}</a>`)
    .join("");

  el("contact-line").innerHTML =
    `Based in ${esc(d.location)}. The fastest way to reach me is email at ` +
    `<a href="mailto:${esc(d.email)}">${esc(d.email)}</a>.`;
  el("contact-actions").innerHTML =
    `<a class="btn primary" href="mailto:${esc(d.email)}">Email me</a>` +
    `<a class="btn" href="${esc(d.linkedin)}" target="_blank" rel="noopener">LinkedIn</a>` +
    `<a class="btn" href="${esc(d.github)}" target="_blank" rel="noopener">GitHub</a>`;

  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); } }),
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((n) => io.observe(n));

  el("footer-line").textContent =
    `© ${new Date().getFullYear()} ${d.name} · ${d.location}`;
})();
