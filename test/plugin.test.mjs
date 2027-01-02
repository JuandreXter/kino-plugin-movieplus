import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { createKino } from "../../plugin/sdk/kino-shim.mjs";
import { loadPlugin } from "../../plugin/sdk/sandbox.mjs";
import { checkScreenTree } from "../../plugin/sdk/screen.mjs";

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

async function makePlugin(tmdbFixture, copies = COPIES, hidden = null) {
  const calls = [];
  const fetchImpl = async (url, opts) => {
    const target = String(url || "");
    const body = opts && opts.body ? JSON.parse(opts.body) : null;
    calls.push({ url: target, body });
    if (target.includes("/v2/copies")) {
      return new Response(JSON.stringify(copies), {
        status: 200, headers: { "content-type": "application/json" },
      });
    }
    if (hidden && target.includes("/v2/availability")) {
      const available = {};
      for (const it of (body && body.items) || []) {
        available[it.kind + ":" + it.tmdbId] = !hidden.includes(it.kind + ":" + it.tmdbId);
      }
      return new Response(JSON.stringify({ ok: true, available }), {
        status: 200, headers: { "content-type": "application/json" },
      });
    }
    return new Response("{}", { status: 404, headers: { "content-type": "application/json" } });
  };
  const { kino } = createKino(manifest, { fetchImpl, tmdbFixture, secretsFile: path.join(DIR, ".kino-secrets.json") });
  const { plugin } = await loadPlugin(path.join(DIR, manifest.entry), kino);
  return { kino, plugin, calls };
}

async function unlock(plugin) {
  await plugin.screenEvent({ name: "wizardStart" });
  await plugin.screenEvent({ name: "wizardJrleDone" });
  await plugin.screenEvent({ name: "wizardBgDone" });
  return plugin.screenEvent({ name: "verifyStart", arg: "phone" });
}

async function withLogs(fn) {
  const chunks = [];
  const orig = process.stderr.write;
  process.stderr.write = function (chunk, ...args) {
    chunks.push(String(chunk));
    return orig.call(process.stderr, chunk, ...args);
  };
  try {
    const result = await fn();
    return { result, logs: chunks };
  } finally {
    process.stderr.write = orig;
  }
}

test("resolve devuelve external aislado a suite:movieplus, sin alt ni secretos", async () => {
  const { plugin } = await makePlugin({});
  const ref = JSON.stringify({
    v: 1, tmdbId: 438631, kind: "movie", title: "Dune", durationSec: 9360,
    scope: "movieplus", copyId: "suite:movieplus:1080p", alt: ["copy-telelatino"], proxyToken: "x",
  });
  const { result: res, logs } = await withLogs(() => plugin.resolve(ref));
  assert.equal(res.external.protocol, "juanresolve-local");
  const inner = JSON.parse(res.external.ref);
  assert.equal(inner.scope, "movieplus");
  assert.equal(inner.copyId, "suite:movieplus");
  assert.deepEqual(inner.alt, []);
  assert.equal(inner.proxyToken, undefined);
  const joined = logs.join("\n");
  assert.ok(joined.includes('"area":"resolve"'), "resolve debe loguear");
  assert.ok(joined.includes('"event":"external"'), "resolve debe loguear el external emitido");
  assert.ok(!joined.includes("proxyToken"), "el log no debe filtrar secretos");
});

test("resolve con ref invalido devuelve null y loguea el motivo", async () => {
  const { plugin } = await makePlugin({});
  const { result: r1, logs: l1 } = await withLogs(() => plugin.resolve("{no-json"));
  assert.equal(r1, null);
  const { result: r2, logs: l2 } = await withLogs(() => plugin.resolve("{}"));
  assert.equal(r2, null);
  const joined = l1.concat(l2).join("\n");
  assert.ok(joined.includes('"event":"bad_ref"'));
  assert.ok(joined.includes('"event":"reject"'));
});

