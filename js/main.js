(function () {
  const grid = document.getElementById("project-grid");
  const year = document.getElementById("year");
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.getElementById("main-nav");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const expanded = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!expanded));
      nav.classList.toggle("open", !expanded);
    });
  }

  if (!grid || !PORTFOLIO?.projects?.length) {
    return;
  }

  const cards = PORTFOLIO.projects
    .map((project) => {
      const cover = makePagePath(project.coverPage);
      return `
        <article class="project-card reveal">
          <a class="project-card-link" href="project.html?project=${encodeURIComponent(project.slug)}" aria-label="Open ${project.title} case study">
            <div class="project-image-wrap">
              <img src="${cover}" alt="${project.title} cover" loading="lazy" />
            </div>
            <div class="project-content">
              <p class="project-meta">${project.year} | ${project.duration}</p>
              <h3>${project.title}</h3>
              <p>${project.shortDescription}</p>
              <span class="chip">${project.category}</span>
            </div>
          </a>
        </article>
      `;
    })
    .join("");

  grid.innerHTML = cards;

  if (!("IntersectionObserver" in window)) {
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("in-view"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
})();
