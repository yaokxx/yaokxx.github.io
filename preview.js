// The links still reach the publications and papers without dialog support.
const dialog = document.querySelector("dialog");
if (dialog.showModal) {
  const detail = dialog.querySelector(".detail");

  function openPaper(paper) {
    const copy = selector => paper.querySelector(selector).cloneNode(true);
    const venue = copy(".venue");
    venue.prepend(paper.closest(".year").querySelector("h3").textContent + " · ");
    const title = document.createElement("h2");
    title.id = "detail-title";
    title.textContent = paper.querySelector("h4").textContent;
    const image = copy("img");
    image.loading = "eager";
    const summary = copy(".summary");
    summary.hidden = false;
    detail.replaceChildren(venue, title, copy(".authors"), image, summary, copy(".links"));
    dialog.setAttribute("aria-labelledby", title.id);
    dialog.showModal();
    dialog.scrollTop = 0;
  }

  for (const link of document.querySelectorAll(".feature, article h4 a")) {
    const paper = link.closest("article") || document.querySelector(link.hash);
    link.setAttribute("aria-haspopup", "dialog");
    link.addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
      event.preventDefault();
      openPaper(paper);
    });
  }

  dialog.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  });
}