test("externalResolver apunta al release actual con sha256 valido", () => {
  const er = manifest.externalResolver;
  assert.equal(er.package, "com.juanresolve.localengine");
  assert.match(er.apk.url, /^https:\/\/github\.com\/JuandreXter\/kino-plugin-lat-add\/releases\/download\/engine-v1\.0\.60\/JuanResolveLocalEngine\.apk$/);
  assert.match(er.apk.sha256, /^[0-9a-f]{64}$/);
  assert.ok(er.apk.label.length <= 40);
  assert.ok(manifest.capabilities.includes("externalResolve"));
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
  const check = checkScreenTree(tree, "es");
  assert.equal(check.dropped.length, 0, check.dropped.join("; "));
  const dump = JSON.stringify(tree);
  assert.ok(dump.includes("https://image.tmdb.org/t/p/original/dune-back.jpg"));
  assert.ok(dump.includes("https://image.tmdb.org/t/p/w500/dune-logo.png"));
  assert.ok(dump.includes("Reproducir"));
  assert.ok(dump.includes("Denis Villeneuve"));
  assert.ok(dump.includes("Timothée Chalamet"));
  assert.ok(dump.includes("Ciencia ficción"));
  assert.ok(dump.includes('"event":"download"'));
  assert.ok(dump.includes("Descargar"));
  assert.ok(manifest.capabilities.includes("download"));
  assert.ok(dump.length < 60000, "árbol demasiado grande: " + dump.length);
});

test("download loguea el toque y abre la ficha nativa con ref movieplus", async () => {
  const { plugin } = await makePlugin({});
  const { result: res, logs } = await withLogs(() => plugin.screenEvent({
    name: "download",
    arg: JSON.stringify({ tmdbId: 438631, kind: "movie", title: "Dune", year: "2021", r: "tt1160419", durationSec: 9360 }),
  }));
  assert.ok(res.go && res.go.title, "download debe abrir go.title");
  assert.equal(res.go.title.kind, "movie");
  assert.equal(res.go.title.id, "tmdb-438631");
  const ref = JSON.parse(res.go.title.ref);
  assert.equal(ref.scope, "movieplus");
  assert.equal(ref.copyId, "suite:movieplus");
  assert.deepEqual(ref.alt, []);
  const joined = logs.join("\n");
  assert.ok(joined.includes('"area":"download"'));
  assert.ok(joined.includes('"event":"go_native"'));
});

test("detail con lifecycle muestra loading y luego la ficha completa", async () => {
  const fixture = {
    "/movie/438631": {
      id: 438631, title: "Dune", vote_average: 8.1, release_date: "2021-10-22", runtime: 155,
      backdrop_path: "/dune-back.jpg", overview: "Paul Atreides viaja al planeta más peligroso del universo.",
      genres: [{ name: "Ciencia ficción" }],
    },
    "/movie/438631/credits": {
      crew: [{ job: "Director", name: "Denis Villeneuve" }],
      cast: [{ id: 1190668, name: "Timothée Chalamet", character: "Paul", profile_path: "/tim.jpg" }],
    },
    "/movie/438631/images": { logos: [{ iso_639_1: "es", file_path: "/dune-logo.png" }] },
    "/movie/438631/external_ids": { imdb_id: "tt1160419" },
    "/movie/438631/recommendations": { results: [] },
  };
  const { plugin } = await makePlugin(fixture);
  const ev = await plugin.screenEvent({
    name: "detail",
    arg: JSON.stringify({ tmdbId: 438631, kind: "movie", title: "Dune", year: "2021", backdrop: "https://image.tmdb.org/t/p/w1280/dune.jpg" }),
    caps: ["lifecycle"],
  });
  assert.equal(ev.route.push, "detail");
  assert.equal(ev.state.detail, null);
  assert.equal(ev.state.detailLoading.title, "Dune");
  const loadingTree = await plugin.screen({ state: ev.state, route: { name: "detail" } });
  const check = checkScreenTree(loadingTree, "es");
  assert.equal(check.dropped.length, 0, check.dropped.join("; "));
  assert.equal(check.lifecycle.ready, "detailReady");
  assert.equal(check.every.length, 1);
  assert.equal(check.every[0].event, "detailReady");
  assert.equal(check.every[0].ms, 1000);
  const loadingDump = JSON.stringify(loadingTree);
  assert.ok(loadingDump.includes("Abriendo ficha"));
  assert.ok(loadingDump.includes("Dune"));
  const ready = await plugin.screenEvent({ name: "detailReady", state: ev.state, route: { name: "detail" } });
  assert.equal(ready.state.detail.tmdbId, 438631);
  assert.equal(ready.state.detail.title, "Dune");
  const loaded = await plugin.screen({ state: ready.state, route: { name: "detail" } });
  const loadedDump = JSON.stringify(loaded);
  assert.ok(loadedDump.includes("Reproducir"));
  assert.ok(loadedDump.includes("Timothée Chalamet"));
});

