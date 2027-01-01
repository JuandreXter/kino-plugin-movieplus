// Sala Movie+ — catálogo TMDB, ficha propia y copias aisladas a suite:movieplus.
const IMG = "https://image.tmdb.org/t/p/";
const API = "https://juandrexter.dev.ar/jrle/v1/v2";
const PROTOCOL = "juanresolve-local";
const SCOPE = "movieplus";
const COPY = "suite:movieplus";
const ART = {
  SCRIM: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAABACAYAAAAnBDaKAAAARUlEQVR42uXNsREAIAxCURKjKdx/XzcwFZ4o9buPZU7s5ihWggBg3MIh4PyCBGj8wg0XoXART4B+wcUnYCgUJEAqFMhgAY2TAgZqCx2eAAAAAElFTkSuQmCC",
  SCRIM_SOFT: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAABACAYAAAAnBDaKAAAARUlEQVR42uXNuwkAMAwDUfkTXGT/fbOBU4TAgVUfela11c112XuQkuzvw6DA/z8QCEIQACIAxJAgAUQCiCHBAhALQLTBAaE+AblTwmOHAAAAAElFTkSuQmCC",
  FADE_RIGHT: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAAAICAYAAABJYvnfAAAAKklEQVR42mNkZ+f+ysDA8IcA/jtc1TAxjHAwGgCjATAaAKMBMBoAIxkAACK/PykxrrOnAAAAAElFTkSuQmCC",
  GOLD_RULE: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAPAAAAAwCAYAAAAvvfcmAAAB5ElEQVR42u3cYYqDMBCG4dEtu3fb0+6x9goVtvZXQcSs2ibahOcF0Y7RL9T5MOjE7vfnOwDUSe8vABgYAAMDYGCAgQEwMAAGBsDAAAMDYGAADAwwMAAGBnAkl4j42NG+23n+7ok+0Sh7zBLjAcfQKND+EhGfiWToNiRM7t80ymiMKwkybkii3L9pZNB4GLhbSACxdmLTBBjF2oldIuJr4cJ3iWRY25erzdnHt6SRSoTpenyxzUjjnD5O78DzpEglSc59NMprLF34+faefbnOQyPDvvkdOLWs7e8ynKMVjXfrZySSYFxJvGfavINGLf3MojG/A+9Z+iePo3GsRioJbhsS6NWFRmGNh4H7jQkhVl8sNiSKWKWxxxB66eL3/8RytD1C4936c4ZGTC7+LZEQa9ul2raicVp/5nfgnOsS52xN44j+Lxm4xLrWc1etoZQSiLpLKQdDaENoQ+h6h9BXD3o8xBKr9yHW4PWL10he8dT7GmlQyKGQQyFHvYUcVyWISimVOdZbSjk0WMRvMoPJDGdonDKZ4WrKXfMx0/Ci3emEQ5gIb0J/mGwflU7oH3a8N/a5m7o1wqdoorlP6vwFgPBVSgAMDICBAQYGwMAAGBgAAwMMDICBATAwwMAAGBgAAwNY4Q5ti/m1xqp//QAAAABJRU5ErkJggg==",
  FILM_PERF: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAPAAAAAwCAYAAAAvvfcmAAAAt0lEQVR42u3dqw2FQBRF0cNUQU0oFEWiUNREGZQA8zGEtfRkh7zkmmdOAgAAAP8wvX14Hcv+9GZez632A3R1ddu706hYy8fq6ur2dcvIWM17XV3d/m4J8FkOGBww4ICBsQdc+xf42/e6urr93eLH0tX9RxcAAAAAAAAAAAAAAAAAAAAAAAAAgJgXjdlHXV3zorq6uuZFdXVjXhSIcTPAAQMOGMyLxhKcrm7Mi+rq6sa8KAAAANS4AXGulTjrnoVfAAAAAElFTkSuQmCC",
  GRAIN: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAABFklEQVR42rWX2RHDIAxEwQW4/zrTAPnSDEN07K6If2wDFjqekDzGdq213vMdGauuff3P9/bCCPWUUhXqLTosqowJZUYWZe5Gx1HlYC9UG2RywtAhGylKUh60xRXlHVih708FKmWqGEMZg1h+ywOjG2uJZoSNDBYVUiac7pGJzHnhQ7IgzQTUImYuHD9JRilWoHX58VKJgSqDE2KHPXTQjbK1cFG62RvA2YDW+iorOv0ClP9I7a82bnnCU4SpAzQHkhvFekNZqYQwbUqjviADTckeqYHILGqTXzUUXQYi5R57mHN+9nt5hjebElhWx3L5HGCaUxTIqIeYNmGu/0ecd9kynLcPJpPxqHXc8xiTktR/4i1rvbEvrf7J8FV6p0cAAAAASUVORK5CYII=",
  WORDMARK: "data:image/png;base64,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",
  APP_ICON: "data:image/png;base64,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",
};

function proxyToken() {
  try {
    return kino.secret("proxyToken");
  } catch (_) {
    return "";
  }
}

async function worker(path, body) {
  const tok = proxyToken();
  const headers = { "Content-Type": "application/json" };
  if (tok) headers["X-Proxy-Token"] = tok;
  try {
    const res = await kino.fetch(API + path, {
      method: "POST",
      headers,
      body: JSON.stringify(body || {}),
      timeoutMs: 12000,
    });
    if (!res || !res.ok) return null;
    return res.json();
  } catch (_) {
    return null;
  }
}

async function tmdb(path, params) {
  await null;
  if (typeof kino.tmdb !== "function") return {};
  try {
    return await kino.tmdb(path, params);
  } catch (_) {
    return {};
  }
}

function parseRef(ref) {
  if (ref && typeof ref === "object") return ref;
  try {
    const o = JSON.parse(String(ref || "{}"));
    return o && typeof o === "object" ? o : {};
  } catch (_) {
    return {};
  }
}

function clean(v, max) {
  return String(v == null ? "" : v).replace(/\s+/g, " ").trim().slice(0, max || 200);
}

function runtimeText(min) {
  const n = Number(min) || 0;
  if (!n) return "";
  const h = Math.floor(n / 60);
  const m = n % 60;
  return h ? `${h} h ${m} min` : `${m} min`;
}

function sizeText(bytes) {
  const n = Number(bytes) || 0;
  if (!n) return "";
  if (n >= 1073741824) return (n / 1073741824).toFixed(2) + " GB";
  if (n >= 1048576) return (n / 1048576).toFixed(0) + " MB";
  return Math.max(1, Math.round(n / 1024)) + " KB";
}

