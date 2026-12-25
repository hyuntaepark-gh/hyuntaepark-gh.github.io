(function () {
  "use strict";
  const slug = new URLSearchParams(window.location.search).get("slug");
  const match = Array.from(document.querySelectorAll("[data-case-slug]")).find(
    link => link.dataset.caseSlug === slug
  );
  if (match) window.location.replace(match.href);
})();
