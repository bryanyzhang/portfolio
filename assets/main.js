const content = window.portfolioContent;

const el = (tag, className, text) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
};

const appendLinks = (container, links, className = "") => {
  links.forEach((link) => {
    const anchor = el("a", className, link.label);
    anchor.href = link.href;
    if (link.href.startsWith("http")) {
      anchor.target = "_blank";
      anchor.rel = "noopener noreferrer";
    }
    container.append(anchor);
  });
};

const renderProjects = () => {
  const container = document.querySelector("#project-list");

  content.projects.forEach((project, index) => {
    const article = el("article", "project");
    const count = el("div", "project-count", String(index + 1).padStart(2, "0"));
    const copy = el("div", "project-copy");
    const notes = el("div", "project-notes");
    const links = el("div", "project-links");

    if (project.role) {
      copy.append(el("p", "meta", project.role));
    }
    copy.append(el("h3", "", project.name), el("p", "project-summary", project.description));

    project.notes.forEach((text) => {
      notes.append(el("p", "", text));
    });

    copy.append(notes);
    if (project.links.length > 0) {
      appendLinks(links, project.links, "button secondary");
      copy.append(links);
    }

    article.append(count, copy);
    container.append(article);
  });
};

const renderContact = () => {
  appendLinks(document.querySelector("#contact-links"), content.links);
};

renderProjects();
renderContact();