function toItem(t, fallbackKind) {
  const kind = t.media_type === "tv" || t.media_type === "series" || fallbackKind === "series" ? "series" : "movie";
  const id = Number(t.id) || 0;
  const title = clean(t.title || t.name, 200);
  return {
    id: "tmdb-" + id,
    title,
    kind,
    poster: t.poster_path ? IMG + "w500" + t.poster_path : "",
    backdrop: t.backdrop_path ? IMG + "w1280" + t.backdrop_path : "",
    year: String((t.release_date || t.first_air_date || "").slice(0, 4)),
    rating: Number(t.vote_average) || 0,
    ref: JSON.stringify({ v: 1, tmdbId: id, kind, scope: SCOPE, copyId: COPY, alt: [] }),
    open: { screen: { args: { tmdbId: id, kind } } },
  };
}

function withScope(o) {
  return {
    v: 1,
    tmdbId: Number(o.tmdbId) || 0,
    kind: o.kind === "episode" ? "episode" : o.kind === "series" ? "series" : "movie",
    title: clean(o.title, 200),
    seriesTitle: clean(o.seriesTitle, 200),
    year: String(o.year || "").slice(0, 4),
    r: String(o.r || o.imdb || ""),
    scope: SCOPE,
    copyId: String(o.copyId || COPY),
    quality: String(o.quality || ""),
    variant: String(o.variant || ""),
    durationSec: Number(o.durationSec) || 7200,
    season: Number(o.season) || 0,
    episode: Number(o.episode) || 0,
    alt: [],
  };
}

async function epList(tmdbId, season, imdbId, seriesTitle) {
  const data = await tmdb(`/tv/${tmdbId}/season/${season}`);
  return (data.episodes || []).slice(0, 30).map((e) => {
    const num = Number(e.episode_number) || 0;
    const epTitle = clean(e.name || `Episodio ${num}`, 200);
    return {
      season,
      number: num,
      title: epTitle,
      still: e.still_path ? IMG + "w500" + e.still_path : "",
      overview: clean(e.overview, 400),
      runtime: runtimeText(e.runtime || 45),
      airDate: e.air_date || "",
      ref: JSON.stringify(withScope({
        tmdbId, kind: "episode", title: epTitle, seriesTitle, r: imdbId,
        season, episode: num, durationSec: (Number(e.runtime) || 45) * 60,
      })),
    };
  });
}

async function detail(tmdbId, kind, season) {
  const id = Number(tmdbId) || 0;
  const series = kind === "series" || kind === "tv";
  const p = series ? "/tv/" : "/movie/";
  const [info, credits, images, ext, extra] = await Promise.all([
    tmdb(p + id),
    tmdb(p + id + "/credits"),
    tmdb(p + id + "/images"),
    tmdb(p + id + "/external_ids"),
    tmdb(p + id + (series ? "/content_ratings" : "/release_dates")),
  ]);
  const logos = images.logos || [];
  const logo = (logos.find((l) => l.iso_639_1 === "es") || logos.find((l) => l.iso_639_1 === "en") || logos[0] || {}).file_path;
  let cert = "";
  if (series) {
    const cr = (extra.ratings || extra.results || []).find((r) => r.iso_3166_1 === "MX" || r.iso_3166_1 === "US") || (extra.ratings || extra.results || [])[0];
    cert = (cr && cr.rating) || "";
  } else {
    const all = (extra.results || []).flatMap((r) => r.release_dates || []);
    cert = ((all.find((d) => d.certification && /^[A-Z0-9+-]{1,6}$/.test(d.certification)) || {}).certification) || "";
  }
  const imdbId = clean(info.imdb_id || (ext && ext.imdb_id) || "", 32);
  const seasons = series
    ? (info.seasons || []).filter((s) => Number(s.season_number) > 0).slice(0, 30).map((s) => ({
        number: Number(s.season_number) || 0,
        name: clean(s.name || `Temporada ${s.season_number}`, 80),
        count: Number(s.episode_count) || 0,
      }))
    : [];
  const active = series ? Math.max(1, Math.min(Number(season) || 1, seasons.length ? seasons[seasons.length - 1].number : 1)) : 0;
  const episodes = series ? await epList(id, active, imdbId, clean(info.name || "", 200)) : [];
  const recs = await tmdb(p + id + "/recommendations");
  const runtime = runtimeText(info.runtime || (info.episode_run_time || [])[0] || (series ? info.last_episode_to_air && info.last_episode_to_air.runtime : 0));
  return {
    tmdbId: id,
    kind: series ? "series" : "movie",
    title: clean(info.title || info.name || "", 200),
    imdbId,
    backdrop: info.backdrop_path ? IMG + "original" + info.backdrop_path : "",
    poster: info.poster_path ? IMG + "w500" + info.poster_path : "",
    logo: logo ? IMG + "w500" + logo : "",
    vote: Number(info.vote_average || 0).toFixed(1),
    year: String((info.release_date || info.first_air_date || "").slice(0, 4)),
    runtime,
    durationSec: (Number(info.runtime) || 0) * 60 || 7200,
    cert,
    genres: (info.genres || []).map((g) => clean(g.name, 40)).filter(Boolean),
    overview: clean(info.overview, 1400),
    director: clean(((credits.crew || []).find((c) => c.job === "Director") || {}).name || "", 120),
    cast: (credits.cast || []).slice(0, 12).map((c) => ({
      name: clean(c.name, 80),
      role: clean(c.character, 80),
      photo: c.profile_path ? IMG + "w185" + c.profile_path : "",
    })),
    seasons,
    activeSeason: active,
    episodes,
    similar: (recs.results || []).slice(0, 14).map((t) => toItem(t, series ? "series" : "movie")),
  };
}

export async function home() {
  const [trending, movies, series, now, top] = await Promise.all([
    tmdb("/trending/all/week"),
    tmdb("/movie/popular"),
    tmdb("/tv/popular"),
    tmdb("/movie/now_playing"),
    tmdb("/movie/top_rated"),
  ]);
  const rows = [
    { id: "mp-trending", title: "Tendencias", items: (trending.results || []).slice(0, 20).map((t) => toItem(t)) },
    { id: "mp-now", title: "En cartelera", items: (now.results || []).slice(0, 20).map((t) => toItem(t, "movie")) },
    { id: "mp-movies", title: "Películas", items: (movies.results || []).slice(0, 20).map((t) => toItem(t, "movie")) },
    { id: "mp-series", title: "Series", items: (series.results || []).slice(0, 20).map((t) => toItem(t, "series")) },
    { id: "mp-top", title: "Mejor valoradas", items: (top.results || []).slice(0, 20).map((t) => toItem(t, "movie")) },
  ].filter((r) => r.items.length);
  return rows;
}

