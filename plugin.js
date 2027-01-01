// Movie+ — Sala Movie+. Solo catálogo TMDB y resolución aislada suite:movieplus.
const IMG = "https://image.tmdb.org/t/p/";
const API = "https://juandrexter.dev.ar/jrle/v1/v2";
const PROTOCOL = "juanresolve-local";
const SCOPE = "movieplus";
const COPY = "suite:movieplus";
const ART = {
  SCRIM: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAABACAYAAAAnBDaKAAAARUlEQVR42uXNsREAIAxCURKjKdx/XzcwFZ4o9buPZU7s5ihWggBg3MIh4PyCBGj8wg0XoXART4B+wcUnYCgUJEAqFMhgAY2TAgZqCx2eAAAAAElFTkSuQmCC",
  SCRIM_SOFT: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAABACAYAAAAnBDaKAAAARUlEQVR42uXNuwkAMAwDUfkTXGT/fbOBU4TAgVUfela11c112XuQkuzvw6DA/z8QCEIQACIAxJAgAUQCiCHBAhALQLTBAaE+AblTwmOHAAAAAElFTkSuQmCC",
  FADE_RIGHT: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAAAICAYAAABJYvnfAAAAKklEQVR42mNkZ+f+ysDA8IcA/jtc1TAxjHAwGgCjATAaAKMBMBoAIxkAACK/PykxrrOnAAAAAElFTkSuQmCC",
  GOLD_RULE: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAECAYAAADI6bw8AAAALUlEQVR42mN8scHrCAMDAxMaZiZTDJsaBgYGhn9o+C8BPtFiMAuGLBj1wEADACvuGa4ZiVwzAAAAAElFTkSuQmCC",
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
      timeoutMs: 9000,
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

function closeButton() {
  return {
    type: "IconButton",
    icon: "close",
    labelText: "Cerrar",
    labelTextEn: "Close",
    onPressed: { close: true },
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

function appBar(title, leading, actions) {
  return {
    type: "AppBar",
    title,
    titleEn: title,
    dense: true,
    leading,
    actions: actions || [],
  };
}

function marqueeTitle() {
  return {
    type: "Row",
    gap: 8,
    style: { mainAxisAlignment: "start", crossAxisAlignment: "center" },
    children: [
      { type: "Image", url: ART.APP_ICON, width: 32, height: 32, aspect: "1:1", fit: "contain", alt: "Movie+" },
      { type: "Text", text: "Movie+", textEn: "Movie+", style: "h3", bold: true },
    ],
  };
}

function heroStack(item) {
  const target = JSON.stringify({
    tmdbId: Number(String(item.id || "").replace("tmdb-", "")) || 0,
    kind: item.kind || "movie",
    title: item.title || "",
    year: item.year || "",
    backdrop: item.backdrop || "",
  });
  const children = [
    { type: "Image", url: item.backdrop || item.poster, aspect: "16:9", fit: "cover", alt: item.title || "", altEn: item.title || "" },
  ];
  if (item.backdrop) {
    children.push({
      type: "Image",
      url: ART.SCRIM,
      positioned: { top: 0, left: 0, right: 0, bottom: 0 },
      fit: "cover",
      alt: "",
    });
  }
  children.push({
    type: "Column",
    positioned: { left: 16, right: 16, bottom: 16 },
    gap: 4,
    children: [
      { type: "Text", text: clean(item.title, 120), textEn: clean(item.title, 120), style: "h2", bold: true, maxLines: 2 },
      {
        type: "Text",
        text: [item.year, item.rating ? "★ " + Number(item.rating).toFixed(1) : "", "Solo en Movie+"].filter(Boolean).join(" · "),
        style: "caption",
        color: "primary",
        maxLines: 1,
      },
      {
        type: "Row",
        wrap: true,
        gap: 8,
        style: { padding: { top: 8 } },
        children: [
          {
            type: "ElevatedButton",
            labelText: "Reproducir",
            labelTextEn: "Play",
            icon: "play_arrow",
            onPressed: { event: "play", arg: target },
          },
          {
            type: "Button",
            variant: "secondary",
            labelText: "Ficha",
            labelTextEn: "Details",
            icon: "info",
            onPressed: { event: "detail", arg: target },
          },
        ],
      },
    ],
  });
  return { type: "Stack", key: "mp-hero", children };
}

function rowCard(item) {
  return {
    type: "Stack",
    key: item.id,
    onTap: { event: "detail", arg: JSON.stringify({ tmdbId: Number(String(item.id).replace("tmdb-", "")) || 0, kind: item.kind }) },
    focusData: {
      backdrop: item.backdrop,
      title: item.title,
      subtitle: [item.year, item.rating ? "★ " + Number(item.rating).toFixed(1) : ""].filter(Boolean).join(" · "),
      id: item.id,
      kind: item.kind,
    },
    children: [
      { type: "Image", url: item.poster || item.backdrop, aspect: "2:3", fit: "cover", alt: item.title || "", altEn: item.title || "" },
    ],
  };
}

function mainView(state) {
  const rows = state.rows || [];
  const hero = state.hero || (rows[0] && rows[0].items && rows[0].items[0]) || null;
  const children = [];
  if (hero) children.push({ type: "Stack", gap: 0, children: [heroStack(hero)] });
  if (!rows.length) {
    if (state.loaded) {
      children.push({ type: "Text", text: "No se pudo cargar la cartelera de Movie+.", textEn: "Movie+ lineup failed to load.", style: "p", color: "muted" });
      children.push({
        type: "Button",
        variant: "secondary",
        labelText: "Reintentar",
        labelTextEn: "Retry",
        icon: "refresh",
        onPressed: { event: "refresh" },
      });
    } else {
      children.push({ type: "Skeleton", kind: "block" });
      children.push({ type: "Text", text: "Cargando cartelera…", style: "caption", color: "muted" });
    }
  }
  for (const row of rows) {
    if (!row.items || !row.items.length) continue;
    children.push({
      type: "Column",
      gap: 8,
      children: [
        { type: "Text", text: row.title, textEn: row.title, style: "h3", bold: true },
        { type: "titleRail", title: row.title, titleEn: row.title, items: row.items.map(rowCard) },
      ],
    });
  }
  return {
    type: "Scaffold",
    appBar: appBar(marqueeTitle(), closeButton(), [searchButton()]),
    body: {
      type: "SingleChildScrollView",
      children: [{ type: "Column", padding: 16, gap: 24, children }],
    },
  };
}

function searchView(state) {
  const results = state.searchResults || [];
  const children = [
    {
      type: "TextField",
      key: "q",
      kind: "search",
      labelText: "Buscar película o serie",
      labelTextEn: "Search movie or series",
      hintText: "Solo catálogo Movie+",
      hintTextEn: "Movie+ catalog only",
      value: String(state.searchQ || ""),
      onSubmitted: { event: "search" },
    },
    {
      type: "Row",
      gap: 8,
      children: [
        { type: "Button", variant: "primary", labelText: "Buscar", labelTextEn: "Search", icon: "search", onPressed: { event: "search" } },
        { type: "Button", variant: "text", labelText: "Limpiar", labelTextEn: "Clear", onPressed: { event: "clearSearch" } },
      ],
    },
  ];
  if (state.searching) children.push({ type: "Skeleton", kind: "list", count: 4 });
  else if (results.length) {
    for (const it of results.slice(0, 24)) {
      children.push({
        type: "ListTile",
        key: "sr-" + it.id,
        title: it.title,
        titleEn: it.title,
        subtitle: [it.kind === "series" ? "Serie" : "Película", it.year, it.rating ? "★ " + Number(it.rating).toFixed(1) : ""].filter(Boolean).join(" · "),
        leading: it.poster
          ? { type: "Image", url: it.poster, width: 40, height: 64, aspect: "2:3", fit: "cover", alt: it.title || "" }
          : { type: "Icon", icon: "movie" },
        trailing: { type: "Icon", icon: "chevron_right" },
        onTap: { event: "detail", arg: JSON.stringify({ tmdbId: Number(String(it.id).replace("tmdb-", "")) || 0, kind: it.kind }) },
      });
    }
  } else if (state.searchDone) {
    children.push({ type: "Text", text: "Sin resultados en Movie+.", style: "p", color: "muted" });
  } else {
    children.push({ type: "Text", text: "Escribe un título para buscar en la cartelera Movie+.", style: "p", color: "muted" });
  }
  return {
    type: "Scaffold",
    appBar: appBar("Buscar en Movie+", backButton(), []),
    body: { type: "SingleChildScrollView", children: [{ type: "Column", padding: 16, gap: 12, children }] },
  };
}

function detailHero(d) {
  const children = [{
    type: "Image",
    url: d.backdrop || d.poster,
    aspect: "16:9",
    fit: "cover",
    alt: d.title || "",
    altEn: d.title || "",
  }];
  if (d.backdrop) {
    children.push({
      type: "Image",
      url: ART.SCRIM,
      positioned: { top: 0, left: 0, right: 0, bottom: 0 },
      fit: "cover",
      alt: "",
    });
  }
  if (d.logo) {
    children.push({
      type: "Image",
      url: d.logo,
      positioned: { left: 16, right: 16, bottom: 12, height: 64 },
      fit: "contain",
      alt: d.title || "",
      altEn: d.title || "",
    });
  } else {
    children.push({
      type: "Text",
      text: d.title || "Movie+",
      style: "h2",
      bold: true,
      positioned: { left: 16, right: 16, bottom: 16 },
    });
  }
  return { type: "Stack", key: "mp-detail-hero", children };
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

function detailView(state) {
  const d = state.detail;
  if (!d) {
    return {
      type: "Scaffold",
      appBar: appBar("Movie+", backButton(), []),
      body: { type: "Column", padding: 16, children: [{ type: "Skeleton", kind: "block" }] },
    };
  }
  const meta = [
    d.vote && d.vote !== "0.0" ? "★ " + d.vote : "",
    d.year,
    d.runtime,
    d.cert,
    "Movie+",
  ].filter(Boolean).join(" · ");
  const mainTarget = d.kind === "series" && d.episodes && d.episodes.length
    ? episodeTarget(d, d.episodes[0])
    : JSON.stringify({ tmdbId: d.tmdbId, kind: "movie", title: d.title, year: d.year, r: d.imdbId, durationSec: d.durationSec || 7200 });
  const overviewLong = (d.overview || "").length > 260;
  const children = [];
  children.push({
    type: "Column",
    padding: { left: 16, right: 16, bottom: 16 },
    gap: 12,
    children: [
      { type: "Text", text: meta, style: "caption", color: "primary", bold: true },
      {
        type: "Row",
        wrap: true,
        gap: 8,
        children: [
          {
            type: "Button",
            variant: "primary",
            labelText: d.kind === "series" ? "Reproducir T" + d.activeSeason + " E" + (d.episodes[0] ? d.episodes[0].number : 1) : "Reproducir",
            labelTextEn: d.kind === "series" ? "Play" : "Play",
            icon: "play_arrow",
            onPressed: { event: "play", arg: mainTarget },
          },
          {
            type: "Button",
            variant: "secondary",
            labelText: "Tráiler",
            labelTextEn: "Trailer",
            icon: "movie",
            onPressed: { event: "trailer", arg: JSON.stringify({ tmdbId: d.tmdbId, kind: d.kind, title: d.title }) },
          },
          {
            type: "IconButton",
            icon: "favorite_border",
            labelText: "Mi lista",
            labelTextEn: "My list",
            onPressed: { event: "fav", arg: JSON.stringify({ tmdbId: d.tmdbId, title: d.title }) },
          },
        ],
      },
      { type: "Image", url: ART.GOLD_RULE, aspect: "12:1", fit: "cover", alt: "" },
      d.genres && d.genres.length
        ? { type: "Text", text: d.genres.join(" · "), style: "p", color: "primary", bold: true }
        : null,
      d.overview
        ? { type: "Text", text: d.overview, style: "p", maxLines: state.expanded || !overviewLong ? undefined : 4 }
        : null,
      overviewLong
        ? { type: "Button", variant: "text", labelText: state.expanded ? "Menos" : "Más", labelTextEn: state.expanded ? "Less" : "More", onPressed: { event: "toggleMore" } }
        : null,
      d.director
        ? { type: "Text", text: "Dirección: " + d.director, style: "caption", color: "muted" }
        : null,
    ].filter(Boolean),
  });

  if (d.kind === "series" && d.seasons && d.seasons.length) {
    children.push({
      type: "Column",
      padding: { left: 16, right: 16 },
      gap: 8,
      children: [
        { type: "Text", text: "Temporadas", textEn: "Seasons", style: "h3", bold: true },
        {
          type: "Row",
          wrap: true,
          gap: 8,
          children: d.seasons.slice(0, 12).map((s) => ({
            type: "Button",
            variant: s.number === d.activeSeason ? "primary" : "secondary",
            labelText: "T" + s.number,
            labelTextEn: "S" + s.number,
            onPressed: { event: "season", arg: String(s.number) },
          })),
        },
        { type: "Text", text: "Episodios · Temporada " + d.activeSeason, textEn: "Episodes", style: "h3", bold: true },
      ],
    });
    const eps = d.episodes || [];
    if (!eps.length) {
      children.push({ type: "Column", padding: { left: 16, right: 16 }, children: [{ type: "Text", text: "Sin episodios listados en TMDB para esta temporada.", style: "p", color: "muted" }] });
    }
    for (const ep of eps.slice(0, 30)) {
      children.push({
        type: "ListTile",
        key: "ep-" + ep.season + "-" + ep.number,
        title: ep.number + ". " + ep.title,
        titleEn: ep.number + ". " + ep.title,
        subtitle: [ep.runtime, ep.airDate, ep.overview].filter(Boolean).join(" · ").slice(0, 180),
        leading: ep.still
          ? { type: "Image", url: ep.still, width: 64, height: 40, aspect: "16:9", fit: "cover", alt: ep.title || "" }
          : { type: "Icon", icon: "movie" },
        trailing: { type: "Icon", icon: "play_arrow" },
        onTap: { event: "play", arg: episodeTarget(d, ep) },
      });
    }
  }

  if (d.cast && d.cast.length) {
    children.push({
      type: "Column",
      padding: { left: 16, right: 16 },
      gap: 8,
      children: [
        { type: "Text", text: "Reparto", textEn: "Cast", style: "h3", bold: true },
        {
          type: "SingleChildScrollView",
          direction: "horizontal",
          children: [{
            type: "Row",
            gap: 12,
            children: d.cast.slice(0, 12).map((c) => ({
              type: "Column",
              gap: 4,
              style: { width: 80, crossAxisAlignment: "center" },
              children: [
                c.photo
                  ? { type: "CircleAvatar", image: c.photo, radius: 28, labelText: c.name }
                  : { type: "CircleAvatar", text: (c.name || "?").slice(0, 1), radius: 28, labelText: c.name },
                { type: "Text", text: c.name, style: "caption", maxLines: 2 },
                c.role ? { type: "Text", text: c.role, style: "caption", color: "muted", maxLines: 2 } : null,
              ].filter(Boolean),
            })),
          }],
        },
      ],
    });
  }

  if (d.similar && d.similar.length) {
    children.push({
      type: "Column",
      padding: { left: 16, right: 16, bottom: 24 },
      gap: 8,
      children: [
        { type: "Text", text: "También en Movie+", textEn: "Also on Movie+", style: "h3", bold: true },
        { type: "titleRail", title: "Similares", titleEn: "Similar", items: d.similar.map(rowCard) },
      ],
    });
  }

  return {
    type: "Scaffold",
    appBar: appBar(clean(d.title, 80) || "Movie+", backButton(), [searchButton()]),
    body: {
      type: "SingleChildScrollView",
      children: [
        { type: "Column", gap: 12, children: [detailHero(d), ...children] },
      ],
    },
  };
}

function sheetHero() {
  return [
    { type: "Image", url: ART.GOLD_RULE, aspect: "12:1", fit: "cover", alt: "" },
    { type: "Text", text: "Elige tu función", textEn: "Pick your showing", style: "h3", bold: true },
    { type: "Text", text: "Copias verificadas de Movie+ · sin otros portales", textEn: "Movie+ copies only", style: "caption", color: "muted" },
  ];
}

function copiesSheet(ctx, copies) {
  const nodes = sheetHero();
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
  nodes.push({
    type: "ListTile",
    key: "copy-auto",
    title: "Automático",
    titleEn: "Automatic",
    subtitle: "Movie+ elige la mejor calidad viva",
    leading: { type: "Icon", icon: "auto_awesome", color: "primary" },
    trailing: { type: "Icon", icon: "play_arrow" },
    onTap: { event: "pick", arg: JSON.stringify({ ...baseCtx, copyId: COPY, quality: "", variant: "" }) },
  });
  if (!copies || !copies.length) {
    nodes.push({
      type: "Text",
      text: "Movie+ no tiene copias listadas ahora mismo. Usa Automático o reintenta.",
      textEn: "Movie+ has no listed copies right now.",
      style: "p",
      color: "muted",
    });
  } else {
    for (const c of copies.slice(0, 8)) {
      const label = clean(c.label || ("MoviePlus • " + (c.quality || "1080p")), 80);
      const bits = [c.sizeText || sizeText(c.size) || "", c.audio || ""].filter(Boolean).join(" • ");
      nodes.push({
        type: "ListTile",
        key: "copy-" + String(c.variantId || c.arg || label),
        title: label,
        titleEn: label,
        subtitle: bits || "Solo Movie+",
        leading: { type: "Icon", icon: "hd", color: "primary" },
        trailing: { type: "Icon", icon: "play_arrow" },
        onTap: {
          event: "pick",
          arg: JSON.stringify({
            ...baseCtx,
            copyId: String(c.arg || COPY),
            quality: String(c.quality || ""),
            variant: String(c.variantId || c.variant || ""),
          }),
        },
      });
    }
  }
  return nodes;
}

function copiesContext(arg) {
  const a = parseRef(arg);
  if (a && a.tmdbId) return a;
  return {};
}

export async function screen({ state = {}, route = {}, device = {} } = {}) {
  await null;
  if (route.name === "detail" && state.detail) return detailView(state);
  if (route.name === "search") return searchView(state);
  return mainView(state);
}

export async function screenEvent({ name, arg, value, state = {}, route = {}, installed = {} } = {}) {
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
    return {
      sheet: {
        title: "Copias Movie+",
        titleEn: "Movie+ copies",
        body: copiesSheet(ctx, copies),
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