test("actor en la ficha abre su filmografía y filtra películas o series", async () => {
  const fixture = {
    "/movie/438631": {
      id: 438631, title: "Dune", vote_average: 8.1, release_date: "2021-10-22", runtime: 155,
      backdrop_path: "/dune-back.jpg", overview: "Paul Atreides viaja al planeta más peligroso del universo.",
      genres: [{ name: "Ciencia ficción" }],
    },
    "/movie/438631/credits": {
      crew: [{ job: "Director", name: "Denis Villeneuve" }],
      cast: [{ id: 1190668, name: "Timothée Chalamet", character: "Paul", profile_path: "/tim.jpg" }],
    },
    "/movie/438631/images": { logos: [] },
    "/movie/438631/external_ids": { imdb_id: "tt1160419" },
    "/movie/438631/recommendations": { results: [] },
    "/person/1190668": {
      id: 1190668, name: "Timothée Chalamet", known_for_department: "Acting",
      birthday: "1995-12-27", place_of_birth: "Nueva York, Estados Unidos",
      biography: "Actor estadounidense.", profile_path: "/tim-profile.jpg",
    },
    "/person/1190668/combined_credits": {
      cast: [
        { id: 438631, media_type: "movie", title: "Dune", release_date: "2021-10-22", poster_path: "/dune-p.jpg", backdrop_path: "/dune-b.jpg", vote_average: 8.1, character: "Paul Atreides", popularity: 122.3 },
        { id: 13161, media_type: "tv", name: "Homeland", first_air_date: "2011-10-02", poster_path: "/home.jpg", vote_average: 7.6, character: "Finn Walden", popularity: 88.1 },
        { id: 438631, media_type: "movie", title: "Dune", release_date: "2021-10-22", popularity: 10 },
        { id: 224377, media_type: "movie", title: "Wonka", release_date: "2023-12-08", poster_path: "/wonka.jpg", vote_average: 7.2, character: "Willy Wonka", popularity: 70.5 },
      ],
      crew: [],
    },
  };
  const { plugin } = await makePlugin(fixture);
  const detailEv = await plugin.screenEvent({ name: "detail", arg: JSON.stringify({ tmdbId: 438631, kind: "movie" }) });
  const detailTree = JSON.stringify(await plugin.screen({ state: detailEv.state, route: { name: "detail" } }));
  assert.ok(detailTree.includes('"event":"person"'));
  assert.ok(detailTree.includes("Filmografía"));
  const personEv = await plugin.screenEvent({ name: "person", arg: JSON.stringify({ id: 1190668, name: "Timothée Chalamet" }), state: detailEv.state });
  assert.equal(personEv.route.push, "person");
  assert.equal(personEv.state.person.items.length, 3);
  const tree = JSON.stringify(await plugin.screen({ state: personEv.state, route: { name: "person" } }));
  assert.ok(tree.includes("Timothée Chalamet"));
  assert.ok(tree.includes("Dune"));
  assert.ok(tree.includes("Wonka"));
  assert.ok(tree.includes("Homeland"));
  assert.ok(tree.includes("Nueva York"));
  const filtered = await plugin.screenEvent({ name: "personFilter", arg: "movie", state: personEv.state });
  const fTree = JSON.stringify(await plugin.screen({ state: { ...personEv.state, ...filtered.state }, route: { name: "person" } }));
  assert.ok(fTree.includes("Wonka"));
  assert.equal(fTree.includes("Homeland"), false);
  assert.ok(Buffer.byteLength(JSON.stringify(personEv.state), "utf8") < 65536);
});

