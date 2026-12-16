// The shared header, documentation navigation and footer used throughout the site.

import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

import { rel } from "./html.mjs";
import { SITE_ROOT } from "./sources.mjs";

const PRIMARY_NAV = [
  ["Why RIM", "index.html#uses"],
  ["How to use RIM", "how-to/index.html"],
  ["Docs", "docs/index.html"],
];

/** Where the header's Download button leads. */
const DOWNLOAD_HREF = "index.html#download";

/**
 * The handwritten pages whose shared header and footer the build writes, each with the main
 * navigation entry it is the page of.
 */
export const HANDWRITTEN = [
  { file: "index.html", current: "Why RIM" },
  { file: "how-it-works/index.html", current: null },
  { file: "how-to/index.html", current: "How to use RIM" },
];

const DOCS_NAV = [
  ["Overview", "docs/index.html"],
  ["Self-host", "docs/self-hosting.html"],
  ["Configure", "configure/index.html"],
  ["Plugins", "plugins/index.html"],
  ["API", "api/index.html"],
  ["Specs", "specs/index.html"],
];

/** The project's main repository on GitHub, linked from the header of every page. */
const GITHUB_URL = "https://github.com/rim-platform/rim-server";
/** The GitHub mark (Octicons mark-github, MIT). */
const GITHUB_MARK =
  "M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z";

/** The site header; `current` names the main navigation entry the page belongs to. */
export function renderHeader(link, current = null) {
  const links = PRIMARY_NAV.map(([text, href]) => {
    const mark = text === current ? ' aria-current="location"' : "";
    return `      <a href="${link(href)}"${mark}>${text}</a>`;
  }).join("\n");
  return `<header class="site-header">
  <div class="container header-inner">
    <a class="brand" href="${link("index.html")}" aria-label="RIM home"><img src="${link("assets/rim-lockup-glow-inverse.svg")}" alt="" width="98" height="58"></a>
    <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="site-navigation">Menu</button>
    <nav class="site-nav" id="site-navigation" data-open="false" aria-label="Main navigation">
${links}
      <a class="nav-github" href="${GITHUB_URL}"><svg aria-hidden="true" viewBox="0 0 16 16" width="15" height="15"><path fill="currentColor" d="${GITHUB_MARK}"/></svg>GitHub</a>
    </nav>
    <a class="header-download" href="${link(DOWNLOAD_HREF)}">Download</a>
  </div>
</header>`;
}

export function renderDocsNav(link, currentPage) {
  const links = DOCS_NAV.map(([text, href]) => {
    const current = currentPage === href ? ' aria-current="page"' : "";
    return `<a href="${link(href)}"${current}>${text}</a>`;
  }).join("\n");
  return `<div class="docs-navigation"><nav class="container docs-links" aria-label="Documentation"><span>Documentation</span>${links}</nav></div>`;
}

export function renderFooter(link, source = "") {
  return `<footer class="site-footer container"><span class="footer-brand"><img src="${link("assets/rim-lockup-glow-inverse.svg")}" alt="RIM" width="46" height="27"> · Apache-2.0</span><span>Open source. Decentralized. Yours to shape.</span><a href="https://github.com/rim-platform">Explore the source ↗</a></footer>${source ? `\n<p class="source-provenance container">${source}</p>` : ""}`;
}

/** Writes only the marked shared header and footer blocks of each handwritten page. */
export function writeHandwrittenChrome() {
  for (const page of HANDWRITTEN) {
    const file = path.join(SITE_ROOT, page.file);
    let html = readFileSync(file, "utf8");
    const link = (href) => {
      if (page.file === "index.html" && href.startsWith("index.html#")) return href.slice("index.html".length);
      return rel(page.file, href);
    };
    for (const [name, content] of [["header", renderHeader(link, page.current)], ["footer", renderFooter(link)]]) {
      const start = `<!-- site-${name}:start -->`;
      const end = `<!-- site-${name}:end -->`;
      const pattern = new RegExp(`${start}[\\s\\S]*?${end}`);
      if (!pattern.test(html)) throw new Error(`${page.file}: missing shared ${name} markers`);
      html = html.replace(pattern, () => `${start}\n${content}\n${end}`);
    }
    if (html !== readFileSync(file, "utf8")) writeFileSync(file, html);
  }
}
