(function () {
  "use strict";
  const d = window.PORTFOLIO;
  const $ = (sel) => document.querySelector(sel);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  // Escape, then turn **text** into <strong>text</strong>
  const rich = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  const visible = (arr) => arr.filter((p) => !p.startsWith("TODO"));

  const icons = {
    github: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 .5A11.5 11.5 0 0 0 .5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12 11.5 11.5 0 0 0 12 .5z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>',
    email: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>',
    pin: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/></svg>'
  };

  // ---------- Hero ----------
  document.title = `${d.name} | ${d.title.split(" · ")[0]}`;
  $("#name").textContent = d.name;
  $("#title").textContent = d.title;
  $("#tagline").textContent = d.tagline;
  const smallMail = icons.email.replace(/width="20" height="20"/, 'width="16" height="16"');
  const smallPhone = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>';
  $("#location").innerHTML =
    `<span class="meta-item">${icons.pin}<span>${esc(d.location)}</span></span>` +
    `<a class="meta-item" href="mailto:${esc(d.links.email)}">${smallMail}<span>${esc(d.links.email)}</span></a>` +
    (d.links.phone ? `<a class="meta-item" href="tel:${esc(d.links.phone.replace(/\s/g, ""))}">${smallPhone}<span>${esc(d.links.phone)}</span></a>` : "");
  if (d.status) $("#status span:last-child").textContent = d.status; else $("#status").hidden = true;
  if (d.links.resume) { const r = $("#resumeBtn"); r.href = d.links.resume; r.hidden = false; }

  const socials = `
    <a href="${esc(d.links.linkedin)}" target="_blank" rel="noopener" aria-label="LinkedIn">${icons.linkedin}</a>
    <a href="${esc(d.links.github)}" target="_blank" rel="noopener" aria-label="GitHub">${icons.github}</a>
    <a href="mailto:${esc(d.links.email)}" aria-label="Email">${icons.email}</a>`;
  $("#socials").innerHTML = socials;

  // ---------- Contact details ----------
  const phoneIcon = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>';
  const contacts = [
    { icon: icons.email, label: "Email", value: d.links.email, href: "mailto:" + d.links.email },
    d.links.phone && { icon: phoneIcon, label: "Phone", value: d.links.phone, href: "tel:" + d.links.phone.replace(/\s/g, "") },
    { icon: icons.linkedin, label: "LinkedIn", value: "pranav-joshi", href: d.links.linkedin, ext: true },
    { icon: icons.github, label: "GitHub", value: d.links.github.replace("https://github.com/", ""), href: d.links.github, ext: true }
  ].filter(Boolean);
  $("#contactCards").innerHTML = contacts.map((c) => `
    <a class="contact-card" href="${esc(c.href)}"${c.ext ? ' target="_blank" rel="noopener"' : ""}>
      <span class="contact-icon">${c.icon}</span>
      <span class="contact-body"><span class="contact-label">${esc(c.label)}</span><span class="contact-value">${esc(c.value)}</span></span>
    </a>`).join("");

  $("#statsTitle").textContent = d.statsTitle || "";
  $("#stats").innerHTML = d.stats.map((s) => `
    <div class="stat"><b>${esc(s.value)}</b><span>${esc(s.label)}</span></div>`).join("");

  // ---------- About ----------
  $("#about-text").innerHTML = d.about.map((p) => `<p>${rich(p)}</p>`).join("");
  const hobbyIcons = {
    bus: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="14" rx="2"/><path d="M3 10h18M7 17v3M17 17v3"/><circle cx="7.5" cy="13.5" r=".8" fill="currentColor"/><circle cx="16.5" cy="13.5" r=".8" fill="currentColor"/></svg>',
    leaf: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 4 13c0-5 4-9 16-9 0 12-4 16-9 16z"/><path d="M4 20c4-4 7-7 11-10"/></svg>'
  };
  const hobbies = d.hobbies || [];
  $("#hobbies").innerHTML = hobbies.map((h) => `
    <div class="hobby">
      <span class="hobby-icon">${hobbyIcons[h.icon] || ""}</span>
      <div><h4>${esc(h.name)}</h4><p>${esc(h.description)}</p></div>
    </div>`).join("");
  if (!hobbies.length) { $("#hobbies").hidden = true; document.querySelector(".sub-title").hidden = true; }

  // ---------- Experience ----------
  const chips = (arr) => `<ul class="chips">${arr.map((t) => `<li class="chip">${esc(t)}</li>`).join("")}</ul>`;
  $("#timeline").innerHTML = d.experience.map((j) => `
    <li class="job reveal">
      <div class="job-card">
        <div class="job-head">
          <div>
            <h3>${esc(j.role)}</h3>
            <p class="job-company">${esc(j.company)}</p>
          </div>
          <div class="job-meta">
            <span class="job-period">${esc(j.period)}</span>
            <span class="job-loc">${esc(j.location)}</span>
          </div>
        </div>
        <ul class="job-points">${visible(j.points).map((p) => `<li>${rich(p)}</li>`).join("")}</ul>
        ${chips(j.tech)}
      </div>
    </li>`).join("");

  // ---------- Skills ----------
  $("#skills-list").innerHTML = d.skills.map((g) => `
    <div class="skill-row reveal"><h3>${esc(g.group)}</h3>${chips(g.items)}</div>`).join("");

  // ---------- Projects ----------
  const features = (list) => !list || !list.length ? "" : `
    <div class="features">${list.map((f) => `
      <div class="feature">
        ${f.tag ? `<span class="feature-tag">${esc(f.tag)}</span>` : ""}
        <h4>${esc(f.name)}</h4>
        <p>${rich(f.description)}</p>
      </div>`).join("")}
    </div>`;
  $("#projects-grid").innerHTML = d.projects.map((p) => `
    <article class="project reveal${p.featured ? " project-featured" : ""}">
      <span class="project-type">${esc(p.type)}</span>
      <h3>${esc(p.name)}</h3>
      <p>${rich(p.description)}</p>
      ${features(p.features)}
      ${chips(p.tech)}
      ${p.link ? `<a class="project-link" href="${esc(p.link)}" target="_blank" rel="noopener">View on GitHub →</a>` : ""}
    </article>`).join("");

  // ---------- Education & Certifications ----------
  $("#edu-grid").innerHTML =
    d.education.map((e) => `
      <div class="edu-card reveal">
        <span class="label">Education</span>
        <h3>${esc(e.degree)}</h3>
        <p>${esc(e.school)}</p>
        <div class="edu-meta"><span>${esc(e.period)}</span><span>${esc(e.detail)}</span></div>
      </div>`).join("") +
    d.certifications.map((c) => `
      <div class="edu-card reveal">
        <span class="label">Certification</span>
        <h3>${esc(c.name)}</h3>
        <p>${esc(c.issuer)}</p>
      </div>`).join("");

  $("#year").textContent = new Date().getFullYear();

  // ---------- Theme toggle ----------
  const root = document.documentElement;
  const current = () => root.dataset.theme || "light";
  if (!root.dataset.theme) root.dataset.theme = "light";
  $("#themeToggle").addEventListener("click", () => {
    const next = current() === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (e) {}
  });

  // ---------- Mobile menu ----------
  const links = $("#navLinks");
  $("#menuToggle").addEventListener("click", () => links.classList.toggle("open"));
  links.addEventListener("click", (e) => { if (e.target.tagName === "A") links.classList.remove("open"); });

  // ---------- Reveal on scroll ----------
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: 0.08 });
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
  } else {
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("in"));
  }

  // ---------- Visitor counter (AWS Lambda, added later) ----------
  if (d.visitorApi) {
    fetch(d.visitorApi, { method: "POST" })
      .then((r) => r.json())
      .then((j) => { $("#visitorCount").textContent = Number(j.count).toLocaleString(); $("#visitors").hidden = false; })
      .catch(() => {});
  }
})();