export async function section({ tab } = {}) {
  const tabs = [{ id: "todo", label: "Todo" }, { id: "pelis", label: "Películas" }, { id: "series", label: "Series" }];
  const chosen = tabs.some((t) => t.id === tab) ? tab : "todo";
  const rows = await home();
  const picked = chosen === "todo" ? rows : rows.filter((r) =>
    (chosen === "pelis" && (r.id === "mp-movies" || r.id === "mp-now" || r.id === "mp-top")) ||
    (chosen === "series" && r.id === "mp-series"));
  const first = picked.find((r) => r.items.length);
  return {
    tabs,
    tab: chosen,
    hero: first && first.items[0]
      ? { title: "Movie+", text: first.items[0].title || "Sala Movie+", image: first.items[0].backdrop }
      : { title: "Movie+", text: "Sala Movie+" },
    rows: picked,
  };
}

export async function search({ q } = {}) {
  const query = clean(q, 120);
  if (!query) return { items: [] };
  const data = await tmdb("/search/multi", { query, include_adult: false });
  return {
    items: (data.results || [])
      .filter((t) => t.media_type === "movie" || t.media_type === "tv")
      .slice(0, 40)
      .map((t) => toItem(t)),
  };
}

export async function browse(ref = "{}", cursor = null) {
  await null;
  const o = parseRef(ref);
  const p = o.kind === "series" ? "/discover/tv" : "/discover/movie";
  const data = await tmdb(p, { sort_by: "popularity.desc" });
  return { items: (data.results || []).slice(0, 30).map((t) => toItem(t, o.kind)) };
}

export async function episodes(ref = "{}") {
  await null;
  const o = parseRef(ref);
  const id = Number(o.tmdbId) || 0;
  const season = Number(o.season) || 1;
  if (!id) return { episodes: [] };
  const [info, ext] = await Promise.all([
    tmdb(`/tv/${id}`),
    tmdb(`/tv/${id}/external_ids`),
  ]);
  const imdbId = clean((info.external_ids && info.external_ids.imdb_id) || (ext && ext.imdb_id) || "", 32);
  const seriesTitle = clean(info.name || o.title || "", 200);
  const eps = await epList(id, season, imdbId, seriesTitle);
  return {
    series: {
      title: seriesTitle,
      poster: info.poster_path ? IMG + "w500" + info.poster_path : "",
      backdrop: info.backdrop_path ? IMG + "w1280" + info.backdrop_path : "",
      overview: clean(info.overview, 900),
      ids: imdbId ? { tmdb: id, imdb: imdbId } : { tmdb: id },
      genres: (info.genres || []).map((g) => g.name),
      year: String((info.first_air_date || "").slice(0, 4)),
      rating: Number(info.vote_average) || 0,
    },
    episodes: eps,
  };
}

export async function resolve(ref = "{}", options) {
  await null;
  const o = parseRef(ref);
  const tmdbId = Number(o.tmdbId) || 0;
  if (!tmdbId) return null;
  const inner = withScope(o);
  inner.copyId = COPY;
  inner.alt = [];
  return { external: { protocol: PROTOCOL, ref: JSON.stringify(inner) } };
}

export async function trailer(ref = "{}") {
  await null;
  const { tmdbId } = parseRef(ref);
  if (!tmdbId || typeof kino.plugins !== "object") return null;
  try {
    const t = await kino.plugins.call("imdb", "trailer", { tmdbId });
    if (!t || !Array.isArray(t.sources) || !t.sources.length) return null;
    return {
      sources: t.sources.slice(0, 8),
      headers: t.headers,
      thumbnail: t.thumbnail,
      durationMs: t.durationMs,
      expiresInSeconds: t.expiresInSeconds,
      title: t.title,
    };
  } catch (_) {
    return null;
  }
}

function backButton() {
  return {
    type: "IconButton",
    icon: "arrow_back",
    labelText: "Atrás",
    labelTextEn: "Back",
    onPressed: { event: "back" },
  };
}

function searchButton() {
  return {
    type: "IconButton",
    icon: "search",
    labelText: "Buscar",
    labelTextEn: "Search",
    onPressed: { event: "searchOpen" },
  };
}

function refreshButton() {
  return {
    type: "IconButton",
    icon: "refresh",
    labelText: "Actualizar",
    labelTextEn: "Refresh",
    onPressed: { event: "refresh" },
  };
}

function appBar(title, leading, actions) {
  return {
    type: "AppBar",
    title,
    titleEn: typeof title === "string" ? title : undefined,
    dense: true,
    backgroundColor: "surface",
    divider: false,
    leading,
    actions: actions || [],
  };
}

function marqueeTitle() {
  return {
    type: "Row",
    gap: 8,
    align: "center",
    children: [
      { type: "Image", url: ART.APP_ICON, w: 32, h: 32, aspect: "1:1", fit: "contain", alt: "Movie+" },
      { type: "Image", url: ART.WORDMARK, w: 120, h: 32, aspect: "4:1", fit: "contain", alt: "Movie+", altEn: "Movie+" },
    ],
  };
}

function goldRule() {
  return { type: "Image", url: ART.GOLD_RULE, aspect: "5:1", fit: "contain", fill: true, opacity: 0.9, alt: "" };
}

function filmStrip(extra) {
  return { type: "Image", url: ART.FILM_PERF, aspect: "5:1", fit: "cover", fill: true, opacity: 0.72, alt: "", ...(extra || {}) };
}

function scrim(extra) {
  return {
    type: "Image", url: ART.SCRIM, positioned: { top: 0, left: 0, right: 0, bottom: 0 },
    fit: "cover", alt: "", ...(extra || {}),
  };
}

function sectionHead(iconName, title, subtitle) {
  return {
    type: "Row", gap: 12, align: "center",
    children: [
      iconTile(iconName, { w: 40, h: 40 }),
      {
        type: "Column", weight: 1, gap: 0,
        children: [
          text(title, "h4", { bold: true, maxLines: 1 }),
          subtitle ? text(subtitle, "caption", { color: "muted", maxLines: 1 }) : null,
        ].filter(Boolean),
      },
    ],
  };
}

function icon(name, extra) {
  return { type: "Icon", name, ...(extra || {}) };
}

function text(value, style, extra) {
  const s = String(value == null ? "" : value);
  return { type: "Text", text: s, textEn: s, style: style || "p", ...(extra || {}) };
}

function badge(value, extra) {
  const s = String(value == null ? "" : value);
  const { background, ...rest } = extra || {};
  return { type: "Badge", text: s, textEn: s, ...rest };
}

function iconTile(name, extra) {
  return {
    type: "Column",
    w: 40,
    h: 40,
    align: "center",
    justify: "center",
    radius: "full",
    background: "surfaceVariant",
    children: [icon(name, { color: "primary" })],
    ...(extra || {}),
  };
}

