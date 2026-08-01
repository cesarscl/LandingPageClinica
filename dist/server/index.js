const files = {
  "/": { path: "/index.html", type: "text/html; charset=utf-8" },
  "/index.html": { path: "/index.html", type: "text/html; charset=utf-8" },
  "/styles.css": { path: "/styles.css", type: "text/css; charset=utf-8" },
  "/script.js": { path: "/script.js", type: "text/javascript; charset=utf-8" },
  "/assets/sonrisa-imperial-hero.png": {
    path: "/assets/sonrisa-imperial-hero.png",
    type: "image/png",
  },
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const file = files[url.pathname] || files["/"];
    const assetUrl = new URL(file.path, request.url);
    const asset = await env.ASSETS.fetch(assetUrl);

    if (!asset.ok) {
      return new Response("Not found", { status: 404 });
    }

    return new Response(asset.body, {
      headers: {
        "content-type": file.type,
        "cache-control": file.type.startsWith("image/")
          ? "public, max-age=31536000, immutable"
          : "public, max-age=300",
      },
    });
  },
};
