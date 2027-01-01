import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { createKino } from "../../plugin/sdk/kino-shim.mjs";
import { loadPlugin } from "../../plugin/sdk/sandbox.mjs";

const DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const manifest = JSON.parse(readFileSync(path.join(DIR, "kino-plugin.json"), "utf8"));

const COPIES = {
  title: "Copias disponibles",
  items: [{
    label: "MoviePlus • 1080p DUAL",
    arg: "suite:movieplus:1080p",
    quality: "1080p",
    variantId: "1080p-DUAL",
    size: 10952166604,
    durationSec: 9360,
    tmdbId: 438631,
    kind: "movie",
    title: "Dune",
  }],
};

async function makePlugin(tmdbFixture, copies = COPIES) {
  const calls = [];
  const fetchImpl = async (url, opts) => {
    const target = String(url || "");
    calls.push({ url: target, body: opts && opts.body ? JSON.parse(opts.body) : null });
    if (target.includes("/v2/copies")) {
      return new Response(JSON.stringify(copies), {
        status: 200, headers: { "content-type": "application/json" },
      });
    }
    return new Response("{}", { status: 404, headers: { "content-type": "application/json" } });
  };
  const { kino } = createKino(manifest, { fetchImpl, tmdbFixture, secretsFile: path.join(DIR, ".kino-secrets.json") });
  const { plugin } = await loadPlugin(path.join(DIR, manifest.entry), kino);
  return { kino, plugin, calls };
}

test("resolve devuelve external aislado a suite:movieplus, sin alt ni secretos", async () => {
  const { plugin } = await makePlugin({});
  const ref = JSON.stringify({
    v: 1, tmdbId: 438631, kind: "movie", title: "Dune", durationSec: 9360,
    scope: "movieplus", copyId: "suite:movieplus:1080p", alt: ["copy-telelatino"], proxyToken: "x",
  });
  const res = await plugin.resolve(ref);
  assert.equal(res.external.protocol, "juanresolve-local");
  const inner = JSON.parse(res.external.ref);
  assert.equal(inner.scope, "movieplus");
  assert.equal(inner.copyId, "suite:movieplus");
  assert.deepEqual(inner.alt, []);
  assert.equal(inner.proxyToken, undefined);
});

test("home solo arma filas TMDB con refs movieplus", async () => {
  const fixture = {
    "/trending/all/week": { results: [{ id: 438631, media_type: "movie", title: "Dune", poster_path: "/p.jpg", backdrop_path: "/b.jpg", release_date: "2021-10-22", vote_average: 7.8 }] },
    "/movie/popular": { results: [] },
    "/tv/popular": { results: [{ id: 1399, name: "Juego de Tronos", poster_path: "/g.jpg", first_air_date: "2011-04-17" }] },
    "/movie/now_playing": { results: [] },
    "/movie/top_rated": { results: [] },
  };
  const { plugin } = await makePlugin(fixture);
  const rows = await plugin.home();
  assert.ok(rows.length >= 2);
  const item = rows[0].items[0];
  assert.equal(item.title, "Dune");
  const ref = JSON.parse(item.ref);
  assert.equal(ref.scope, "movieplus");
  assert.equal(ref.copyId, "suite:movieplus");
  assert.deepEqual(ref.alt, []);
  assert.equal(rows[1].items[0].kind, "series");
});

