import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the Sonrisa Imperial landing page", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<html lang="es">/i);
  assert.match(html, /<title>Sonrisa Imperial \| Agenda tu cita dental<\/title>/i);
  assert.match(html, /Sonrisa Imperial/);
  assert.match(html, /Reservar una cita/);
  assert.match(html, /Solicitud de agenda/);
  assert.match(html, /Enviar solicitud/);
  assert.match(html, /mailto:agenda@sonrisaimperial\.cl/);
  assert.doesNotMatch(html, /codex-preview|Your site is taking shape|SkeletonPreview/i);
});

test("keeps the appointment form and hero asset wired", async () => {
  const [page, css, layout, packageJson] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
  ]);

  assert.match(page, /name="nombre"/);
  assert.match(page, /name="telefono"/);
  assert.match(page, /name="servicio"/);
  assert.match(page, /name="horario"/);
  assert.match(page, /name="fecha"/);
  assert.match(page, /tel:\+56224567890/);
  assert.match(css, /sonrisa-imperial-hero\.png/);
  assert.match(layout, /lang="es"/);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);

  await access(new URL("../public/sonrisa-imperial-hero.png", import.meta.url));
});
