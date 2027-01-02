import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const RAIZ = join(import.meta.dirname, "..");
const SITE = "https://go-lissandro.github.io";
const NOME = "Lissandro Miranda Rocha";
const ler = (p) => readFileSync(join(RAIZ, p), "utf8");
const slugs = readdirSync(join(RAIZ, "content/projetos")).filter((f) => f.endsWith(".md")).map((f) => f.slice(0, -3));
const um = (html, re) => { const m = [...html.matchAll(re)]; assert.equal(m.length, 1, `esperado 1 de ${re}`); return m[0][1]; };
const titulo = (h) => um(h, /<title>([^<]*)<\/title>/g);
const h1 = (h) => um(h, /<h1[^>]*>([\s\S]*?)<\/h1>/g).replace(/<[^>]+>/g, "");
const ld = (h) => JSON.parse(um(h, /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g));

test("home usa o nome completo", () => {
  const h = ler("index.html");
  assert.ok(titulo(h).startsWith(NOME));
  assert.ok(h1(h).includes(NOME));
  assert.match(h, new RegExp(`og:title" content="${NOME}`));
  assert.match(h, new RegExp(`twitter:title" content="${NOME}`));
  assert.equal(ld(h).name, NOME);
  assert.equal(ld(h).alternateName, "Lissandro Rocha");
});

test("título do script.js é igual ao do HTML", () => {
  assert.ok(ler("script.js").includes(`const TITULO_HOME = "${titulo(ler("index.html"))}"`));
});

test("existem projetos", () => assert.ok(slugs.length >= 5));

for (const s of slugs) test(`página do projeto ${s}`, () => {
  const h = ler(`projetos/${s}/index.html`);
  assert.ok(titulo(h).includes(NOME));
  assert.ok(h1(h).length > 2);
  assert.ok(h.includes(`<link rel="canonical" href="${SITE}/projetos/${s}/">`));
  assert.ok(h.split("<main>")[1].split("</main>")[0].includes(NOME));
  assert.equal(ld(h).author.name, NOME);
  assert.ok(ler("sitemap.xml").includes(`<loc>${SITE}/projetos/${s}/</loc>`));
  assert.ok(ler("projetos/index.html").includes(`href="/projetos/${s}/"`));
});

test("home liga aos projetos principais", () => {
  for (const s of ["cade-meu-pix", "util-ferramentas", "oficina-do-nome-3d", "nexus-learn", "jobradar", "api-go", "api-nestjs"])
    assert.ok(ler("index.html").includes(`href="/projetos/${s}/"`), s);
});

test("todo projeto com código tem link no card (PAGINAS em script.js)", () => {
  for (const s of slugs) for (const [, id] of ler(`content/projetos/${s}.md`).matchAll(/^codigo2?: https:\/\/github\.com\/(.+)$/gm))
    assert.ok(ler("script.js").includes(`"${id}": "${s}"`), id);
});

test("catálogo lista os demais repositórios, sem vazios nem repetidos", () => {
  const cat = ler("projetos/index.html").split('id="catalogo"')[1];
  const links = [...cat.matchAll(/href="(https:\/\/github\.com\/[^"\/]+\/[^"]+)"/g)].map((m) => m[1]);
  assert.ok(links.length > 30);
  assert.equal(new Set(links).size, links.length);
  assert.ok(!links.some((l) => l.endsWith("/bank_fast_api") || l.endsWith("/cade-meu-pix")));
});

test("títulos e descrições são únicos", () => {
  const hs = ["index.html", "projetos/index.html", "artigos/index.html", ...slugs.map((s) => `projetos/${s}/index.html`)].map(ler);
  const d = hs.map((h) => um(h, /<meta name="description" content="([^"]*)"/g));
  assert.equal(new Set(hs.map(titulo)).size, hs.length);
  assert.equal(new Set(d).size, hs.length);
  d.forEach((x) => assert.ok(x.length <= 165, x));
});

test("links internos existem", () => {
  for (const p of ["index.html", "projetos/index.html", "artigos/index.html", ...slugs.map((s) => `projetos/${s}/index.html`)])
    for (const [, l] of ler(p).matchAll(/href="(\/[^"#]*)/g))
      assert.ok(existsSync(join(RAIZ, l.endsWith("/") ? `${l}index.html` : l)), `${p} -> ${l}`);
});
