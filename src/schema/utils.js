// src/schema/utils.js
import { MONTHS } from "../content/date-format.js";

export function hasBarbaNamespace(root, name) {
  return Boolean(
    root?.dataset?.barbaNamespace === name ||
      root?.querySelector?.(`[data-barba-namespace="${name}"]`),
  );
}

export function pathnameStartsWith(prefix) {
  return window.location.pathname.startsWith(prefix);
}

export function isRealUrl(url) {
  return Boolean(url) && url !== "#" && !url.startsWith("#");
}
// "4.8.2026", "04/08/2026" ou "4 August 2026" (sortie de formatDates) -> "2026-08-04".
export function parseDmyDate(text) {
  const value = (text || "").trim();

  const numeric = value.match(/^(\d{1,2})[./](\d{1,2})[./](\d{4})$/);
  if (numeric) {
    const [, day, month, year] = numeric;
    return `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
  }

  const written = value.match(/^(\d{1,2}) ([A-Za-z]+) (\d{4})$/);
  if (written) {
    const [, day, monthName, year] = written;
    const monthIndex = MONTHS.findIndex((m) => m.toLowerCase() === monthName.toLowerCase());
    if (monthIndex === -1) return null;
    return `${year}-${String(monthIndex + 1).padStart(2, "0")}-${day.padStart(2, "0")}`;
  }

  return null;
}

export function getBreadcrumbEntities(root, selector = ".breadcrumbs") {
  const nav = root.querySelector(selector);
  if (!nav) return [];

  const items = Array.from(nav.querySelectorAll("a")).map((a) => ({
    name: a.textContent.trim(),
    url: a.href,
  }));

  const activeText = nav.querySelector(".breadcrumbs-active")?.textContent?.trim();
  if (activeText) items.push({ name: activeText, url: window.location.href });

  return items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: item.url,
  }));
}

export function getFaqEntities(root, scopeSelector) {
  const scope = scopeSelector ? root.querySelector(scopeSelector) : root;
  if (!scope) return [];

  return Array.from(scope.querySelectorAll(".collapse-item"))
    .map((item) => {
      const question = item.querySelector(".collapse-item-question")?.textContent?.trim();
      const answer = item.querySelector(".collapse-item-answer")?.textContent?.trim();
      if (!question || !answer) return null;

      return {
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      };
    })
    .filter(Boolean);
}

export function injectGraph(graph) {
  document.getElementById("schema-dynamic")?.remove();
  if (!graph.length) return;

  const script = document.createElement("script");
  script.type = "application/ld+json";
  script.id = "schema-dynamic";
  script.textContent = JSON.stringify({ "@context": "https://schema.org", "@graph": graph });
  document.head.appendChild(script);
}