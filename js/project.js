(function () {
  const year = document.getElementById("year");
  if (year) {
    year.textContent = new Date().getFullYear();
  }

  const root = document.getElementById("project-root");
  if (!root) {
    return;
  }

  const params = new URLSearchParams(window.location.search);
  const slug = params.get("project") || PORTFOLIO.projects[0].slug;
  const project = getProject(slug);

  if (!project) {
    root.innerHTML = `
      <section class="project-header reveal in-view">
        <p class="eyebrow">Project not found</p>
        <h1>The requested project does not exist.</h1>
        <a class="inline-link" href="index.html#work">Return to Work</a>
      </section>
    `;
    return;
  }

  document.title = `${project.title} | Sarita Schneider`;

  const [start, end] = project.pageRange;
  const pages = [];
  for (let page = start; page <= end; page += 1) {
    pages.push(page);
  }

  const index = getProjectIndex(project.slug);
  const previous = index > 0 ? PORTFOLIO.projects[index - 1] : null;
  const next = index < PORTFOLIO.projects.length - 1 ? PORTFOLIO.projects[index + 1] : null;

  root.innerHTML = `
    <section class="project-header reveal in-view">
      <p class="eyebrow">${project.category}</p>
      <h1>${project.title}</h1>
      <p class="project-subhead">${project.year} | ${project.duration}</p>
      <p>${project.summary}</p>
      <div class="project-points">
        <article class="point-card">
          <h2>Challenge</h2>
          <p>${project.challenge}</p>
        </article>
        <article class="point-card">
          <h2>Outcome</h2>
          <p>${project.outcome}</p>
        </article>
      </div>
      <ul class="skill-list">
        ${project.skills.map((skill) => `<li>${skill}</li>`).join("")}
      </ul>
    </section>

    <section class="gallery reveal in-view" aria-label="Project pages from PDF portfolio">
      ${pages
        .map(
          (page, idx) => `
            <figure class="gallery-item">
              <img src="${makePagePath(page)}" alt="${project.title} process page ${idx + 1}" loading="lazy" />
            </figure>
          `
        )
        .join("")}
    </section>

    <nav class="project-nav reveal in-view" aria-label="Project navigation">
      ${
        previous
          ? `<a class="project-nav-link" href="project.html?project=${encodeURIComponent(previous.slug)}"><- ${previous.title}</a>`
          : "<span></span>"
      }
      <a class="project-nav-link" href="index.html#work">All Projects</a>
      ${
        next
          ? `<a class="project-nav-link" href="project.html?project=${encodeURIComponent(next.slug)}">${next.title} -></a>`
          : "<span></span>"
      }
    </nav>
  `;
})();
