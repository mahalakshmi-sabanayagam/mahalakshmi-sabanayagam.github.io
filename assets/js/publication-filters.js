(() => {
  const page = document.querySelector(".publications-page");
  if (!page) return;

  const filters = page.querySelector(".pub-filters");
  const buttons = filters.querySelectorAll("[data-topic]");
  const publications = page.querySelectorAll("[data-publication-topics]");
  const groups = page.querySelectorAll("[data-publication-group]");
  const status = page.querySelector("[data-publication-status]");
  const empty = page.querySelector("[data-publication-empty]");

  function selectTopic(topic) {
    for (const button of buttons) {
      button.setAttribute("aria-pressed", String(button.dataset.topic === topic));
    }

    let visible = 0;
    for (const publication of publications) {
      const topics = publication.dataset.publicationTopics.split(/\s+/);
      const matches = topic === "all" || topics.includes(topic);
      publication.hidden = !matches;
      if (matches) visible += 1;
    }

    for (const group of groups) {
      group.hidden = !group.querySelector("[data-publication-topics]:not([hidden])");
    }

    empty.hidden = visible !== 0;
    status.textContent = visible === 1 ? "1 publication shown." : `${visible} publications shown.`;
  }

  for (const button of buttons) {
    button.addEventListener("click", () => selectTopic(button.dataset.topic));
  }
  filters.hidden = false;
})();