function targetFromItem(item) {
  const o = parseRef(item && item.ref);
  return JSON.stringify({
    tmdbId: Number(o.tmdbId || String(item.id || "").replace("tmdb-", "")) || 0,
    kind: item.kind === "series" ? "series" : "movie",
    title: item.title || "",
    year: item.year || "",
    backdrop: item.backdrop || "",
  });
}

function detailTarget(d) {
  return JSON.stringify({
    tmdbId: d.tmdbId,
    kind: d.kind === "series" ? "series" : "movie",
    title: d.title || "",
    year: d.year || "",
    backdrop: d.backdrop || "",
  });
}

function episodeTarget(d, ep) {
  return JSON.stringify({
    tmdbId: d.tmdbId,
    kind: "episode",
    title: ep.title,
    seriesTitle: d.title,
    year: d.year,
    r: d.imdbId,
    season: ep.season,
    episode: ep.number,
    durationSec: Number((String(ep.runtime || "").match(/\d+/) || [45])[0]) * 60,
  });
}

function heroStack(item) {
  const isSeries = item.kind === "series";
  const target = targetFromItem(item);
  const backdrop = item.backdrop || item.poster || "";
  const meta = [item.year || "", isSeries ? "Serie" : "Película", "Exclusivo Movie+"].filter(Boolean).join("  ·  ");
  const children = [
    backdrop
      ? { type: "Image", url: backdrop, aspect: "16:9", fit: "cover", alt: item.title || "", altEn: item.title || "" }
      : { type: "Stack", h: 210, fill: true, background: "surfaceVariant", children: [
          { type: "Image", url: ART.WORDMARK, positioned: { left: 32, right: 32, top: 48, height: 52 }, fit: "contain", alt: "Movie+", altEn: "Movie+" },
        ] },
  ];
  if (backdrop) children.push(scrim());
  children.push(filmStrip({ positioned: { top: 0, left: 0, right: 0, height: 22 }, aspect: undefined, fit: "cover", opacity: 0.55 }));
  children.push({
    type: "Column",
    positioned: { left: 16, right: 16, bottom: 16 },
    gap: 8,
    children: [
      {
        type: "Row", wrap: true, gap: 8, align: "center",
        children: [
          badge("SALA MOVIE+", { color: "primary" }),
          item.rating ? badge("★ " + Number(item.rating).toFixed(1), { color: "primary" }) : null,
        ].filter(Boolean),
      },
      text(item.title || "Movie+", "h1", { bold: true, maxLines: 2 }),
      text(meta, "caption", { color: "primary", bold: true, maxLines: 1 }),
      {
        type: "Row", wrap: true, gap: 8, align: "center",
        children: [
          isSeries
            ? { type: "Button", variant: "primary", labelText: "Ver episodios", labelTextEn: "View episodes", icon: "play", onPressed: { event: "detail", arg: target } }
            : { type: "Button", variant: "primary", labelText: "Reproducir", labelTextEn: "Play", icon: "play", onPressed: { event: "play", arg: target } },
          { type: "Button", variant: "secondary", labelText: "Ver ficha", labelTextEn: "Details", icon: "info", onPressed: { event: "detail", arg: target } },
        ],
      },
    ],
  });
  return { type: "Stack", key: "mp-hero", fill: true, children };
}

function loadingView() {
  return {
    type: "Scaffold",
    appBar: appBar(marqueeTitle(), null, [searchButton()]),
    body: {
      type: "SingleChildScrollView",
      children: [{
        type: "Column", padding: 16, gap: 16,
        children: [
          {
            type: "Card", variant: "filled", radius: "large", padding: 24, fill: true,
            children: [{
              type: "Column", gap: 12, align: "center",
              children: [
                { type: "Image", url: ART.APP_ICON, w: 64, h: 64, aspect: "1:1", fit: "contain", alt: "Movie+" },
                text("Cargando cartelera...", "h3", { bold: true, textAlign: "center" }),
                text("Preparando la sala Movie+ para ti.", "p", { color: "muted", textAlign: "center" }),
                goldRule(),
                text("Películas y series · copias verificadas · solo Movie+", "caption", { color: "primary", textAlign: "center" }),
              ],
            }],
          },
          {
            type: "Card", variant: "outlined", radius: "large", padding: 16, fill: true,
            children: [{ type: "Row", gap: 12, align: "center", children: [
              iconTile("bolt"),
              { type: "Column", weight: 1, gap: 4, children: [
                text("Buscando estrenos", "h4", { bold: true }),
                text("Solo títulos disponibles en Movie+.", "caption", { color: "muted" }),
              ] },
            ] }],
          },
        ],
      }],
    },
  };
}

function emptyView() {
  return {
    type: "Scaffold",
    appBar: appBar(marqueeTitle(), null, [refreshButton()]),
    body: {
      type: "SingleChildScrollView",
      children: [{
        type: "Column", padding: 16, gap: 16,
        children: [{
          type: "Card", variant: "filled", radius: "large", padding: 24, fill: true,
          children: [{
            type: "Column", gap: 12, align: "center",
            children: [
              { type: "Image", url: ART.APP_ICON, w: 56, h: 56, aspect: "1:1", fit: "contain", alt: "Movie+" },
              text("No se pudo cargar la cartelera Movie+", "h3", { bold: true, textAlign: "center" }),
              text("Revisa tu conexión e inténtalo de nuevo.", "p", { color: "muted", textAlign: "center" }),
              { type: "Button", variant: "primary", labelText: "Reintentar", labelTextEn: "Retry", icon: "refresh", onPressed: { event: "refresh" } },
            ],
          }],
        }],
      }],
    },
  };
}

function rowRef(row) {
  if (row.id === "mp-series") return JSON.stringify({ v: 1, kind: "series" });
  if (row.id === "mp-movies" || row.id === "mp-now" || row.id === "mp-top") return JSON.stringify({ v: 1, kind: "movie" });
  return "";
}

