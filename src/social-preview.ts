import { defineRouteMiddleware } from "@astrojs/starlight/route-data";

export const onRequest = defineRouteMiddleware((context) => {
  const route = context.locals.starlightRoute;
  const isJapanese = route.lang === "ja";
  const filename = isJapanese ? "yorishiro-ogp-ja.png" : "yorishiro-ogp-en.png";
  const image = new URL(`${import.meta.env.BASE_URL.replace(/\/$/, "")}/${filename}`, context.url)
    .href;

  route.head.push(
    { tag: "meta", attrs: { property: "og:image", content: image } },
    { tag: "meta", attrs: { name: "twitter:image", content: image } },
  );
});