test("detail dibuja hero con backdrop, logo, Reproducir y Reparto", async () => {
  const fixture = {
    "/movie/438631": {
      id: 438631, title: "Dune", vote_average: 8.1, release_date: "2021-10-22", runtime: 155,
      backdrop_path: "/dune-back.jpg", overview: "Paul Atreides viaja al planeta más peligroso del universo.", genres: [{ name: "Ciencia ficción" }],
      release_dates: { results: [{ release_dates: [{ certification: "B" }] }] },
    },
    "/movie/438631/credits": {
      crew: [{ job: "Director", name: "Denis Villeneuve" }],
      cast: [{ name: "Timothée Chalamet", character: "Paul", profile_path: "/tim.jpg" }],
    },
    "/movie/438631/images": { logos: [{ iso_639_1: "es", file_path: "/dune-logo.png" }] },
    "/movie/438631/external_ids": { imdb_id: "tt1160419" },
    "/movie/438631/recommendations": { results: [] },
  };
  const { plugin } = await makePlugin(fixture);
  const ev = await plugin.screenEvent({ name: "detail", arg: JSON.stringify({ tmdbId: 438631, kind: "movie" }) });
  assert.equal(ev.route.push, "detail");
  assert.equal(ev.state.detail.backdrop, "https://image.tmdb.org/t/p/original/dune-back.jpg");
  const tree = await plugin.screen({ state: ev.state, route: { name: "detail" } });
  const dump = JSON.stringify(tree);
  assert.ok(dump.includes("https://image.tmdb.org/t/p/original/dune-back.jpg"));
  assert.ok(dump.includes("https://image.tmdb.org/t/p/w500/dune-logo.png"));
  assert.ok(dump.includes("Reproducir"));
  assert.ok(dump.includes("Denis Villeneuve"));
  assert.ok(dump.includes("Timothée Chalamet"));
  assert.ok(dump.includes("Ciencia ficción"));
  assert.equal(dump.includes('"go":{"title"'), false);
  assert.ok(dump.length < 60000, "árbol demasiado grande: " + dump.length);
});

test("serie: temporada carga episodios y episodio resuelve aislado", async () => {
  const fixture = {
    "/tv/1399": {
      id: 1399, name: "Juego de Tronos", first_air_date: "2011-04-17", vote_average: 8.4,
      backdrop_path: "/got.jpg", seasons: [{ season_number: 1, name: "Temporada 1", episode_count: 10 }],
    },
    "/tv/1399/credits": { crew: [], cast: [] },
    "/tv/1399/images": { logos: [] },
    "/tv/1399/external_ids": { imdb_id: "tt0944947" },
    "/tv/1399/content_ratings": { results: [{ iso_3166_1: "US", rating: "TV-MA" }] },
    "/tv/1399/recommendations": { results: [] },
    "/tv/1399/season/1": { episodes: [{ episode_number: 1, name: "Winter Is Coming", overview: "Ned Stark", runtime: 62, still_path: "/ep1.jpg", air_date: "2011-04-17" }] },
  };
  const { plugin } = await makePlugin(fixture);
  const ev = await plugin.screenEvent({ name: "detail", arg: JSON.stringify({ tmdbId: 1399, kind: "series" }) });
  assert.equal(ev.route.push, "detail");
  assert.equal(ev.state.detail.episodes.length, 1);
  const tree = await plugin.screen({ state: ev.state, route: { name: "detail" } });
  assert.ok(JSON.stringify(tree).includes("Winter Is Coming"));
  const ep = await plugin.episodes(JSON.stringify({ v: 1, tmdbId: 1399, kind: "series", season: 1 }));
  const epRef = JSON.parse(ep.episodes[0].ref);
  assert.equal(epRef.kind, "episode");
  assert.equal(epRef.scope, "movieplus");
  assert.equal(epRef.alt.length, 0);
});

test("play pide copias al worker con scope movieplus y abre hoja temática", async () => {
  const { plugin, calls } = await makePlugin({});
  const res = await plugin.screenEvent({
    name: "play",
    arg: JSON.stringify({ tmdbId: 438631, kind: "movie", title: "Dune", year: "2021", durationSec: 9360 }),
  });
  assert.ok(res.sheet, "sin sheet: " + JSON.stringify(res));
  assert.equal(res.menu, undefined);
  const body = calls.find((c) => c.url.includes("/v2/copies")).body;
  assert.equal(body.scope, "movieplus");
  assert.equal(body.plugin, "movieplus");
  const dump = JSON.stringify(res.sheet.body);
  assert.ok(dump.includes("Elige tu función"));
  assert.ok(dump.includes("Automático"));
  assert.ok(dump.includes("MoviePlus • 1080p DUAL"));
  assert.equal(dump.includes("TeleLatino"), false);
});