function mainView(state) {
  if (!state.loaded) return loadingView();
  const rows = Array.isArray(state.rows) ? state.rows : [];
  const hero = state.hero || (rows[0] && rows[0].items && rows[0].items[0]) || null;
  if (!rows.length || !hero) return emptyView();
  const rails = [];
  for (const row of rows) {
    if (!row || !Array.isArray(row.items) || !row.items.length) continue;
    const rail = {
      type: "titleRail", key: "rail-" + String(row.id || rails.length),
      title: clean(row.title, 60), titleEn: clean(row.title, 60),
      items: row.items.slice(0, 16), size: "medium",
    };
    const ref = rowRef(row);
    if (ref) rail.ref = ref;
    rails.push(rail);
  }
  return {
    type: "Scaffold",
    appBar: appBar(marqueeTitle(), null, [searchButton(), refreshButton()]),
    body: {
      type: "SingleChildScrollView",
      children: [{
        type: "Column", gap: 0,
        children: [
          heroStack(hero),
          {
            type: "Column", padding: { left: 16, right: 16, top: 16, bottom: 32 }, gap: 24,
            children: [
              {
                type: "Card", variant: "filled", radius: "large", padding: 12, fill: true,
                border: { width: 1, color: "primary" },
                children: [{
                  type: "Row", gap: 12, align: "center",
                  children: [
                    { type: "Image", url: ART.APP_ICON, w: 40, h: 40, aspect: "1:1", fit: "contain", alt: "Movie+" },
                    {
                      type: "Column", weight: 1, gap: 4,
                      children: [
                        text("PROYECCIÓN MOVIE+", "label", { color: "primary", bold: true }),
                        text("Cartelera curada, copias verificadas y tu próxima función a un toque.", "caption", { color: "muted", maxLines: 2 }),
                      ],
                    },
                    icon("play", { color: "primary" }),
                  ],
                }],
              },
              sectionHead("movie", "Cartelera", "Lo que hoy está dando en la sala Movie+"),
              goldRule(),
              ...rails,
            ],
          },
        ],
      }],
    },
  };
}

function searchResultCard(item) {
  const target = targetFromItem(item);
  return {
    type: "Card", key: "res-" + String(item.id || ""),
    variant: "filled", radius: "large", padding: 8, fill: true,
    onTap: { event: "detail", arg: target },
    children: [{
      type: "Row", gap: 12, align: "center",
      children: [
        item.poster
          ? { type: "Image", url: item.poster, w: 48, h: 64, aspect: "2:3", fit: "cover", alt: item.title || "", altEn: item.title || "" }
          : iconTile("movie", { w: 48, h: 64, radius: "medium" }),
        {
          type: "Column", weight: 1, gap: 4,
          children: [
            text(item.title || "", "h4", { bold: true, maxLines: 2 }),
            {
              type: "Row", wrap: true, gap: 8, align: "center",
              children: [
                badge(item.kind === "series" ? "Serie" : "Película", { color: "primary" }),
                item.year ? text(item.year, "caption", { color: "muted" }) : null,
                item.rating ? text("★ " + Number(item.rating).toFixed(1), "caption", { color: "primary", bold: true }) : null,
              ].filter(Boolean),
            },
          ],
        },
        icon("play", { color: "primary" }),
      ],
    }],
  };
}

function searchView(state) {
  const q = clean(state.searchQ, 120);
  const results = Array.isArray(state.searchResults) ? state.searchResults : [];
  const loading = !!state.searchLoading;
  const done = !!state.searchDone;
  const children = [
    {
      type: "Card", variant: "filled", radius: "large", padding: 16, fill: true,
      children: [{
        type: "Column", gap: 12,
        children: [
          {
            type: "Row", gap: 12, align: "center",
            children: [
              iconTile("search", { w: 40, h: 40 }),
              { type: "Column", weight: 1, gap: 4, children: [
                text("Encuentra tu próxima función", "h3", { bold: true }),
                text("Busca solo dentro del catálogo Movie+.", "caption", { color: "muted" }),
              ] },
            ],
          },
          goldRule(),
          {
            type: "TextField", key: "q", kind: "search",
            labelText: "Buscar en Movie+", labelTextEn: "Search Movie+",
            hintText: "Película o serie...", hintTextEn: "Movie or series...",
            maxLength: 120, value: q,
            onSubmitted: { event: "search" },
            trailingIcon: "search",
            trailingLabel: "Buscar", trailingLabelEn: "Search",
            onTrailingTap: { event: "search" },
          },
          {
            type: "Row", wrap: true, gap: 8,
            children: [
              { type: "Button", variant: "primary", labelText: "Buscar", labelTextEn: "Search", icon: "search", onPressed: { event: "search" } },
              { type: "Button", variant: "secondary", labelText: "Limpiar", labelTextEn: "Clear", icon: "close", onPressed: { event: "clearSearch" } },
            ],
          },
        ],
      }],
    },
  ];
  if (loading) {
    children.push({
      type: "Card", variant: "outlined", radius: "large", padding: 16, fill: true,
      children: [{ type: "Row", gap: 12, align: "center", children: [icon("search", { color: "primary" }), text("Buscando en Movie+...", "p", { color: "muted" })] }],
    });
  } else if (done && results.length) {
    children.push({
      type: "Column", gap: 12,
      children: [
        {
          type: "Row", gap: 8, align: "center",
          children: [
            text(results.length + (results.length === 1 ? " resultado" : " resultados") + " en Movie+", "label", { color: "primary", bold: true }),
            { type: "Image", url: ART.GOLD_RULE, aspect: "5:1", fit: "contain", weight: 1, opacity: 0.8, alt: "" },
          ],
        },
        ...results.slice(0, 40).map(searchResultCard),
      ],
    });
  } else if (done && q) {
    children.push({
      type: "Card", variant: "outlined", radius: "large", padding: 24, fill: true,
      children: [{ type: "Column", gap: 8, align: "center", children: [
        icon("search", { color: "primary" }),
        text("Sin resultados en Movie+.", "h4", { bold: true, textAlign: "center" }),
        text("Prueba con otro título o revisa la ortografía.", "caption", { color: "muted", textAlign: "center" }),
      ] }],
    });
  } else {
    children.push({
      type: "Card", variant: "outlined", radius: "large", padding: 24, fill: true,
      children: [{ type: "Row", gap: 12, align: "center", children: [
        iconTile("movie"),
        { type: "Column", weight: 1, gap: 4, children: [
          text("Escribe un título para buscar en la cartelera Movie+.", "p"),
          text("Películas y series, sin salir de la sala.", "caption", { color: "muted" }),
        ] },
      ] }],
    });
  }
  return {
    type: "Scaffold",
    appBar: appBar("Buscar en Movie+", backButton(), []),
    body: { type: "SingleChildScrollView", children: [{ type: "Column", padding: 16, gap: 16, children }] },
  };
}

