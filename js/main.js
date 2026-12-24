(() => {
  "use strict";

  const content = window.PORTFOLIO_CONTENT;

  if (!content) {
    console.error("Portfolio content could not be loaded from data/content.js.");
    return;
  }

  const select = (selector, parent = document) => parent.querySelector(selector);
  const selectAll = (selector, parent = document) => [...parent.querySelectorAll(selector)];

  const createLink = (label, url, className = "") => {
    const link = document.createElement("a");
    link.textContent = label;
    link.href = url;
    if (className) link.className = className;

    if (/^https?:\/\//i.test(url)) {
      link.target = "_blank";
      link.rel = "noreferrer";
    }

    return link;
  };

  const hasItems = (items) => Array.isArray(items) && items.length > 0;

  function renderSiteMetadata() {
    document.title = content.site.pageTitle;
    select('meta[name="description"]').content = content.site.description;
    select('meta[property="og:title"]').content = content.site.pageTitle;
    select('meta[property="og:description"]').content = content.site.description;
    select("[data-current-year]").textContent = new Date().getFullYear();
    select("[data-footer-note]").textContent = content.footer.note;
  }

  function renderProfile() {
    const profile = content.profile;
    const photo = select("[data-profile-photo]");
    const email = select("[data-email]");
    const biography = select("[data-biography]");
    const socialLinks = select("[data-social-links]");

    select("[data-profile-name]").textContent = profile.name;
    select("[data-profile-credentials]").textContent = profile.credentials;
    select("[data-profile-credentials]").hidden = !profile.credentials;
    select("[data-profile-role]").textContent = profile.role;

    photo.src = profile.photo;
    photo.alt = `Portrait of ${profile.name}`;
    email.href = `mailto:${profile.email}`;
    email.textContent = profile.emailDisplay || profile.email;

    biography.replaceChildren();
    profile.biography.forEach((paragraph) => {
      const element = document.createElement("p");
      element.textContent = paragraph;
      biography.append(element);
    });

    socialLinks.replaceChildren();
    profile.socialLinks
      .filter((item) => item.label && item.url)
      .forEach((item) => socialLinks.append(createLink(item.label, item.url)));
  }

  function renderUpdates() {
    const list = select("[data-updates-list]");
    list.replaceChildren();

    content.updates.forEach((update) => {
      const article = document.createElement("article");
      const date = document.createElement("time");
      const text = document.createElement("p");

      article.className = "update-item";
      date.textContent = `[${update.date}]`;
      text.append(document.createTextNode(update.description));

      if (hasItems(update.links)) {
        const links = document.createElement("span");
        links.className = "inline-links";
        update.links
          .filter((item) => item.label && item.url)
          .forEach((item) => links.append(createLink(item.label, item.url)));
        text.append(" ", links);
      }

      article.append(date, text);
      list.append(article);
    });
  }

  function renderProjects() {
    const list = select("[data-project-list]");
    list.replaceChildren();

    content.projects.forEach((project) => {
      const article = document.createElement("article");
      const imageLink = createLink("", project.links[0]?.url || "#", "project-image-link");
      const image = document.createElement("img");
      const copy = document.createElement("div");
      const title = document.createElement("h3");
      const authors = document.createElement("p");
      const meta = document.createElement("p");
      const links = document.createElement("div");
      const summary = document.createElement("p");
      const technologies = document.createElement("p");

      article.className = "project-item";
      copy.className = "project-copy";
      image.className = "project-image";
      image.src = project.image;
      image.alt = project.imageAlt || "";
      image.loading = "lazy";
      image.width = 1366;
      image.height = 768;
      imageLink.setAttribute("aria-label", `Open ${project.title}`);
      imageLink.replaceChildren(image);

      title.append(createLink(project.title, project.links[0]?.url || "#"));
      authors.className = "project-authors";
      authors.textContent = project.authors.join(", ");
      meta.className = "project-meta";
      meta.append(document.createTextNode(`${project.type}, ${project.year}`));

      if (project.highlight) {
        const highlight = document.createElement("span");
        highlight.className = "project-highlight";
        highlight.textContent = ` (${project.highlight})`;
        meta.append(highlight);
      }

      links.className = "project-links";
      project.links
        .filter((item) => item.label && item.url)
        .forEach((item) => links.append(createLink(item.label, item.url)));

      summary.className = "project-summary";
      const summaryLabel = document.createElement("strong");
      summaryLabel.textContent = "TL;DR: ";
      summary.append(summaryLabel, document.createTextNode(project.summary));

      technologies.className = "project-technologies";
      technologies.textContent = project.technologies.join(" · ");

      copy.append(title, authors, meta, links, summary, technologies);
      article.append(imageLink, copy);
      list.append(article);
    });
  }

  function renderWriting() {
    const section = select("[data-writing-section]");
    const list = select("[data-writing-list]");

    if (!hasItems(content.writing)) {
      section.hidden = true;
      return;
    }

    section.hidden = false;
    list.replaceChildren();

    content.writing.forEach((entry) => {
      const article = document.createElement("article");
      const date = document.createElement("time");
      const copy = document.createElement("div");
      const title = document.createElement("h3");
      const summary = document.createElement("p");

      article.className = "writing-item";
      date.textContent = entry.date;
      title.append(createLink(entry.title, entry.url));
      summary.textContent = entry.summary;
      copy.append(title, summary);
      article.append(date, copy);
      list.append(article);
    });
  }

  function renderExperience() {
    const list = select("[data-experience-list]");
    list.replaceChildren();

    content.experience.forEach((entry) => {
      const article = document.createElement("article");
      const period = document.createElement("p");
      const copy = document.createElement("div");
      const title = document.createElement("h3");
      const organisation = document.createElement("p");
      const description = document.createElement("p");
      const type = document.createElement("span");

      article.className = "experience-item";
      period.className = "experience-period";
      copy.className = "experience-copy";
      organisation.className = "organisation";
      description.className = "experience-description";
      type.className = "experience-type";

      period.textContent = entry.period;
      title.textContent = entry.title;
      type.textContent = `${entry.type}: `;

      if (entry.url) {
        organisation.append(type, createLink(entry.organisation, entry.url));
      } else {
        organisation.append(type, document.createTextNode(entry.organisation));
      }

      description.textContent = entry.description;
      copy.append(title, organisation, description);
      article.append(period, copy);
      list.append(article);
    });
  }

  function renderCertifications() {
    const list = select("[data-certifications-list]");
    list.replaceChildren();

    content.certifications.forEach((entry) => {
      const article = document.createElement("article");
      const issuer = document.createElement("p");
      const title = document.createElement("h3");
      const date = document.createElement("p");

      article.className = "certification-item";
      issuer.className = "certification-issuer";
      date.className = "certification-date";
      issuer.textContent = entry.issuer;
      title.textContent = entry.title;
      date.textContent = entry.date;
      if (!entry.date) date.hidden = true;

      article.append(issuer, title, date);
      list.append(article);
    });
  }

  function setupNavigation() {
    const header = select("[data-site-header]");
    const menuButton = select("[data-menu-button]");
    const nav = select("[data-primary-nav]");
    const links = selectAll("[data-nav-link]");
    const sections = links
      .map((link) => select(link.getAttribute("href")))
      .filter(Boolean);

    const closeMenu = () => {
      nav.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
      document.body.classList.remove("menu-open");
    };

    menuButton.addEventListener("click", () => {
      const willOpen = menuButton.getAttribute("aria-expanded") !== "true";
      nav.classList.toggle("is-open", willOpen);
      menuButton.setAttribute("aria-expanded", String(willOpen));
      menuButton.setAttribute("aria-label", willOpen ? "Close navigation" : "Open navigation");
      document.body.classList.toggle("menu-open", willOpen);
    });

    links.forEach((link) => link.addEventListener("click", closeMenu));
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth > 720) closeMenu();
    });

    const updateHeader = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? Math.min(1, window.scrollY / maxScroll) : 0;
      select("[data-scroll-progress]").style.transform = `scaleX(${progress})`;
    };
    window.addEventListener("scroll", updateHeader, { passive: true });
    updateHeader();

    if (!("IntersectionObserver" in window)) return;

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          links.forEach((link) => {
            const active = link.getAttribute("href") === `#${entry.target.id}`;
            link.classList.toggle("is-active", active);
            if (active) link.setAttribute("aria-current", "location");
            else link.removeAttribute("aria-current");
          });
        });
      },
      { rootMargin: "-18% 0px -70%", threshold: 0 }
    );

    sections.forEach((section) => sectionObserver.observe(section));
  }

  renderSiteMetadata();
  renderProfile();
  renderUpdates();
  renderProjects();
  renderWriting();
  renderExperience();
  renderCertifications();
  setupNavigation();
})();
