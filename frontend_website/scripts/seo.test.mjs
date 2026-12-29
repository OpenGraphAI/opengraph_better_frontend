import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { contentPages, docsPages, sitePaths, siteUrl } from "../src/site-metadata.js";
import { renderLlmsText } from "./llms-text.mjs";
import { renderDoc } from "./seo-pages.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const read = (path) => readFileSync(resolve(root, path), "utf8");
const docsTemplate = read("docs/index.html");
const docsFiles = readdirSync(resolve(root, "docs/content"), { recursive: true })
  .map((file) => String(file).replaceAll("\\", "/"))
  .filter((file) => file.endsWith(".md") && file !== "SUMMARY.md")
  .sort();

test("every docs file has metadata and a place in the sidebar", () => {
  assert.deepEqual(docsPages.map((page) => page.source).sort(), docsFiles);
  const listed = [...read("docs/content/SUMMARY.md").matchAll(/^\* \[[^\]]+]\(([^)]+)\)$/gm)].map((match) => match[1]);
  assert.deepEqual(listed, docsPages.map((page) => page.source), "SUMMARY.md and docsPages must share one order");
});

test("titles and descriptions are unique and short enough for search results", () => {
  const pages = [...docsPages, ...contentPages];
  for (const field of ["title", "description"]) {
    assert.equal(new Set(pages.map((page) => page[field])).size, pages.length, `duplicate ${field}`);
  }
  for (const page of pages) assert.ok(page.description.length <= 165, `${page.path}: ${page.description.length} characters`);
});

test("templates and robots.txt name the same host as the canonical URLs", () => {
  const bareHost = siteUrl.replace("://www.", "://");
  for (const file of ["index.html", "page.html", "docs/index.html", "public/robots.txt"]) {
    assert.ok(!read(file).includes(bareHost), `${file} links to ${bareHost}, which only forwards its root`);
  }
  assert.match(read("public/robots.txt"), new RegExp(`Sitemap: ${siteUrl}/sitemap.xml`));
});

test("links inside the docs, FAQ and product copy reach a real page", () => {
  const known = new Set(sitePaths);
  const sources = ["content/faq.md", ...contentPages.map((page) => `content/${page.source}`)];
  for (const file of sources) {
    for (const [, href] of read(file).matchAll(/]\((\/[^)#]*)/g)) assert.ok(known.has(href), `${file}: ${href}`);
  }
  for (const page of docsPages) {
    const html = renderDoc(docsTemplate, page, root);
    const article = html.match(/<article[^>]*>(.*?)<\/article>/s)[1];
    assert.ok(!/href="[^"]*\.md"/.test(article.replace(/href="https?:[^"]*"/g, "")), `${page.source}: unresolved .md link`);
    for (const [, href] of article.matchAll(/href="(\/[^"#]*)/g)) assert.ok(known.has(href), `${page.source}: ${href}`);
  }
});

test("static docs pages carry unique heading anchors and their own canonical", () => {
  for (const page of docsPages) {
    const html = renderDoc(docsTemplate, page, root);
    const article = html.match(/<article[^>]*>(.*?)<\/article>/s)[1];
    const ids = [...article.matchAll(/<h[23] id="([^"]+)"/g)].map((match) => match[1]);
    assert.ok(ids.length > 0, `${page.source}: no anchored headings`);
    assert.equal(ids.length, [...article.matchAll(/<h[23]\b/g)].length, `${page.source}: heading without an id`);
    assert.equal(new Set(ids).size, ids.length, `${page.source}: duplicate heading id`);
    assert.ok(html.includes(`<link rel="canonical" href="${siteUrl}${page.path}"`), page.source);
  }
});

test("llms.txt lists every page", () => {
  const text = renderLlmsText();
  for (const page of [...docsPages, ...contentPages]) assert.ok(text.includes(`${siteUrl}${page.path})`), page.path);
});