function detailHero(d) {
  const isSeries = d.kind === "series";
  const children = [{
    type: "Image",
    url: d.backdrop || d.poster || ART.WORDMARK,
    aspect: "16:9",
    fit: d.backdrop || d.poster ? "cover" : "contain",
    alt: d.title || "", altEn: d.title || "",
  }];
  if (d.backdrop || d.poster) children.push(scrim());
  children.push(filmStrip({ positioned: { top: 0, left: 0, right: 0, height: 22 }, aspect: undefined, opacity: 0.55 }));
  children.push({
    type: "Column", positioned: { left: 16, right: 16, bottom: 14 }, gap: 8,
    children: [
      {
        type: "Row", wrap: true, gap: 8, align: "center",
        children: [
          badge(isSeries ? "SERIE" : "PELÍCULA", { color: "primary" }),
          d.year ? badge(d.year, { color: "primary" }) : null,
          d.vote && d.vote !== "0.0" ? badge("★ " + d.vote, { color: "primary" }) : null,
        ].filter(Boolean),
      },
      d.logo
        ? { type: "Image", url: d.logo, h: 64, aspect: "3:1", fit: "contain", alt: d.title || "", altEn: d.title || "" }
        : text(d.title || "Movie+", "h1", { bold: true, maxLines: 2 }),
    ],
  });
  return { type: "Stack", key: "mp-detail-hero", fill: true, children };
}

function episodeCard(d, ep) {
  const thumb = ep.still
    ? { type: "Image", url: ep.still, w: 120, h: 64, aspect: "16:9", fit: "cover", alt: ep.title || "", altEn: ep.title || "" }
    : { type: "Column", w: 120, h: 64, align: "center", justify: "center", radius: "medium", background: "surfaceVariant", children: [icon("tv", { color: "primary" })] };
  return {
    type: "Card", key: "ep-" + ep.season + "-" + ep.number,
    variant: "filled", radius: "large", padding: 8, fill: true,
    onTap: { event: "play", arg: episodeTarget(d, ep) },
    children: [{
      type: "Row", gap: 12, align: "start",
      children: [
        thumb,
        {
          type: "Column", weight: 1, gap: 4,
          children: [
            text("E" + ep.number + "  ·  " + ep.title, "h4", { bold: true, maxLines: 2 }),
            {
              type: "Row", wrap: true, gap: 8, align: "center",
              children: [
                ep.runtime ? text(ep.runtime, "caption", { color: "primary", bold: true }) : null,
                ep.airDate ? text(ep.airDate, "caption", { color: "muted" }) : null,
              ].filter(Boolean),
            },
            ep.overview ? text(ep.overview, "caption", { color: "muted", maxLines: 2 }) : null,
            { type: "Row", gap: 4, align: "center", children: [icon("play", { color: "primary" }), text("Ver copias", "caption", { color: "primary", bold: true })] },
          ].filter(Boolean),
        },
      ],
    }],
  };
}

function detailView(state) {
  const d = state.detail;
  if (!d) return loadingView();
  const isSeries = d.kind === "series";
  const firstEp = d.episodes && d.episodes.length ? d.episodes[0] : null;
  const mainTarget = isSeries && firstEp
    ? episodeTarget(d, firstEp)
    : JSON.stringify({ tmdbId: d.tmdbId, kind: "movie", title: d.title, year: d.year, r: d.imdbId, durationSec: d.durationSec || 7200 });
  const mainLabel = isSeries && firstEp ? "Reproducir T" + d.activeSeason + " E" + firstEp.number : "Reproducir";
  const overviewLong = (d.overview || "").length > 260;
  const info = [
    {
      type: "Row", wrap: true, gap: 8, align: "center",
      children: [
        { type: "Button", variant: "primary", labelText: mainLabel, labelTextEn: "Play", icon: "play", onPressed: { event: "play", arg: mainTarget } },
        { type: "Button", variant: "secondary", labelText: "Tráiler", labelTextEn: "Trailer", icon: "movie", onPressed: { event: "trailer", arg: JSON.stringify({ tmdbId: d.tmdbId, kind: d.kind, title: d.title }) } },
        { type: "IconButton", icon: "heart", labelText: "Mi lista", labelTextEn: "My list", onPressed: { event: "fav", arg: JSON.stringify({ tmdbId: d.tmdbId, title: d.title }) } },
      ],
    },
    text([d.year, d.runtime, d.cert, "Solo en Movie+"].filter(Boolean).join("  ·  "), "caption", { color: "primary", bold: true }),
    d.genres && d.genres.length
      ? { type: "Row", wrap: true, gap: 8, children: d.genres.map((g) => badge(g, { color: "primary" })) }
      : null,
    d.overview
      ? {
          type: "Card", variant: "filled", radius: "large", padding: 16, fill: true,
          border: { width: 1, color: "primary" },
          children: [{
            type: "Column", gap: 8,
            children: [
              { type: "Row", gap: 8, align: "center", children: [icon("info", { color: "primary" }), text("Sinopsis", "label", { color: "primary", bold: true })] },
              text(d.overview, "p", overviewLong && !state.expanded ? { maxLines: 6 } : {}),
              overviewLong
                ? { type: "Button", variant: "text", labelText: state.expanded ? "Menos" : "Más", labelTextEn: state.expanded ? "Less" : "More", onPressed: { event: "toggleMore" } }
                : null,
            ].filter(Boolean),
          }],
        }
      : null,
    d.director
      ? {
          type: "Card", variant: "outlined", radius: "large", padding: 12, fill: true,
          children: [{ type: "Row", gap: 8, align: "center", children: [
            icon("person", { color: "primary" }),
            text("Dirección", "caption", { color: "muted" }),
            text(d.director, "p", { bold: true, maxLines: 2 }),
          ] }],
        }
      : null,
  ].filter(Boolean);

  const blocks = [detailHero(d), { type: "Column", padding: { left: 16, right: 16, bottom: 8 }, gap: 12, children: info }];

  if (isSeries && d.seasons && d.seasons.length) {
    const eps = d.episodes || [];
    blocks.push({
      type: "Column", padding: { left: 16, right: 16, top: 8 }, gap: 12,
      children: [
        sectionHead("tv", "Temporadas", "Episodios de la serie"),
        {
          type: "Row", wrap: true, gap: 8,
          children: d.seasons.slice(0, 12).map((s) => ({
            type: "Button",
            variant: s.number === d.activeSeason ? "primary" : "secondary",
            labelText: "Temporada " + s.number, labelTextEn: "Season " + s.number,
            onPressed: { event: "season", arg: String(s.number) },
          })),
        },
        goldRule(),
        {
          type: "Row", gap: 8, align: "center",
          children: [
            icon("play", { color: "primary" }),
            { type: "Column", weight: 1, gap: 0, children: [
              text("Episodios · Temporada " + d.activeSeason, "h3", { bold: true }),
              text(eps.length ? eps.length + " episodios disponibles" : "Sin episodios listados", "caption", { color: "muted" }),
            ] },
          ],
        },
        ...(eps.length
          ? eps.slice(0, 30).map((ep) => episodeCard(d, ep))
          : [{ type: "Card", variant: "outlined", radius: "large", padding: 16, fill: true, children: [text("Sin episodios listados en TMDB para esta temporada.", "p", { color: "muted" })] }]),
      ],
    });
  }

  if (d.cast && d.cast.length) {
    blocks.push({
      type: "Column", padding: { left: 16, right: 16, top: 8 }, gap: 12,
      children: [
        sectionHead("person", "Reparto", "Quienes dan vida a la historia"),
        {
          type: "SingleChildScrollView", direction: "horizontal",
          children: [{
            type: "Row", gap: 12,
            children: d.cast.slice(0, 12).map((c) => ({
              type: "Column", w: 80, gap: 4, align: "center",
              children: [
                c.photo
                  ? { type: "CircleAvatar", image: c.photo, radius: 30, labelText: c.name }
                  : { type: "CircleAvatar", text: (c.name || "?").slice(0, 1), radius: 30, labelText: c.name },
                text(c.name, "caption", { maxLines: 2, bold: true, textAlign: "center" }),
                c.role ? text(c.role, "caption", { color: "muted", maxLines: 2, textAlign: "center" }) : null,
              ].filter(Boolean),
            })),
          }],
        },
      ],
    });
  }

  if (d.similar && d.similar.length) {
    blocks.push({
      type: "Column", padding: { left: 16, right: 16, top: 8, bottom: 32 }, gap: 12,
      children: [
        sectionHead("bolt", "También en Movie+", "Sigue con la próxima función"),
        goldRule(),
        { type: "titleRail", key: "mp-similar", title: "Similares", titleEn: "Similar", items: d.similar.slice(0, 16), size: "medium" },
      ],
    });
  }

  return {
    type: "Scaffold",
    appBar: appBar(clean(d.title, 60) || "Movie+", backButton(), [searchButton()]),
    body: { type: "SingleChildScrollView", children: [{ type: "Column", gap: 12, children: blocks }] },
  };
}