test("home, hero y búsqueda ocultan títulos sin copias disponibles", async () => {
  const movie = (id, title) => ({ id, media_type: "movie", title, poster_path: "/" + id + ".jpg", backdrop_path: "/" + id + "-b.jpg", release_date: "2020-01-01" });
  const tv = (id, name) => ({ id, media_type: "tv", name, poster_path: "/" + id + ".jpg", backdrop_path: "/" + id + "-b.jpg", first_air_date: "2020-01-01" });
  const fixture = {
    "/trending/all/week": { results: [movie(438631, "Dune"), movie(603, "Matrix")] },
    "/movie/popular": { results: [movie(438631, "Dune"), movie(603, "Matrix")] },
    "/tv/popular": { results: [tv(1399, "Juego de Tronos"), tv(100, "Sin Copia")] },
    "/movie/now_playing": { results: [movie(438631, "Dune")] },
    "/movie/top_rated": { results: [movie(603, "Matrix")] },
    "/search/multi": { results: [movie(438631, "Dune"), movie(603, "Matrix"), tv(1399, "Juego de Tronos")] },
  };
  const hidden = ["movie:438631", "series:100"];
  const { plugin } = await makePlugin(fixture, COPIES, hidden);
  const rows = await plugin.home();
  const dump = JSON.stringify(rows);
  assert.equal(dump.includes("Dune"), false, "Dune no tiene copias y no debe aparecer en home");
  assert.equal(dump.includes("Sin Copia"), false, "la serie sin copias no debe aparecer");
  assert.ok(dump.includes("Matrix"));
  assert.ok(dump.includes("Juego de Tronos"));
  const ev = await plugin.screenEvent({ name: "open", state: {}, route: { name: "main" } });
  assert.equal(ev.state.hero.title, "Matrix");
  assert.equal(JSON.stringify(ev.state.rows).includes("Dune"), false);
  const s = await plugin.search({ q: "dune" });
  assert.equal(JSON.stringify(s).includes("Dune"), false);
  assert.ok(JSON.stringify(s).includes("Matrix"));
  const tr = await plugin.screen({ state: ev.state, route: { name: "main" } });
  assert.equal(JSON.stringify(tr).includes("Dune"), false);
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
  await unlock(plugin);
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
  await unlock(plugin);
  const res = await plugin.screenEvent({ name: "open", state: {}, route: { name: "main" } });
  assert.equal(res.state.loaded, true);
  const dump = JSON.stringify(await plugin.screen({ state: res.state, route: { name: "main" } }));
  assert.ok(dump.includes("No se pudo cargar"));
  assert.equal(dump.includes("Cargando cartelera"), false);
});

