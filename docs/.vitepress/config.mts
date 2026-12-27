import { existsSync, readdirSync, readFileSync } from "node:fs";
import { basename, dirname, join, posix } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig, type DefaultTheme } from "vitepress";

// The site is served from a subpath on GitHub Pages; PR previews override this.
const base = process.env.DOCS_BASE ?? "/generate-changelog/";
const root = join(dirname(fileURLToPath(import.meta.url)), "..");

/** All markdown files under `dir` as posix paths relative to the docs root. */
function markdownFiles(dir: string): string[] {
  return readdirSync(join(root, dir), { withFileTypes: true }).flatMap((e) => {
    const path = `${dir}/${e.name}`;
    if (e.isDirectory()) return markdownFiles(path);
    return e.name.endsWith(".md") ? [path] : [];
  });
}

/** Emit `foo.md` as `foo/index.html` so the URLs match the old site (`/foo/`). */
function buildRewrites(): Record<string, string> {
  const rewrites: Record<string, string> = {};
  const pages = [
    ...["tutorials", "howtos", "reference", "explanation"].flatMap((s) => markdownFiles(s)),
    "CHANGELOG.md",
    "CONTRIBUTING.md",
  ];
  for (const page of pages) {
    if (basename(page) !== "index.md") rewrites[page] = page.replace(/\.md$/, "/index.md");
  }
  return rewrites;
}

const rewrites = buildRewrites();
const sourceOf: Record<string, string> = Object.fromEntries(Object.entries(rewrites).map(([src, out]) => [out, src]));

const apiPath = join(root, ".vitepress", "api-sidebar.json");
const apiSidebar: DefaultTheme.SidebarItem[] = existsSync(apiPath) ? JSON.parse(readFileSync(apiPath, "utf8")) : [];

const items = (dir: string, pages: [string, string][]): DefaultTheme.SidebarItem[] =>
  pages.map(([text, page]) => ({ text, link: `/${dir}/${page}/` }));

const sidebar: DefaultTheme.Sidebar = {
  "/howtos/": [
    {
      text: "How Tos",
      link: "/howtos/",
      items: items("howtos", [
        ["Configuration", "configuration"],
        ["Recipes", "recipes"],
        ["Conventional commits", "conventional-commits"],
        ["Release hinting", "release-hinting"],
        ["Releasing", "releasing"],
      ]),
    },
  ],
  "/reference/api/": [
    { text: "Reference", link: "/reference/" },
    { text: "API", items: apiSidebar },
  ],
  "/reference/": [
    {
      text: "Reference",
      link: "/reference/",
      items: [
        { text: "Command line", link: "/reference/cli/" },
        {
          text: "Actions",
          link: "/reference/actions/",
          items: items("reference/actions", [
            ["File processing", "file_processing"],
            ["Metadata", "metadata"],
            ["Shell", "shell"],
            ["Text processing", "text_processing"],
          ]),
        },
        {
          text: "Templating",
          items: items("reference/templating", [
            ["Templates", "templates"],
            ["Changelog context", "changelog-context"],
            ["Version context", "version-context"],
            ["Commit context", "commit-context"],
          ]),
        },
        { text: "API", link: "/reference/api/" },
      ],
    },
  ],
};

export default defineConfig({
  title: "Generate Changelog",
  description: "Use your commit log to make a beautiful changelog file.",
  base,
  rewrites,
  lastUpdated: true,
  head: [["link", { rel: "icon", href: `${base}favicon.png` }]],
  markdown: {
    config: (md) => {
      // `foo.md` is emitted as `foo/index.html`, which would resolve relative links one level too deep.
      // Resolve internal links from the source location and point them at the emitted URL
      // (`/foo/`), which is what the dead-link checker expects for rewritten pages.
      md.core.ruler.push("absolute-md-links", (state) => {
        // `env.relativePath` is the rewritten path; map it back to the source file.
        const relativePath = state.env.relativePath as string;
        const source = sourceOf[relativePath] ?? relativePath;
        for (const block of state.tokens) {
          for (const token of block.children ?? []) {
            if (token.type !== "link_open") continue;
            const href = token.attrGet("href");
            if (!href || /^(#|[a-z][a-z0-9+.-]*:|\/\/)/i.test(href)) continue;
            const [, path, hash] = href.match(/^([^?#]*)(.*)$/)!;
            if (!path) continue;
            const abs = path.startsWith("/") ? path : posix.join("/", posix.dirname(source), path);
            const stem = abs.replace(/\.md$/, "").replace(/\/$/, "");
            if (rewrites[`${stem.slice(1)}.md`]) token.attrSet("href", `${stem}/${hash}`);
            else if (path.endsWith(".md")) token.attrSet("href", abs + hash);
          }
        }
      });
    },
  },
  themeConfig: {
    logo: "/logo.svg",
    nav: [
      { text: "Tutorials", link: "/tutorials/getting-started/" },
      { text: "How Tos", link: "/howtos/" },
      { text: "Reference", link: "/reference/" },
      { text: "Explanation", link: "/explanation/" },
      { text: "Changelog", link: "/CHANGELOG/" },
      { text: "Contributing", link: "/CONTRIBUTING/" },
    ],
    sidebar,
    search: { provider: "local" },
    editLink: {
      pattern: "https://github.com/callowayproject/generate-changelog/edit/master/docs/:path",
    },
    socialLinks: [{ icon: "github", link: "https://github.com/callowayproject/generate-changelog" }],
    footer: { copyright: "Copyright © 2026 Corey Oordt" },
  },
});