function sheetHero() {
  return [
    {
      type: "Card", variant: "filled", radius: "large", padding: 16, fill: true,
      border: { width: 1, color: "primary" },
      children: [{
        type: "Row", gap: 12, align: "center",
        children: [
          { type: "Image", url: ART.APP_ICON, w: 40, h: 40, aspect: "1:1", fit: "contain", alt: "Movie+" },
          { type: "Column", weight: 1, gap: 4, children: [
            text("Elige tu función", "h3", { bold: true }),
            text("Copias verificadas de Movie+ · sin otros portales", "caption", { color: "muted", maxLines: 2 }),
          ] },
          icon("play", { color: "primary" }),
        ],
      }],
    },
    goldRule(),
  ];
}

function noticeCard(iconName, title, body, extra) {
  return {
    type: "Card",
    variant: "filled",
    radius: "large",
    padding: 16,
    fill: true,
    children: [{
      type: "Row",
      gap: 12,
      align: "start",
      children: [
        iconTile(iconName, { color: "warning" }),
        { type: "Column", weight: 1, gap: 4, children: [
          text(title, "h4", { bold: true }),
          text(body, "p", { color: "muted" }),
          ...(extra && extra.length ? extra : []),
        ] },
      ],
    }],
  };
}

function copiesSheet(ctx, copies, meta) {
  const nodes = sheetHero();
  const data = meta || {};
  const baseCtx = {
    tmdbId: Number(ctx.tmdbId) || 0,
    kind: ctx.kind || "movie",
    title: clean(ctx.title, 200),
    seriesTitle: clean(ctx.seriesTitle, 200),
    year: String(ctx.year || ""),
    r: String(ctx.r || ""),
    season: Number(ctx.season) || 0,
    episode: Number(ctx.episode) || 0,
    durationSec: Number(ctx.durationSec) || 7200,
  };
  const list = Array.isArray(copies) ? copies : [];
  if (data.noPlayable) {
    nodes.push({
      type: "Card", variant: "filled", radius: "large", padding: 16, fill: true,
      border: { width: 1, color: "primary" },
      children: [{
        type: "Column", gap: 8, align: "center",
        children: [
          iconTile("warning", { w: 48, h: 48, color: "warning" }),
          text("Sin copia reproducible en Movie+", "h4", { bold: true, textAlign: "center" }),
          text("Movie+ no tiene una copia reproducible para este título ahora mismo. Las copias disponibles están bloqueadas o no responden.", "p", { color: "muted", textAlign: "center" }),
          text("Prueba con otro título o vuelve más tarde.", "caption", { color: "muted", textAlign: "center" }),
        ],
      }],
    });
    nodes.push({ type: "Button", variant: "secondary", labelText: "Cerrar", labelTextEn: "Close", icon: "check", onPressed: { close: true } });
    return nodes;
  }
  if (!list.length) {
    nodes.push({
      type: "Card", variant: "filled", radius: "large", padding: 16, fill: true,
      border: { width: 1, color: "primary" },
      children: [{
        type: "Column", gap: 8, align: "center",
        children: [
          iconTile(data.failed ? "warning" : "info", { w: 48, h: 48 }),
          text("No se pudieron consultar las copias de Movie+", "h4", { bold: true, textAlign: "center" }),
          text(data.failed ? "Revisa tu conexión e inténtalo de nuevo." : "Movie+ no devolvió copias disponibles para este título ahora mismo.", "p", { color: "muted", textAlign: "center" }),
          { type: "Button", variant: "primary", labelText: "Reintentar", labelTextEn: "Retry", icon: "refresh", onPressed: { event: "play", arg: JSON.stringify(baseCtx) } },
        ],
      }],
    });
    return nodes;
  }
  nodes.push({
    type: "Card", key: "copy-auto", variant: "filled", radius: "large", padding: 16, fill: true,
    border: { width: 1, color: "primary" },
    onTap: { event: "pick", arg: JSON.stringify({ ...baseCtx, copyId: COPY, quality: "", variant: "" }) },
    children: [{
      type: "Row", gap: 12, align: "center",
      children: [
        iconTile("bolt", { w: 40, h: 40 }),
        { type: "Column", weight: 1, gap: 4, children: [
          text("Automático", "h4", { bold: true }),
          text("Movie+ elige la mejor copia disponible", "caption", { color: "muted", maxLines: 2 }),
        ] },
        icon("play", { color: "primary" }),
      ],
    }],
  });
  nodes.push({
    type: "Row", gap: 8, align: "center",
    children: [
      icon("movie", { color: "primary" }),
      text("Copias disponibles", "label", { color: "primary", bold: true }),
      text(list.length > 8 ? "Top 8 de " + list.length : String(list.length), "caption", { color: "muted" }),
    ],
  });
  list.slice(0, 8).forEach((c, idx) => {
    const label = clean(c.label || ("MoviePlus · " + (c.quality || "1080p")), 80);
    const bits = [sizeText(c.size) || c.sizeText || "", c.audio || "", c.variantId && c.variantId !== label ? String(c.variantId).slice(0, 40) : ""].filter(Boolean).join("  ·  ");
    nodes.push({
      type: "Card", key: "copy-" + String(c.variantId || c.arg || label),
      variant: "filled", radius: "large", padding: 12, fill: true,
      onTap: {
        event: "pick",
        arg: JSON.stringify({
          ...baseCtx,
          copyId: String(c.arg || COPY),
          quality: String(c.quality || ""),
          variant: String(c.variantId || c.variant || ""),
        }),
      },
      children: [{
        type: "Row", gap: 12, align: "center",
        children: [
          {
            type: "Column", w: 40, h: 40, align: "center", justify: "center", radius: "full",
            background: "primary",
            children: [text(String(idx + 1).padStart(2, "0"), "caption", { bold: true })],
          },
          {
            type: "Column", weight: 1, gap: 4,
            children: [
              text(label, "p", { bold: true, maxLines: 2 }),
              {
                type: "Row", wrap: true, gap: 8, align: "center",
                children: [
                  c.quality ? badge(String(c.quality), { color: "primary" }) : null,
                  bits ? text(bits, "caption", { color: "muted", maxLines: 2 }) : text("Solo Movie+", "caption", { color: "muted" }),
                ].filter(Boolean),
              },
            ],
          },
          icon("play", { color: "primary" }),
        ],
      }],
    });
  });
  nodes.push(text("Contenido exclusivo de Movie+ · copias verificadas al momento", "caption", { color: "muted", textAlign: "center" }));
  return nodes;
}