test("TV usa layout ancho dedicado sin tocar el layout de telefono", async () => {
  const movie = (i) => ({ id: 1000 + i, media_type: "movie", title: "Pelicula " + i, poster_path: "/p" + i + ".jpg", backdrop_path: "/b" + i + ".jpg", release_date: "2021-01-01", vote_average: 7.5 });
  const fixture = {
    "/trending/all/week": { results: Array.from({ length: 10 }, (_, i) => movie(i)) },
    "/movie/popular": { results: Array.from({ length: 10 }, (_, i) => movie(10 + i)) },
    "/tv/popular": { results: [] },
    "/movie/now_playing": { results: [] },
    "/movie/top_rated": { results: [] },
    "/search/multi": { results: Array.from({ length: 8 }, (_, i) => movie(20 + i)) },
    "/movie/1000": {
      id: 1000, title: "Pelicula 0", vote_average: 8.1, release_date: "2021-01-01", runtime: 155,
      backdrop_path: "/dune-back.jpg", overview: "Sinopsis de prueba.", genres: [{ name: "Ciencia ficción" }],
    },
    "/movie/1000/credits": {
      crew: [{ job: "Director", name: "Denis Villeneuve" }],
      cast: [{ id: 900, name: "Actor 0", character: "Rol", profile_path: "/a.jpg" }],
    },
    "/movie/1000/images": { logos: [{ iso_639_1: "es", file_path: "/logo.png" }] },
    "/movie/1000/external_ids": { imdb_id: "tt1" },
    "/movie/1000/recommendations": { results: [movie(1), movie(2)] },
    "/person/900": {
      id: 900, name: "Actor 0", known_for_department: "Acting", birthday: "1995-12-27",
      place_of_birth: "Nueva York", biography: "Bio de prueba.", profile_path: "/prof.jpg",
    },
    "/person/900/combined_credits": {
      cast: [movie(30), movie(31), movie(32)].map((m) => ({ ...m, media_type: "movie", character: "X", popularity: 10 })),
      crew: [],
    },
  };
  const { plugin } = await makePlugin(fixture);
  await unlock(plugin);
  const open = await plugin.screenEvent({ name: "open", state: {}, route: { name: "main" }, device: "tv" });
  const homeTv = await plugin.screen({ state: open.state, route: { name: "main" }, device: "tv" });
  const homePhone = await plugin.screen({ state: open.state, route: { name: "main" }, device: "phone" });
  const checkTv = checkScreenTree(homeTv, "es");
  assert.equal(checkTv.dropped.length, 0, checkTv.dropped.join("; "));
  assert.ok(JSON.stringify(homeTv).length < 60000);
  const dumpTv = JSON.stringify(homeTv);
  assert.ok(dumpTv.includes("mp-hero-tv-0"));
  assert.ok(dumpTv.includes("hero-tv-actions"));
  assert.ok(dumpTv.includes('"device"') === false);
  assert.ok(dumpTv.includes('"w":160,"h":240'));
  const dumpPhone = JSON.stringify(homePhone);
  assert.ok(dumpPhone.includes("mp-hero-0"));
  assert.equal(dumpPhone.includes("mp-hero-tv-0"), false);
  const det = await plugin.screenEvent({ name: "detail", arg: JSON.stringify({ tmdbId: 1000, kind: "movie" }), state: open.state, route: { name: "main" }, device: "tv" });
  const detTv = await plugin.screen({ state: det.state, route: { name: "detail" }, device: "tv" });
  const detCheck = checkScreenTree(detTv, "es");
  assert.equal(detCheck.dropped.length, 0, detCheck.dropped.join("; "));
  const detDump = JSON.stringify(detTv);
  assert.ok(detDump.includes("mp-detail-hero-tv"));
  assert.ok(detDump.includes("detail-tv-actions"));
  assert.ok(detDump.includes("Reproducir"));
  assert.ok(detDump.includes("Descargar"));
  const detPhone = JSON.stringify(await plugin.screen({ state: det.state, route: { name: "detail" }, device: "phone" }));
  assert.ok(detPhone.includes('"mp-detail-hero"'));
  const sEv = await plugin.screenEvent({ name: "search", value: "pelicula", state: open.state, route: { name: "search" } });
  const sTv = await plugin.screen({ state: sEv.state, route: { name: "search" }, device: "tv" });
  const sCheck = checkScreenTree(sTv, "es");
  assert.equal(sCheck.dropped.length, 0, sCheck.dropped.join("; "));
  assert.ok(JSON.stringify(sTv).includes("search-grid"));
  const pEv = await plugin.screenEvent({ name: "person", arg: JSON.stringify({ id: 900, name: "Actor 0" }), state: det.state, route: { name: "detail" } });
  const pTv = await plugin.screen({ state: pEv.state, route: { name: "person" }, device: "tv" });
  const pCheck = checkScreenTree(pTv, "es");
  assert.equal(pCheck.dropped.length, 0, pCheck.dropped.join("; "));
  assert.ok(JSON.stringify(pTv).includes("mp-person-hero-tv"));
  assert.ok(JSON.stringify(pTv).includes("film-grid"));
});


