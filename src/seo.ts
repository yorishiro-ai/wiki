import { defineRouteMiddleware } from "@astrojs/starlight/route-data";
import { getEntry } from "astro:content";

export const onRequest = defineRouteMiddleware(async (context) => {
  const route = context.locals.starlightRoute;
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  const url = (path: string) => new URL(`${base}/${path}`, context.site).href;

  const image = url(route.lang === "ja" ? "yorishiro-ogp-ja.png" : "yorishiro-ogp-en.png");
  route.head.push(
    { tag: "meta", attrs: { property: "og:image", content: image } },
    { tag: "meta", attrs: { property: "og:image:alt", content: route.siteTitle } },
    { tag: "meta", attrs: { name: "twitter:image", content: image } },
  );

  // Breadcrumbs: the front page of the locale, then each parent that has its own page.
  const parts = route.id.split("/").filter(Boolean);
  const root = route.locale ? 1 : 0;
  if (parts.length <= root) return;
  const crumbs = await Promise.all(
    parts.slice(root).map(async (_, i) => {
      const id = parts.slice(0, root + i).join("/");
      const entry = await getEntry("docs", id || "index");
      return entry && { name: entry.data.title, item: url(id && `${id}/`) };
    }),
  );
  const list = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [...crumbs, { name: route.entry.data.title, item: url(`${route.id}/`) }]
      .filter((crumb) => crumb !== undefined)
      .map((crumb, i) => ({ "@type": "ListItem", position: i + 1, ...crumb })),
  };
  route.head.push({
    tag: "script",
    attrs: { type: "application/ld+json" },
    content: JSON.stringify(list).replaceAll("<", "\\u003c"),
  });
});
