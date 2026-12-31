import { execFileSync } from "node:child_process";
import { posix } from "node:path";
import { defineConfig, fontProviders } from "astro/config";
import sitemap from "@astrojs/sitemap";
import starlight from "@astrojs/starlight";
import lunaria from "@lunariajs/starlight";
import starlightLinksValidator from "starlight-links-validator";
import {
  base,
  description,
  locales,
  productRepo,
  repo,
  sidebar,
  site,
  title,
} from "./wiki.config.mjs";

const moved = {
  "guides/sqlite": "configuration",
  "configuration/sqlite": "configuration",
  "configuration/embedding": "configuration",
  "configuration/workers-and-queues": "configuration",
  "configuration/enterprise": "configuration",
  "installation/build": "installation",
  "reference/rest-api": "configuration",
};

const font = (name, cssVariable, weight, fallbacks) => ({
  provider: fontProviders.fontsource(),
  name,
  cssVariable,
  fallbacks,
  weights: [weight],
  styles: ["normal"],
  subsets: ["latin", "latin-ext"],
  optimizedFallbacks: false,
});

// Date of the last commit that touched the page behind a URL.
const lastmod = (url) => {
  const slug = new URL(url).pathname.slice(base.length + 1).replace(/\/$/, "");
  const page = posix.join("src/content/docs", slug);
  const args = ["log", "-1", "--format=%cI", "--", `${page}.mdx`, `${page}/index.mdx`];
  return execFileSync("git", args, { encoding: "utf8" }).trim() || undefined;
};

export default defineConfig({
  site,
  base,
  // Moved pages keep their old URLs.
  redirects: Object.fromEntries(
    Object.entries(moved).flatMap(([from, to]) =>
      ["", "/ja"].map((locale) => [`${locale}/${from}`, `${base}${locale}/${to}/`]),
    ),
  ),
  fonts: [
    font("Inter", "--font-inter", "100 900", [
      "system-ui",
      "Hiragino Sans",
      "Hiragino Kaku Gothic ProN",
      "Noto Sans JP",
      "Yu Gothic",
      "Meiryo",
      "sans-serif",
    ]),
    font("JetBrains Mono", "--font-jetbrains-mono", "100 800", [
      "ui-monospace",
      "SFMono-Regular",
      "Menlo",
      "Consolas",
      "monospace",
    ]),
  ],
  integrations: [
    starlight({
      title,
      description,
      defaultLocale: "root",
      locales,
      routeMiddleware: "./src/seo.ts",
      lastUpdated: true,
      head: [
        {
          tag: "script",
          attrs: { async: true, src: "https://www.googletagmanager.com/gtm.js?id=GTM-NRFT6D3Z" },
        },
        {
          tag: "script",
          content: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`,
        },
        {
          tag: "meta",
          attrs: {
            name: "google-site-verification",
            content: "v6Gyq0gzJnbT1ZRFqvjesJfLA3iD73giYe62XRntZ1k",
          },
        },
      ],
      customCss: ["./src/styles/custom.css", "./src/styles/landing.css"],
      editLink: { baseUrl: `${repo}/edit/main/` },
      social: [{ icon: "github", label: "GitHub", href: productRepo }],
      sidebar,
      components: { Head: "./src/components/Head.astro" },
      plugins: [
        starlightLinksValidator(),
        ...(import.meta.env.PROD ? [lunaria({ route: "/localization" })] : []),
      ],
    }),
    // Replaces Starlight's default sitemap to add dates and leave out the translation dashboard.
    sitemap({
      i18n: { defaultLocale: "root", locales: { root: "en", ja: "ja" } },
      filter: (url) => !url.endsWith("/localization/"),
      serialize: (item) => ({ ...item, lastmod: lastmod(item.url) }),
    }),
  ],
});