test("wizard: pasos 1, 2, segundo plano, verificar y estado en storage", async () => {
  const { plugin } = await makePlugin({});
  const p1 = JSON.stringify(await plugin.screen({ state: {}, route: { name: "main" } }));
  assert.ok(p1.includes("Configuremos Movie+!"));
  assert.ok(p1.includes("Iniciar"));
  const s1 = await plugin.screenEvent({ name: "wizardStart" });
  assert.equal(s1.state.wizardStep, "part2");
  const p2 = JSON.stringify(await plugin.screen({ state: s1.state, route: { name: "main" } }));
  assert.ok(p2.includes("Paso 1: JRLE"));
  assert.ok(p2.includes("Instalar"));
  assert.ok(p2.includes("Ya lo tengo"));
  const install = await plugin.screenEvent({ name: "wizardInstall" });
  assert.ok(install.go.url.href.endsWith("/jrle"));
  const s2 = await plugin.screenEvent({ name: "wizardJrleDone" });
  const p3 = JSON.stringify(await plugin.screen({ state: s2.state, route: { name: "main" } }));
  assert.ok(p3.includes("optimización de batería"));
  assert.ok(p3.includes("notificaciones"));
  const s3 = await plugin.screenEvent({ name: "wizardBgDone" });
  assert.equal(s3.state.wizardStep, "part3");
  const p4 = JSON.stringify(await plugin.screen({ state: s3.state, route: { name: "main" } }));
  assert.ok(p4.includes("Paso 3: Verificar"));
  assert.ok(p4.includes("Verificar"));
  const legacy = await plugin.screenEvent({ name: "verifyStart", arg: "phone" });
  assert.ok(legacy.state.legacy === true);
  const done = JSON.stringify(await plugin.screen({ state: { wizardStep: "done" }, route: { name: "main" } }));
  assert.ok(done.includes("Todavía no hay nada en cartelera") || done.includes("Cargando cartelera") || done.includes("Movie+"));
});

test("wizard: verificación TV muestra QR, código de 8 dígitos y campo de activación", async () => {
  const calls = [];
  const fetchImpl = async (url, opts) => {
    const target = String(url || "");
    const body = opts && opts.body ? JSON.parse(opts.body) : null;
    calls.push({ url: target, body });
    if (target.includes("/v2/link/start")) {
      return new Response(JSON.stringify({ ok: true, linkId: "a".repeat(32), mode: "tv", nonce: "b".repeat(32), expiresInMs: 600000 }), {
        status: 200, headers: { "content-type": "application/json" },
      });
    }
    return new Response("{}", { status: 404, headers: { "content-type": "application/json" } });
  };
  const { kino } = createKino(manifest, { fetchImpl, tmdbFixture: {}, secretsFile: path.join(DIR, ".kino-secrets.json") });
  const { plugin } = await loadPlugin(path.join(DIR, manifest.entry), kino);
  await plugin.screenEvent({ name: "wizardStart" });
  await plugin.screenEvent({ name: "wizardJrleDone" });
  await plugin.screenEvent({ name: "wizardBgDone" });
  const ev = await plugin.screenEvent({ name: "verifyStart", arg: "tv", caps: ["lifecycle"] });
  assert.equal(ev.state.verify.mode, "tv");
  assert.match(ev.state.verify.tvCode, /^[0-9]{8}$/);
  const tv = await plugin.screen({ state: ev.state, route: { name: "main" }, device: "tv" });
  const tree = JSON.stringify(tv);
  assert.ok(tree.includes('"type":"QrImage"'));
  assert.ok(tree.includes("/jrle-tv-verify?t="));
  assert.ok(tree.includes('"type":"TextField"'));
  assert.ok(tree.includes('"icon":"check"') || tree.includes("Activar"));
  const check = checkScreenTree(tv, "es");
  assert.equal(check.dropped.length, 0, check.dropped.join("; "));
  // Código de 6 dígitos incorrecto: el worker 404 no entrega token y se queda en el paso TV con aviso.
  const bad = await plugin.screenEvent({ name: "tvActivate", value: "123456", state: ev.state, route: { name: "main" }, device: "tv" });
  assert.ok(bad.state.verify.tvError && bad.state.verify.tvError.length > 0);
  assert.ok(calls.some((c) => c.url.includes("/v2/link/tv-complete")));
});

