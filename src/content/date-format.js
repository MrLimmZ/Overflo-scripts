// src/content/date-format.js
// Éléments [data-date-format] : "4.8.2026" -> "4 August 2026" (format britannique,
// mois en toutes lettres, demandé par la revue de contenu client).

const DATE_PATTERN = /^(\d{1,2})\.(\d{1,2})\.(\d{4})$/;

export const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export function formatDates(root = document) {
  root.querySelectorAll("[data-date-format]").forEach((el) => {
    const text = el.textContent.trim();
    const match = text.match(DATE_PATTERN);
    if (!match) return;

    const [, day, month, year] = match;
    const monthName = MONTHS[Number(month) - 1];
    if (!monthName) return;

    el.textContent = `${Number(day)} ${monthName} ${year}`;
  });
}
