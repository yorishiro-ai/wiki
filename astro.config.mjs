import { defineConfig, fontProviders } from "astro/config";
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
      routeMiddleware: "./src/social-preview.ts",
      lastUpdated: true,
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
  ],
});
