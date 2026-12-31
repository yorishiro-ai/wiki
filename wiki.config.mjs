// Site settings and sidebar navigation.

export const title = "Yorishiro Wiki";
export const description = "User guide, configuration, and operations for Yorishiro (依り代).";
export const site = "https://yorishiro-ai.github.io";
export const base = "/wiki";
export const repo = "https://github.com/yorishiro-ai/wiki";
export const productRepo = "https://github.com/yorishiro-ai/yorishiro";
export const productVersion = "20261231-1";

// The root locale is served without a URL prefix. Every other locale lives under `/<code>/`.
export const locales = {
  root: { label: "English", lang: "en" },
  ja: { label: "日本語", lang: "ja" },
};

export const sidebar = [
  {
    label: "For users",
    translations: { ja: "利用者向け" },
    items: [
      { slug: "guides", label: "Overview", translations: { ja: "概要" } },
      { slug: "guides/connect" },
      { slug: "guides/authentication" },
      { slug: "guides/using-yorishiro" },
      { slug: "guides/templates" },
      { slug: "guides/import-export" },
    ],
  },
  {
    label: "For tenant administrators",
    translations: { ja: "テナント管理者向け" },
    items: [
      { slug: "guides/access-management" },
      { slug: "guides/api-keys" },
      { slug: "operations/tenant-retirement" },
    ],
  },
  {
    label: "For server operators",
    translations: { ja: "サーバー運用者向け" },
    items: [
      {
        label: "Installation",
        translations: { ja: "インストール" },
        items: [{ autogenerate: { directory: "installation" } }],
      },
      { slug: "configuration" },
      { slug: "operations", label: "Operations overview", translations: { ja: "運用の概要" } },
      { slug: "operations/queue-publisher-cutover" },
      { slug: "operations/queue-start-objectives" },
    ],
  },
  {
    label: "Reference",
    translations: { ja: "リファレンス" },
    items: [{ autogenerate: { directory: "reference" } }],
  },
];