test("sin copia reproducible muestra aviso claro y no ofrece reproducir", async () => {
  const { plugin } = await makePlugin({}, { title: "Copias disponibles", items: [], noPlayable: true });
  const res = await plugin.screenEvent({
    name: "play",
    arg: JSON.stringify({ tmdbId: 224377, kind: "episode", title: "Harry Potter", season: 1, episode: 1, durationSec: 3600 }),
  });
  assert.ok(res.sheet, "sin sheet: " + JSON.stringify(res));
  const dump = JSON.stringify(res.sheet.body);
  assert.ok(dump.includes("Movie+ no tiene una copia reproducible para este título"));
  assert.equal(dump.includes("Automático"), false);
  assert.equal(dump.includes("copy-auto"), false);
});

test("pick lanza go.play con ref movieplus y kind episodio", async () => {
  const { plugin } = await makePlugin({});
  const res = await plugin.screenEvent({
    name: "pick",
    arg: JSON.stringify({
      tmdbId: 1399, kind: "episode", title: "Winter Is Coming", seriesTitle: "Juego de Tronos",
      season: 1, episode: 1, copyId: "suite:movieplus:1080p", quality: "1080p", variant: "1080p-DUAL",
      durationSec: 3720,
    }),
  });
  assert.equal(res.go.play.id, "tmdb-1399");
  assert.equal(res.go.play.kind, "episode");
  const ref = JSON.parse(res.go.play.ref);
  assert.equal(ref.scope, "movieplus");
  assert.equal(ref.copyId, "suite:movieplus:1080p");
  assert.equal(ref.season, 1);
  assert.equal(ref.episode, 1);
  assert.deepEqual(ref.alt, []);
});

test("búsqueda usa TMDB y devuelve items movieplus", async () => {
  const fixture = {
    "/search/multi": { results: [{ id: 603, media_type: "movie", title: "Matrix", poster_path: "/m.jpg", release_date: "1999-03-31" }] },
  };
  const { plugin } = await makePlugin(fixture);
  const res = await plugin.search({ q: "matrix" });
  assert.equal(res.items[0].title, "Matrix");
  assert.equal(JSON.parse(res.items[0].ref).scope, "movieplus");
});

test("open de inicio devuelve filas dentro del limite de 64 KB del state", async () => {
  const make = (n) => Array.from({ length: 20 }, (_, i) => ({
    id: n * 100 + i, media_type: n % 2 ? "tv" : "movie",
    title: "Titulo de prueba " + n + "-" + i, name: "Titulo de prueba " + n + "-" + i,
    poster_path: "/poster" + i + ".jpg", backdrop_path: "/back" + i + ".jpg",
    release_date: "2021-01-01", first_air_date: "2021-01-01", vote_average: 7.4,
    overview: "x".repeat(600),
  }));
  const fixture = {
    "/trending/all/week": { results: make(1) },
    "/movie/popular": { results: make(2) },
    "/tv/popular": { results: make(3) },
    "/movie/now_playing": { results: make(4) },
    "/movie/top_rated": { results: make(5) },
  };
  const { plugin } = await makePlugin(fixture);
  const res = await plugin.screenEvent({ name: "open", state: {}, route: { name: "main" } });
  assert.equal(res.state.loaded, true);
  assert.equal(res.state.rows.length, 5);
  const bytes = Buffer.byteLength(JSON.stringify(res.state), "utf8");
  assert.ok(bytes < 65536, "state de inicio muy grande: " + bytes);
  const tree = await plugin.screen({ state: res.state, route: { name: "main" } });
  const dump = JSON.stringify(tree);
  assert.ok(dump.includes("Titulo de prueba"));
  assert.equal(dump.includes("No se pudo cargar"), false);
});

test("inicio vacio tras open muestra reintento, no se queda cargando", async () => {
  const { plugin } = await makePlugin({});
  const res = await plugin.screenEvent({ name: "open", state: {}, route: { name: "main" } });
  assert.equal(res.state.loaded, true);
  const dump = JSON.stringify(await plugin.screen({ state: res.state, route: { name: "main" } }));
  assert.ok(dump.includes("No se pudo cargar"));
  assert.equal(dump.includes("Cargando cartelera"), false);
});
