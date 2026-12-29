import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import starlightKbd from "starlight-kbd";
import lunaria from "@lunariajs/starlight";
import starlightLinksValidator from "starlight-links-validator";
import starlightGroupPages from "starlight-group-pages";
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

export default defineConfig({
  site,
  base,
  // Moved pages keep their old URLs.
  redirects: {
    "/guides/sqlite": "/wiki/configuration/",
    "/ja/guides/sqlite": "/wiki/ja/configuration/",
    "/configuration/sqlite": "/wiki/configuration/",
    "/ja/configuration/sqlite": "/wiki/ja/configuration/",
    "/configuration/embedding": "/wiki/configuration/",
    "/ja/configuration/embedding": "/wiki/ja/configuration/",
    "/configuration/workers-and-queues": "/wiki/configuration/",
    "/ja/configuration/workers-and-queues": "/wiki/ja/configuration/",
    "/configuration/enterprise": "/wiki/configuration/",
    "/ja/configuration/enterprise": "/wiki/ja/configuration/",
    "/installation/build": "/wiki/installation/",
    "/ja/installation/build": "/wiki/ja/installation/",
    "/reference/rest-api": "/wiki/configuration/",
    "/ja/reference/rest-api": "/wiki/ja/configuration/",
  },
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
      plugins: [
        starlightGroupPages(),
        starlightLinksValidator(),
        starlightKbd({
          globalPicker: false,
          types: [{ id: "linux", label: "Linux", default: true }],
        }),
        ...(import.meta.env.PROD ? [lunaria({ route: "/localization" })] : []),
      ],
    }),
  ],
});
