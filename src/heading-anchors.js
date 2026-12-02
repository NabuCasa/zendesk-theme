// Adds a ¶ link to every heading in article and community post bodies. Clicking
// it jumps to the heading (so the address bar holds a link straight to it) and
// copies that link to the clipboard.

import { ensureId } from "./article-toc";

const BODY_SELECTOR = ".article-body, .post-body";
const HEADING_SELECTOR = "h1, h2, h3, h4, h5, h6";
const COPIED_CLASS = "is-copied";

function copyLink(anchor) {
  const url = new URL(anchor.getAttribute("href"), window.location.href).href;

  if (!navigator.clipboard) return;

  navigator.clipboard.writeText(url).then(
    () => {
      anchor.classList.add(COPIED_CLASS);
      window.setTimeout(() => anchor.classList.remove(COPIED_CLASS), 1500);
    },
    () => {}
  );
}

function addAnchor(heading, usedIds) {
  const title = heading.textContent.trim();
  if (!title || heading.querySelector(".heading-anchor")) return;

  const id = ensureId(heading, usedIds);
  const anchor = document.createElement("a");

  anchor.className = "heading-anchor";
  anchor.href = `#${id}`;
  anchor.textContent = "¶";
  anchor.setAttribute("aria-label", `Link to this section: ${title}`);
  anchor.dataset.copiedLabel = "Link copied";
  anchor.addEventListener("click", () => copyLink(anchor));

  // A no-break space keeps the ¶ on the same line as the heading's last word
  heading.append(" ", anchor);
}

window.addEventListener("DOMContentLoaded", () => {
  const usedIds = new Set();

  document.querySelectorAll(BODY_SELECTOR).forEach((body) => {
    body
      .querySelectorAll(HEADING_SELECTOR)
      .forEach((heading) => addAnchor(heading, usedIds));
  });
});
