/**
 * Anchor id for a docs heading. The static build and the browser both use this,
 * so a shared #link points at the same place before and after scripts load.
 * @param {string} text Heading text without markup
 * @param {Map<string, number>} used Ids already taken on the page; updated here
 */
export function headingSlug(text, used) {
  const base = text.toLowerCase().trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-") || "section";
  const count = used.get(base) || 0;
  used.set(base, count + 1);
  return count ? `${base}-${count + 1}` : base;
}