test("secciones: tabs y browse con genero e idioma", async () => {
  const callList = [];
  const fixture = {
    "/trending/all/week": { results: [{ id: 1, media_type: "movie", title: "Uno", poster_path: "/p.jpg" }] },
    "/movie/popular": { results: [{ id: 2, title: "Dos", poster_path: "/p.jpg", release_date: "2020-01-01" }] },
    "/tv/popular": { results: [{ id: 3, name: "Tres", poster_path: "/p.jpg", first_air_date: "2020-01-01" }] },
    "/discover/tv": { results: [{ id: 4, name: "Anime X", poster_path: "/p.jpg", first_air_date: "2020-01-01" }] },
    "/discover/movie": { results: [{ id: 5, title: "Peli Y", poster_path: "/p.jpg", release_date: "2020-01-01" }] },
  };
  const { plugin } = await makePlugin(fixture);
  const all = await plugin.home();
  assert.ok(all.length >= 2);
  const browse = await plugin.browse(JSON.stringify({ v: 1, kind: "series", genre: "16", language: "ja", sort: "vote_count.desc" }), "2");
  assert.ok(Array.isArray(browse.items));
  const sec = await plugin.section({ tab: "anime" });
  assert.equal(sec.tab, "anime");
  assert.ok(sec.tabs.length === 5);
  assert.ok(sec.rows.every((r) => ["mp-anime", "mp-anime-movies", "mp-anime-top"].includes(r.id)));
  assert.ok(callList.length === 0);
});

test("icono: raiz opaca negra 640x640 y app_icon transparente 128x128", async () => {
  const { execFileSync } = await import("node:child_process");
  const out = execFileSync("python", ["-c", `
from PIL import Image
import sys, json
base = r"${DIR.replace(/\\/g, "/")}"
ic = Image.open(base + "/icon.png")
tr = Image.open(base + "/art/icon_transparent.png")
ap = Image.open(base + "/art/cdn/app_icon.png")
print(json.dumps({
  "ic_mode": ic.mode, "ic_size": list(ic.size), "ic_corner": list(ic.convert("RGB").getpixel((0, 0))),
  "tr_mode": tr.mode,
  "ap_mode": ap.mode, "ap_size": list(ap.size), "ap_corner_alpha": ap.convert("RGBA").getpixel((0, 0))[3]
}))
`], { encoding: "utf8" });
  const info = JSON.parse(out.trim());
  assert.equal(info.ic_mode, "RGB");
  assert.deepEqual(info.ic_size, [640, 640]);
  assert.deepEqual(info.ic_corner, [0, 0, 0]);
  assert.equal(info.tr_mode, "RGBA");
  assert.equal(info.ap_mode, "RGBA");
  assert.deepEqual(info.ap_size, [128, 128]);
  assert.equal(info.ap_corner_alpha, 0);
});

test("sin glows rojos y sin barras duplicadas en la ficha", async () => {
  const src = readFileSync(path.join(DIR, "src", "plugin.js"), "utf8");
  assert.equal(src.includes("goldRule()"), false);
  assert.equal(src.includes("url: ART.GOLD_RULE"), false);
  assert.equal(src.includes("url: ART.SPOTLIGHT"), false);
  assert.equal(src.includes('"mp-detail-top"'), false);
  assert.equal(src.includes('"mp-detail-tv-top"'), false);
});
