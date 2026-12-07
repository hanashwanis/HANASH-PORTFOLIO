(function () {
  const D = window.PORTFOLIO;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const link = (href, text, cls = "") =>
    href ? `<a ${cls ? `class="${cls}"` : ""} href="${esc(href)}" target="_blank" rel="noopener">${text}</a>` : "";

  /* ---------- theme ---------- */
  const root = document.documentElement;
  try { const t = localStorage.getItem("theme"); if (t) root.dataset.theme = t; } catch (e) {}
  $("theme").onclick = () => {
    const next = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (e) {}
  };

  /* ---------- hero ---------- */
  document.title = `${D.name} · Portfolio`;
  $("h-name").textContent = D.name;
  $("h-tag").textContent = D.tagline;
  $("h-photo").src = D.photo;
  $("b-resume").href = D.resume;
  const socials = [
    [D.github, "GitHub ↗"],
    [D.linkedin, "LinkedIn ↗"],
    [D.email ? "mailto:" + D.email : "", "Email ↗"],
  ].map(([h, t]) => (h ? `<a href="${esc(h)}" ${h.startsWith("http") ? 'target="_blank" rel="noopener"' : ""}>${t}</a>` : "")).join("");
  $("h-social").innerHTML = socials;
  $("c-social").innerHTML = socials;
  if (D.email) { $("c-mail").href = "mailto:" + D.email; $("c-mail").textContent = "✉  " + D.email; }

  /* typing effect */
  (function typing() {
    const el = $("typed"); let r = 0, i = 0, del = false;
    const tick = () => {
      const word = D.roles[r];
      el.textContent = word.slice(0, i);
      if (!del && i === word.length) { del = true; return setTimeout(tick, 1400); }
      if (del && i === 0) { del = false; r = (r + 1) % D.roles.length; }
      i += del ? -1 : 1;
      setTimeout(tick, del ? 35 : 75);
    };
    tick();
  })();

  /* ---------- about ---------- */
  $("about-text").innerHTML = D.about.map((p) => `<p>${esc(p)}</p>`).join("");
  $("stats").innerHTML = D.stats.map((s) => `<div class="stat"><b data-count="${esc(s.value)}">${esc(s.value)}</b><span>${esc(s.label)}</span></div>`).join("");
  $("edu").innerHTML = D.education.map((e) => `
    <div class="edu-item"><h4>${esc(e.title)}</h4><p>${esc(e.place)}</p><p>${esc(e.note)}</p><span class="per mono">${esc(e.period)}</span></div>`).join("");

  /* ---------- experience ---------- */
  $("timeline").innerHTML = D.experience.map((x) => `
    <article class="t-item ${x.current ? "current" : ""}">
      <div class="t-head">
        <h4>${esc(x.role)} <span class="co">· ${esc(x.company)}</span>${x.current ? '<span class="badge">NOW</span>' : ""}</h4>
        ${x.period ? `<span class="t-per mono">${esc(x.period)}</span>` : ""}
      </div>
      <ul>${x.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
      ${x.link ? link(x.link, "View certificate ↗", "t-link") : ""}
    </article>`).join("");

  /* ---------- projects ---------- */
  $("projects-grid").innerHTML = D.projects.map((p) => `
    <article class="card">
      <div class="ico">${esc(p.icon)}</div>
      <h3>${esc(p.title)}</h3>
      <div class="subt mono">${esc(p.subtitle)}</div>
      <ul>${p.points.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
      <div class="tags">${p.tags.map((t) => `<span class="tag mono">${esc(t)}</span>`).join("")}</div>
      <div class="links">${link(p.code, "Source code ↗")}${link(p.demo, (p.demoLabel || "Live demo") + " ↗")}</div>
    </article>`).join("");
  document.querySelectorAll(".card").forEach((c) =>
    c.addEventListener("pointermove", (e) => {
      const r = c.getBoundingClientRect();
      c.style.setProperty("--mx", e.clientX - r.left + "px");
      c.style.setProperty("--my", e.clientY - r.top + "px");
    }));

  /* ---------- skills ---------- */
  $("skills-grid").innerHTML = D.skills.map((g) => `
    <div class="sk"><h4 class="mono">${esc(g.group)}</h4><div class="pills">${g.items.map((i) => `<span class="pill">${esc(i)}</span>`).join("")}</div></div>`).join("");

  /* ---------- certs + achievements ---------- */
  $("certs-grid").innerHTML = D.certifications.map((c) => `
    <a class="cert" href="${esc(c.link)}" target="_blank" rel="noopener">
      <small class="mono">${esc(c.issuer)}</small><h4>${esc(c.title)}</h4><span>View certificate ↗</span></a>`).join("");
  $("ach").innerHTML = D.achievements.map((a) => `
    <div class="ach-item"><div class="ico">${esc(a.icon)}</div><div><h4>${esc(a.title)}</h4><p>${esc(a.text)}</p></div></div>`).join("");

  $("f-text").textContent = `© ${new Date().getFullYear()} ${D.name} · Chennai, India`;

  /* ---------- UI behaviour ---------- */
  const nav = $("nav"), bar = $("progress"), links = $("links");
  $("burger").onclick = () => links.classList.toggle("open");
  links.addEventListener("click", () => links.classList.remove("open"));
  addEventListener("scroll", () => {
    nav.classList.toggle("scrolled", scrollY > 20);
    const h = document.documentElement;
    bar.style.width = (scrollY / (h.scrollHeight - h.clientHeight)) * 100 + "%";
  }, { passive: true });

  const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))), { threshold: 0.1 });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  const secs = [...document.querySelectorAll("main section[id]")];
  const spy = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) document.querySelectorAll("#links a").forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
  }), { rootMargin: "-45% 0px -50% 0px" });
  secs.forEach((s) => spy.observe(s));

  /* stat counters */
  const cio = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    const el = e.target, raw = el.dataset.count, n = parseFloat(raw);
    cio.unobserve(el);
    if (isNaN(n)) return;
    const dec = (raw.split(".")[1] || "").length, t0 = performance.now();
    (function step(t) {
      const k = Math.min((t - t0) / 1200, 1);
      el.textContent = (n * (1 - Math.pow(1 - k, 3))).toFixed(dec);
      if (k < 1) requestAnimationFrame(step);
    })(t0);
  }), { threshold: 0.6 });
  document.querySelectorAll("[data-count]").forEach((el) => cio.observe(el));
})();