function copiesContext(arg) {
  const a = parseRef(arg);
  return a && a.tmdbId ? a : {};
}

export async function screen({ state = {}, route = {} } = {}) {
  await null;
  if (route.name === "detail" && state.detail) return detailView(state);
  if (route.name === "search") return searchView(state);
  return mainView(state);
}

export async function screenEvent({ name, arg, value, state = {}, route = {} } = {}) {
  await null;
  if (name === "open") {
    const a = parseRef(route.args || state.openArgs || "{}");
    if (a && a.tmdbId) {
      const d = await detail(a.tmdbId, a.kind || "movie", a.season || 1);
      return { state: { detail: d, expanded: false }, route: { push: "detail" } };
    }
    const rows = await home();
    const hero = rows[0] && rows[0].items && rows[0].items[0] ? rows[0].items[0] : null;
    return { state: { rows, hero, loaded: true } };
  }
  if (name === "refresh") {
    const rows = await home();
    const hero = rows[0] && rows[0].items && rows[0].items[0] ? rows[0].items[0] : null;
    return { state: { rows, hero, loaded: true } };
  }
  if (name === "back") return { route: { pop: true } };
  if (name === "searchOpen") return { route: { push: "search" } };
  if (name === "search") {
    const q = clean(value != null ? value : arg, 120) || clean(state.searchQ, 120);
    if (!q) return { state: { searchQ: "", searchResults: [], searchDone: false } };
    const data = await search({ q });
    return { state: { searchQ: q, searchResults: data.items || [], searchDone: true } };
  }
  if (name === "clearSearch") return { state: { searchQ: "", searchResults: [], searchDone: false } };
  if (name === "detail") {
    const a = parseRef(arg);
    const id = Number(a.tmdbId) || 0;
    if (!id) return { toast: "Título no disponible" };
    const d = await detail(id, a.kind || "movie", a.season || 1);
    return { state: { detail: d, expanded: false }, route: { push: "detail" } };
  }
  if (name === "toggleMore") return { state: { expanded: !state.expanded } };
  if (name === "season") {
    const d = state.detail;
    if (!d || !d.tmdbId) return null;
    const season = Number(arg) || 1;
    const eps = await epList(d.tmdbId, season, d.imdbId || "", d.title || "");
    return { state: { detail: { ...d, activeSeason: season, episodes: eps } } };
  }
  if (name === "play") {
    const ctx = copiesContext(arg);
    if (!ctx.tmdbId) return { toast: "Título no disponible" };
    const data = await worker("/copies", {
      tmdbId: ctx.tmdbId,
      kind: ctx.kind === "episode" ? "episode" : (ctx.kind || "movie"),
      scope: SCOPE,
      plugin: SCOPE,
      title: ctx.title || "",
      seriesTitle: ctx.seriesTitle || "",
      year: ctx.year || "",
      r: ctx.r || "",
      season: ctx.season || 0,
      episode: ctx.episode || 0,
      durationSec: Number(ctx.durationSec) || 7200,
    });
    const copies = data && Array.isArray(data.items) ? data.items : [];
    const meta = {
      noPlayable: !!(data && data.noPlayable),
      failed: !data,
      error: data && data.error ? String(data.error) : "",
    };
    return {
      sheet: {
        title: "Copias Movie+",
        titleEn: "Movie+ copies",
        body: copiesSheet(ctx, copies, meta),
      },
    };
  }
  if (name === "pick") {
    const c = parseRef(arg);
    const tmdbId = Number(c.tmdbId) || 0;
    if (!tmdbId) return { toast: "Copia no disponible" };
    const ref = withScope({
      tmdbId,
      kind: c.kind || "movie",
      title: c.title || "",
      seriesTitle: c.seriesTitle || "",
      year: c.year || "",
      r: c.r || "",
      copyId: c.copyId || COPY,
      quality: c.quality || "",
      variant: c.variant || "",
      durationSec: Number(c.durationSec) || 7200,
      season: Number(c.season) || 0,
      episode: Number(c.episode) || 0,
    });
    return {
      go: {
        play: {
          ref: JSON.stringify(ref),
          kind: ref.kind,
          id: "tmdb-" + tmdbId,
          title: clean(ref.title || ref.seriesTitle || "", 200),
        },
      },
    };
  }
  if (name === "trailer") {
    const a = parseRef(arg);
    const t = await trailer(JSON.stringify({ tmdbId: a.tmdbId, kind: a.kind }));
    if (!t || !t.sources || !t.sources.length) return { toast: "Tráiler no disponible" };
    return { go: { url: { href: t.sources[0].url, title: t.title || a.title || "Tráiler" } } };
  }
  if (name === "fav") {
    const a = parseRef(arg);
    if (a.tmdbId) {
      try { kino.storage.set("fav:" + a.tmdbId, "1"); } catch (_) {}
    }
    return { toast: "Guardado en Mi lista" };
  }
  return null;
}
