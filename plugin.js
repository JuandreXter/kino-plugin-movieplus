// Sala Movie+ — catálogo TMDB, ficha propia y copias aisladas a suite:movieplus.
const IMG = "https://image.tmdb.org/t/p/";
const API = "https://juandrexter.dev.ar/jrle/v1/v2";
const PROTOCOL = "juanresolve-local";
const SCOPE = "movieplus";
const COPY = "suite:movieplus";
const ART = {
  SCRIM: "https://cdn.jsdelivr.net/gh/JuandreXter/kino-plugin-movieplus@main/art/cdn/scrim.png",
  SCRIM_SOFT: "https://cdn.jsdelivr.net/gh/JuandreXter/kino-plugin-movieplus@main/art/cdn/scrim_soft.png",
  FADE_RIGHT: "https://cdn.jsdelivr.net/gh/JuandreXter/kino-plugin-movieplus@main/art/cdn/fade_right.png",
  GOLD_RULE: "https://cdn.jsdelivr.net/gh/JuandreXter/kino-plugin-movieplus@main/art/cdn/gold_rule.png",
  FILM_PERF: "https://cdn.jsdelivr.net/gh/JuandreXter/kino-plugin-movieplus@main/art/cdn/film_perf.png",
  GRAIN: "https://cdn.jsdelivr.net/gh/JuandreXter/kino-plugin-movieplus@main/art/cdn/grain.png",
  WORDMARK: "https://cdn.jsdelivr.net/gh/JuandreXter/kino-plugin-movieplus@main/art/cdn/wordmark.png",
  APP_ICON: "https://cdn.jsdelivr.net/gh/JuandreXter/kino-plugin-movieplus@main/art/cdn/app_icon.png",
  CINEMA_HALL: "https://cdn.jsdelivr.net/gh/JuandreXter/kino-plugin-movieplus@main/art/cdn/cinema_hall.jpg",
  CINEMA_BG: "https://cdn.jsdelivr.net/gh/JuandreXter/kino-plugin-movieplus@main/art/cdn/cinema_bg.jpg",
  CURTAIN: "https://cdn.jsdelivr.net/gh/JuandreXter/kino-plugin-movieplus@main/art/cdn/curtain.png",
  SEATS: "https://cdn.jsdelivr.net/gh/JuandreXter/kino-plugin-movieplus@main/art/cdn/seats.png",
  REEL: "https://cdn.jsdelivr.net/gh/JuandreXter/kino-plugin-movieplus@main/art/cdn/reel.png",
  TICKET: "https://cdn.jsdelivr.net/gh/JuandreXter/kino-plugin-movieplus@main/art/cdn/ticket.png",
  MARQUEE: "https://cdn.jsdelivr.net/gh/JuandreXter/kino-plugin-movieplus@main/art/cdn/marquee.png",
  SPOTLIGHT: "https://cdn.jsdelivr.net/gh/JuandreXter/kino-plugin-movieplus@main/art/cdn/spotlight.png",
  CURTAIN_L: "https://cdn.jsdelivr.net/gh/JuandreXter/kino-plugin-movieplus@main/art/cdn/curtain_l.png",
  CURTAIN_R: "https://cdn.jsdelivr.net/gh/JuandreXter/kino-plugin-movieplus@main/art/cdn/curtain_r.png",
  PROJECTOR: "https://cdn.jsdelivr.net/gh/JuandreXter/kino-plugin-movieplus@main/art/cdn/projector.png",
  CLAPPER: "https://cdn.jsdelivr.net/gh/JuandreXter/kino-plugin-movieplus@main/art/cdn/clapper.png",
  FILM_FRAMES: "https://cdn.jsdelivr.net/gh/JuandreXter/kino-plugin-movieplus@main/art/cdn/film_frames.png",
  TICKET_CARD: "https://cdn.jsdelivr.net/gh/JuandreXter/kino-plugin-movieplus@main/art/cdn/ticket_card.png",
  PLAQUE: "https://cdn.jsdelivr.net/gh/JuandreXter/kino-plugin-movieplus@main/art/cdn/plaque.png",
  POSTER_FRAME: "https://cdn.jsdelivr.net/gh/JuandreXter/kino-plugin-movieplus@main/art/cdn/poster_frame.png",
  POPCORN: "https://cdn.jsdelivr.net/gh/JuandreXter/kino-plugin-movieplus@main/art/cdn/popcorn.png",
  SHADE_HERO: "https://cdn.jsdelivr.net/gh/JuandreXter/kino-plugin-movieplus@main/art/cdn/shade_hero.png",
  BAR_TRACK: "https://cdn.jsdelivr.net/gh/JuandreXter/kino-plugin-movieplus@main/art/cdn/bar_track.png",
  BAR_FILL: "https://cdn.jsdelivr.net/gh/JuandreXter/kino-plugin-movieplus@main/art/cdn/bar_fill.png",
  SLAB_GOLD: "https://cdn.jsdelivr.net/gh/JuandreXter/kino-plugin-movieplus@main/art/cdn/slab_gold.png",
  SLAB_DARK: "https://cdn.jsdelivr.net/gh/JuandreXter/kino-plugin-movieplus@main/art/cdn/slab_dark.png",
  SLAB_WHITE: "https://cdn.jsdelivr.net/gh/JuandreXter/kino-plugin-movieplus@main/art/cdn/slab_white.png",
  CORNERS: "https://cdn.jsdelivr.net/gh/JuandreXter/kino-plugin-movieplus@main/art/cdn/corners.png",
  L_ESTRENO: "https://cdn.jsdelivr.net/gh/JuandreXter/kino-plugin-movieplus@main/art/cdn/l_estreno.png",
  L_HOY: "https://cdn.jsdelivr.net/gh/JuandreXter/kino-plugin-movieplus@main/art/cdn/l_hoy.png",
  L_CARTELERA: "https://cdn.jsdelivr.net/gh/JuandreXter/kino-plugin-movieplus@main/art/cdn/l_cartelera.png",
  L_FUNCION: "https://cdn.jsdelivr.net/gh/JuandreXter/kino-plugin-movieplus@main/art/cdn/l_funcion.png",
  L_FICHA: "https://cdn.jsdelivr.net/gh/JuandreXter/kino-plugin-movieplus@main/art/cdn/l_ficha.png",
  L_BUSCAR: "https://cdn.jsdelivr.net/gh/JuandreXter/kino-plugin-movieplus@main/art/cdn/l_buscar.png",
  L_REPARTO: "https://cdn.jsdelivr.net/gh/JuandreXter/kino-plugin-movieplus@main/art/cdn/l_reparto.png",
  L_TEMPORADAS: "https://cdn.jsdelivr.net/gh/JuandreXter/kino-plugin-movieplus@main/art/cdn/l_temporadas.png",
  L_MAS: "https://cdn.jsdelivr.net/gh/JuandreXter/kino-plugin-movieplus@main/art/cdn/l_mas.png",
  L_SINOPSIS: "https://cdn.jsdelivr.net/gh/JuandreXter/kino-plugin-movieplus@main/art/cdn/l_sinopsis.png",
  L_BUTACA: "https://cdn.jsdelivr.net/gh/JuandreXter/kino-plugin-movieplus@main/art/cdn/l_butaca.png",
  L_FILMOGRAFIA: "https://cdn.jsdelivr.net/gh/JuandreXter/kino-plugin-movieplus@main/art/cdn/l_filmografia.png",
};
const LINK_SITE = "https://juandrexter.dev.ar";
const LINK_UA = "KinoVisualBrowser/1.0";
const ST_INSTALL = "mp_install_id";
const ST_WIZARD = "mp_wizard";
const ST_TOKENS = "mp_link_tokens";
const ST_LEGACY = "mp_link_legacy";

// Registro estructurado en una línea; nunca incluye tokens, secretos ni el ref completo.
function logEvent(area, event, data) {
  try {
    const entry = { tag: "movieplus", area, event };
    if (data && typeof data === "object") {
      for (const key of Object.keys(data)) {
        const value = data[key];
        if (value === undefined || value === null || value === "") continue;
        entry[key] = typeof value === "string"
          ? value.replace(/\s+/g, " ").slice(0, 160)
          : value;
      }
    }
    if (typeof kino.log === "function") kino.log(JSON.stringify(entry));
  } catch (_) {}
}

function stGet(key) {
  try { return kino.storage.get(key); } catch (_) { return null; }
}

function stSet(key, value) {
  try { kino.storage.set(key, String(value)); return true; } catch (_) { return false; }
}

function stDel(key) {
  try { if (typeof kino.storage.delete === "function") kino.storage.delete(key); } catch (_) {}
}

function installId() {
  let id = stGet(ST_INSTALL);
  if (!id || !/^[0-9a-f]{16,64}$/.test(String(id))) {
    id = kino.crypto.randomBytes(16);
    stSet(ST_INSTALL, id);
  }
  return String(id);
}

function linkProof() {
  try { return kino.secret("linkProof"); } catch (_) { return ""; }
}

// Mismo HMAC que valida el worker: la prueba nunca lleva el secreto, solo su firma.
function browserProof(linkId, id) {
  return kino.crypto.hmac("sha256", linkProof(), "jrle-link-v1|" + linkId + "|" + id);
}

function tvCodeFor(linkId, id, nonce) {
  const hex = kino.crypto.hmac("sha256", linkProof(), "jrle-tv-code-v1|" + linkId + "|" + id + "|" + nonce);
  const n = parseInt(hex.slice(0, 12), 16) % 100000000;
  return String(n).padStart(8, "0");
}

function tvCompleteProof(linkId, activationCode) {
  return kino.crypto.hmac("sha256", linkProof(), "jrle-tv-complete-v1|" + linkId + "|" + activationCode);
}

function readTokens() {
  try {
    const t = JSON.parse(stGet(ST_TOKENS) || "null");
    return t && typeof t === "object" ? t : null;
  } catch (_) { return null; }
}

function saveTokens(data) {
  const prev = readTokens() || {};
  const now = Date.now();
  const next = {
    installId: installId(),
    accessToken: String(data.accessToken || prev.accessToken || ""),
    accessExp: now + (Number(data.accessExpiresInMs) || 1800000),
    refreshToken: String(data.refreshToken || prev.refreshToken || ""),
    refreshExp: now + (Number(data.refreshExpiresInMs) || 15552000000),
  };
  stSet(ST_TOKENS, JSON.stringify(next));
  return next;
}

function hasLink() {
  if (stGet(ST_LEGACY) === "1") return true;
  const t = readTokens();
  if (!t) return false;
  return !!(t.refreshToken && Number(t.refreshExp) > Date.now())
    || !!(t.accessToken && Number(t.accessExp) > Date.now());
}

function wizardStep() {
  const raw = String(stGet(ST_WIZARD) || "");
  return ["part1", "part2", "part2b", "part3", "ready", "done"].includes(raw) ? raw : "part1";
}

function setWizard(step) { stSet(ST_WIZARD, step); }

function proxyToken() {
  try {
    return kino.secret("proxyToken");
  } catch (_) {
    return "";
  }
}

async function worker(path, body, retried) {
  const started = Date.now();
  const tok = proxyToken();
  const headers = { "Content-Type": "application/json" };
  if (tok) headers["X-Proxy-Token"] = tok;
  const tokens = path.startsWith("/link/") ? null : readTokens();
  if (tokens && tokens.accessToken) headers.Authorization = "Bearer " + tokens.accessToken;
  let res = null;
  try {
    res = await kino.fetch(API + path, {
      method: "POST",
      headers,
      body: JSON.stringify(body || {}),
      timeoutMs: 12000,
    });
  } catch (e) {
    logEvent("worker", "error", {
      path, ms: Date.now() - started,
      error: clean(e && e.message ? e.message : String(e), 160),
    });
    return null;
  }
  const ms = Date.now() - started;
  if (!res || !res.ok) {
    const status = res ? res.status : 0;
    if (status === 401 && !retried && !path.startsWith("/link/") && tokens && tokens.refreshToken) {
      logEvent("worker", "refresh_try", { path, status });
      if (await refreshLink()) return worker(path, body, true);
    }
    logEvent("worker", "http_error", { path, status, ms });
    return null;
  }
  try {
    const data = await res.json();
    logEvent("worker", "ok", { path, status: res.status, ms });
    return data;
  } catch (e) {
    logEvent("worker", "bad_json", {
      path, status: res.status, ms,
      error: clean(e && e.message ? e.message : String(e), 160),
    });
    return null;
  }
}

async function refreshLink() {
  const t = readTokens();
  if (!t || !t.refreshToken) return false;
  const data = await worker("/link/refresh", { installId: installId(), plugin: SCOPE, refreshToken: t.refreshToken });
  if (!data || data.ok !== true || !data.accessToken) return false;
  saveTokens(data);
  logEvent("link", "refreshed", {});
  return true;
}

function itemKind(it) {
  return it && (it.kind === "series" || it.kind === "tv") ? "series" : "movie";
}

function itemTmdbId(it) {
  const n = Number(String((it && (it.id != null ? it.id : it.tmdbId)) || "").replace(/[^0-9]/g, ""));
  return n || 0;
}

// Consulta disponibilidad real en Movie+ (vía worker) en lotes de 32.
// null = no se pudo comprobar; fail-open para no vaciar la sala por un error de red.
async function availabilityMap(items) {
  const uniq = [];
  const seen = {};
  for (const it of items || []) {
    const id = itemTmdbId(it);
    if (!id) continue;
    const kind = itemKind(it);
    const key = kind + ":" + id;
    if (seen[key]) continue;
    seen[key] = 1;
    uniq.push({ tmdbId: id, kind });
  }
  if (!uniq.length) return {};
  const chunks = [];
  for (let i = 0; i < uniq.length; i += 32) chunks.push(uniq.slice(i, i + 32));
  const results = await Promise.all(chunks.map((ch) => worker("/availability", { scope: SCOPE, items: ch })));
  const out = {};
  let anyOk = false;
  for (const r of results) {
    if (!r || r.ok !== true || !r.available || typeof r.available !== "object") continue;
    anyOk = true;
    Object.assign(out, r.available);
  }
  return anyOk ? out : null;
}

function filterByAvailability(map, items) {
  if (!map) return items;
  return items.filter((it) => {
    const id = itemTmdbId(it);
    if (!id) return false;
    return map[itemKind(it) + ":" + id] !== false;
  });
}

async function filterAvailable(items) {
  const map = await availabilityMap(items);
  return filterByAvailability(map, items);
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
      id: Number(c.id) || 0,
      name: clean(c.name, 80),
      role: clean(c.character, 80),
      photo: c.profile_path ? IMG + "w185" + c.profile_path : "",
    })),
    seasons,
    activeSeason: active,
    episodes,
    similar: await filterAvailable((recs.results || []).slice(0, 14).map((t) => toItem(t, series ? "series" : "movie"))),
  };
}

const ROW_LIMIT = 12;

export async function home() {
  const [trending, movies, series, now, top, anime, animeMovies, animeTop, doramas, doramasTop] = await Promise.all([
    tmdb("/trending/all/week"),
    tmdb("/movie/popular"),
    tmdb("/tv/popular"),
    tmdb("/movie/now_playing"),
    tmdb("/movie/top_rated"),
    tmdb("/discover/tv", { with_genres: "16", with_original_language: "ja", sort_by: "popularity.desc" }),
    tmdb("/discover/movie", { with_genres: "16", with_original_language: "ja", sort_by: "popularity.desc" }),
    tmdb("/discover/tv", { with_genres: "16", with_original_language: "ja", sort_by: "vote_count.desc" }),
    tmdb("/discover/tv", { with_original_language: "ko", sort_by: "popularity.desc" }),
    tmdb("/discover/tv", { with_original_language: "ko", sort_by: "vote_count.desc" }),
  ]);
  const take = (data) => (Array.isArray(data && data.results) ? data.results : []).slice(0, ROW_LIMIT);
  let rows = [
    { id: "mp-trending", title: "Tendencias", items: take(trending).map((t) => toItem(t)) },
    { id: "mp-now", title: "En cartelera", items: take(now).map((t) => toItem(t, "movie")) },
    { id: "mp-movies", title: "Películas", items: take(movies).map((t) => toItem(t, "movie")) },
    { id: "mp-series", title: "Series", items: take(series).map((t) => toItem(t, "series")) },
    { id: "mp-anime", title: "Anime", items: take(anime).map((t) => toItem(t, "series")) },
    { id: "mp-anime-movies", title: "Películas anime", items: take(animeMovies).map((t) => toItem(t, "movie")) },
    { id: "mp-doramas", title: "Doramas", items: take(doramas).map((t) => toItem(t, "series")) },
    { id: "mp-top", title: "Mejor valoradas", items: take(top).map((t) => toItem(t, "movie")) },
    { id: "mp-anime-top", title: "Anime mejor valorado", items: take(animeTop).map((t) => toItem(t, "series")) },
    { id: "mp-doramas-top", title: "Doramas mejor valorados", items: take(doramasTop).map((t) => toItem(t, "series")) },
  ].filter((r) => r.items.length);
  rows = rows.map((r) => ({ ...r, ref: rowRef(r) }));
  // Solo títulos con copias reales en Movie+: nada sin copias en hero, filas ni destacados.
  const all = rows.flatMap((r) => r.items);
  const map = await availabilityMap(all);
  if (map) rows = rows.map((r) => ({ ...r, items: filterByAvailability(map, r.items) })).filter((r) => r.items.length);
  return rows;
}

const SECTION_TABS = [
  { id: "todo", label: "Todo" },
  { id: "pelis", label: "Películas" },
  { id: "series", label: "Series" },
  { id: "anime", label: "Anime" },
  { id: "doramas", label: "Doramas" },
];

const TAB_ROWS = {
  pelis: ["mp-movies", "mp-now", "mp-anime-movies", "mp-top"],
  series: ["mp-series"],
  anime: ["mp-anime", "mp-anime-movies", "mp-anime-top"],
  doramas: ["mp-doramas", "mp-doramas-top"],
};

export async function section({ tab } = {}) {
  const tabs = SECTION_TABS;
  const chosen = tabs.some((t) => t.id === tab) ? tab : "todo";
  const rows = await home();
  const ids = TAB_ROWS[chosen];
  const picked = chosen === "todo" ? rows : rows.filter((r) => ids.includes(r.id));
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
  const items = (data.results || [])
    .filter((t) => t.media_type === "movie" || t.media_type === "tv")
    .slice(0, 40)
    .map((t) => toItem(t));
  return { items: await filterAvailable(items) };
}

export async function browse(ref = "{}", cursor = null) {
  await null;
  const o = parseRef(ref);
  const kind = o.kind === "series" ? "series" : "movie";
  const p = kind === "series" ? "/discover/tv" : "/discover/movie";
  const page = Math.max(1, Math.min(20, Number(cursor) || 1));
  const params = { sort_by: clean(o.sort, 40) || "popularity.desc", page };
  if (o.genre) params.with_genres = String(o.genre).replace(/[^0-9,]/g, "").slice(0, 24);
  if (o.language) params.with_original_language = String(o.language).replace(/[^a-z]/g, "").slice(0, 8);
  const data = await tmdb(p, params);
  const items = (data.results || []).slice(0, 30).map((t) => toItem(t, kind));
  return { items: await filterAvailable(items) };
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
  let o = null;
  if (ref && typeof ref === "object") {
    o = ref;
    logEvent("resolve", "start", {
      input: "object", tmdbId: Number(o.tmdbId) || 0, kind: o.kind || "",
      scope: o.scope || "", copyId: o.copyId || "", alt: Array.isArray(o.alt) ? o.alt.length : 0,
    });
  } else {
    const text = String(ref == null ? "" : ref);
    logEvent("resolve", "start", { input: "string", bytes: text.length });
    try {
      o = JSON.parse(text || "{}");
      if (!o || typeof o !== "object") o = {};
    } catch (e) {
      logEvent("resolve", "bad_ref", {
        bytes: text.length,
        error: clean(e && e.message ? e.message : "invalid_json", 120),
      });
      return null;
    }
  }
  try {
    const tmdbId = Number(o.tmdbId) || 0;
    if (!tmdbId) {
      logEvent("resolve", "reject", {
        reason: "missing_tmdb", kind: o.kind || "", scope: o.scope || "", copyId: o.copyId || "",
      });
      return null;
    }
    const inner = withScope(o);
    inner.copyId = COPY;
    inner.alt = [];
    const payload = JSON.stringify(inner);
    logEvent("resolve", "external", {
      protocol: PROTOCOL, tmdbId, kind: inner.kind, scope: inner.scope,
      copyId: inner.copyId, alt: inner.alt.length, title: inner.title,
      seriesTitle: inner.seriesTitle, year: inner.year,
      season: inner.season, episode: inner.episode, refBytes: payload.length,
    });
    return { external: { protocol: PROTOCOL, ref: payload } };
  } catch (e) {
    logEvent("resolve", "error", {
      error: clean(e && e.message ? e.message : String(e), 160),
    });
    return null;
  }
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

function filmStrip(extra) {
  return { type: "Image", url: ART.FILM_PERF, aspect: "5:1", fit: "cover", fill: true, opacity: 0.72, alt: "", ...(extra || {}) };
}

const FILL = { top: 0, left: 0, right: 0, bottom: 0 };

function scrim(extra) {
  return {
    type: "Image", url: ART.SCRIM, positioned: FILL,
    fit: "cover", h: 16, alt: "", ...(extra || {}),
  };
}

function cinemaBackdrop(opacity) {
  return [
    { type: "Image", url: ART.CINEMA_BG, positioned: FILL, h: 16, fit: "cover", opacity: opacity == null ? 0.8 : opacity, alt: "" },
  ];
}

function isTv(ui) {
  return !!(ui && ui.tv);
}

// Kino draws the TV at 960x540 dp; the phone's fixed 412-wide collages read tiny there.
// Every view keeps the phone bytes intact and switches to a laid-out TV tree when ctx.device is "tv".
function focusOn(item) {
  const title = clean(item.title || "Movie+", 90);
  const sub = [
    item.year || "",
    item.kind === "series" ? "Serie" : "Película",
    item.rating ? "★ " + Number(item.rating).toFixed(1) : "",
  ].filter(Boolean).join(" · ");
  return {
    backdrop: item.backdrop || item.poster || "",
    title, titleEn: title,
    subtitle: sub, subtitleEn: sub,
    kind: item.kind === "series" ? "series" : "movie",
    id: "tmdb-" + String(item.id || ""),
  };
}

function cinemaShell(content, ui) {
  const tv = isTv(ui);
  const top = tv ? 32 : (ui && ui.top > 0 ? 48 : 16);
  const bottom = tv ? 48 : (ui && ui.bottom > 0 ? 48 : 32);
  const side = tv ? 48 : 16;
  const gap = tv ? 24 : 16;
  return {
    type: "Scaffold",
    immersive: true,
    body: {
      type: "Stack", fill: true,
      children: [
        ...cinemaBackdrop(0.8),
        {
          type: "SingleChildScrollView", positioned: FILL,
          children: [{
            type: "Column",
            padding: { left: side, right: side, top, bottom },
            gap,
            children: content,
          }],
        },
      ],
    },
  };
}

function cinemaTop(ui, leading, titleNode, actions) {
  const tv = isTv(ui);
  const top = tv ? 48 : (ui && ui.top > 0 ? 48 : 16);
  return {
    type: "Row", gap: tv ? 16 : 8, align: "center",
    padding: { left: 0, right: tv ? 64 : 48, top: 0, bottom: 0 },
    children: [
      ...(leading ? [leading] : [
        { type: "Image", url: ART.APP_ICON, w: tv ? 48 : 40, h: tv ? 48 : 40, aspect: "1:1", fit: "contain", alt: "Movie+" },
        { type: "Image", url: ART.WORDMARK, w: tv ? 160 : 120, h: tv ? 40 : 32, aspect: "4:1", fit: "contain", alt: "Movie+", altEn: "Movie+" },
      ]),
      titleNode || null,
      { type: "Spacer", weight: 1 },
      ...(actions || []),
    ].filter(Boolean),
  };
}

function cinemaPage(content, ui) {
  const tv = isTv(ui);
  const shell = cinemaShell(content, ui);
  const bottom = tv ? 48 : (ui && ui.bottom > 0 ? 48 : 32);
  const side = tv ? 48 : 16;
  // El Scaffold immersive no lleva AppBar: el padding vertical vive en la primera fila.
  shell.body.children[2].children[0].padding = { left: side, right: side, top: 0, bottom };
  return shell;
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

const CLEAR = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABAQMAAAAl21bKAAAAA1BMVEUAAACnej3aAAAAAXRSTlMAQObYZgAAAApJREFUeNpjYAAAAAIAAeUn3vwAAAAASUVORK5CYII=";
const pct = (v) => Math.min(100, Math.round(v * 1e4) / 100) + "%";
const place = (x, y, w, h, W, H) => ({ left: pct(x / W), top: pct(y / H), width: pct(w / W), height: pct(h / H) });
const flow = (x, y, w, W, H) => { const { height, ...p } = place(x, y, w, 0, W, H); return p; };
const side = (from, to, size) => size != null || (from != null && to != null);
const boxed = (p) => !!p && side(p.left, p.right, p.width) && side(p.top, p.bottom, p.height);

function pic(url, aspect, extra) {
  const node = { type: "Image", url, fit: "cover", alt: "", altEn: "", aspect, ...(extra || {}) };
  if (!boxed(node.positioned)) return node;
  const { aspect: _a, w: _w, ...rest } = node;
  return { ...rest, h: 16 };
}

function box(url, x, y, w, h, W, H, extra) {
  const ratio = w / h;
  const aspect = ratio > 5 || ratio < 0.2 ? undefined : w + ":" + h;
  const fill = ratio > 5 ? { h: 16 } : ratio < 0.2 ? { w: 16 } : {};
  return pic(url, aspect, { ...fill, positioned: place(x, y, w, h, W, H), ...(extra || {}) });
}

function scene(key, W, H, children, extra) {
  return {
    type: "Stack", key, fill: true,
    ...(W === 412 ? { alignSelf: "center", maxWidth: { medium: 480, expanded: 480 } } : {}),
    ...(extra || {}),
    children: [pic(CLEAR, W + ":" + H), ...children],
  };
}

const LETTER_ASPECT = {
  L_ESTRENO: "9:2", L_HOY: "9:2", L_CARTELERA: "9:2", L_FUNCION: "9:2",
  L_FICHA: "9:2", L_BUSCAR: "9:2", L_REPARTO: "9:2", L_TEMPORADAS: "9:2",
  L_MAS: "9:2", L_SINOPSIS: "9:2", L_BUTACA: "9:2", L_FILMOGRAFIA: "9:2",
};

function filmCard(item, index, tv) {
  const target = JSON.stringify({
    tmdbId: item.id, kind: item.kind === "series" ? "series" : "movie",
    title: item.title || "", year: item.year || "",
  });
  const title = clean(item.title || "Movie+", 90);
  const posterW = tv ? 80 : 64;
  const posterH = tv ? 120 : 96;
  return {
    type: "Card", key: "film-" + item.kind + "-" + item.id + "-" + index,
    variant: "filled", radius: "large", padding: tv ? 12 : 8, fill: true,
    border: { width: 1, color: "primary" },
    onTap: { event: "detail", arg: target },
    children: [{
      type: "Row", gap: tv ? 16 : 12, align: "center",
      children: [
        item.poster
          ? { type: "Image", url: item.poster, w: posterW, h: posterH, aspect: "2:3", fit: "cover", alt: title, altEn: title }
          : iconTile("movie", { w: posterW, h: posterH, radius: "medium" }),
        {
          type: "Column", weight: 1, gap: 4,
          children: [
            text(title, "h4", { bold: true, maxLines: 2 }),
            {
              type: "Row", wrap: true, gap: 8, align: "center",
              children: [
                badge(item.kind === "series" ? "Serie" : "Película", { color: "primary" }),
                item.year ? text(item.year, "caption", { color: "muted" }) : null,
                item.rating ? text("★ " + Number(item.rating).toFixed(1), "caption", { color: "primary", bold: true }) : null,
              ].filter(Boolean),
            },
            item.role ? text(item.role, "caption", { color: "muted", maxLines: 2 }) : null,
          ].filter(Boolean),
        },
        icon("play", { color: "primary" }),
      ],
    }],
  };
}

function tvPersonHero(p) {
  const initials = clean(p.name, 2).toUpperCase();
  const meta = [
    p.knownFor ? "Conocido por: " + p.knownFor : "",
    p.items && p.items.length ? p.items.length + " títulos" : "",
  ].filter(Boolean).join("  ·  ");
  return {
    type: "Stack", key: "mp-person-hero-tv", h: 400, fill: true, radius: "large",
    children: [
      { type: "Image", url: p.backdrop || ART.CINEMA_HALL, positioned: FILL, h: 16, fit: "cover", alt: p.name || "", altEn: p.name || "" },
      { type: "Image", url: ART.SHADE_HERO, positioned: FILL, h: 16, fit: "cover", alt: "" },
      {
        type: "Row", key: "person-tv-top", positioned: { left: 48, right: 96, top: 24, height: 48 }, gap: 16, align: "center",
        children: [backButton(), { type: "Spacer", weight: 1 }, searchButton()],
      },
      {
        type: "Row", key: "person-tv-badges", positioned: { left: 48, right: "45%", bottom: 232, height: 40 }, gap: 12, align: "center",
        children: [
          badge("FILMOGRAFÍA", { color: "primary" }),
          badge(p.knownFor || "REPARTO", { color: "primary" }),
        ],
      },
      {
        type: "Row", key: "person-tv-id", positioned: { left: 48, right: "25%", bottom: 104, height: 120 }, gap: 24, align: "center",
        children: [
          p.photo
            ? { type: "CircleAvatar", image: p.photo, radius: 48, labelText: p.name || "" }
            : { type: "CircleAvatar", text: initials.slice(0, 1), radius: 48, labelText: p.name || "" },
          {
            type: "Column", weight: 1, gap: 8,
            children: [
              text(p.name || "Actor", "h1", { bold: true, maxLines: 2 }),
              meta ? text(meta, "label", { color: "primary", bold: true, maxLines: 2 }) : null,
            ].filter(Boolean),
          },
        ],
      },
    ],
  };
}

function personView(state, ui) {
  const tv = isTv(ui);
  const p = state.person;
  if (!p) return loadingView(ui);
  const filter = state.personFilter === "movie" || state.personFilter === "series" ? state.personFilter : "todo";
  const limit = Math.max(12, Math.min(Number(state.personLimit) || 18, 48));
  const all = Array.isArray(p.items) ? p.items : [];
  const list = filter === "todo" ? all : all.filter((it) => it.kind === filter);
  const shown = list.slice(0, limit);
  const initials = clean(p.name, 2).toUpperCase();
  const W = 412, H = 430;
  const t = 12;
  const meta = [
    p.knownFor ? "Conocido por: " + p.knownFor : "",
    p.items && p.items.length ? p.items.length + " títulos" : "",
  ].filter(Boolean).join("  ·  ");
  const hero = tv ? tvPersonHero(p) : scene("mp-person-hero", W, H, [
    box(p.backdrop || ART.CINEMA_HALL, 0, 0, W, 360, W, H, { focus: "top", alt: p.name || "", altEn: p.name || "" }),
    box(ART.SHADE_HERO, 0, 0, W, H, W, H, { fit: "cover" }),
    {
      type: "Row", key: "person-top", positioned: place(10, 6 + t, 280, 44, W, H), gap: 8, align: "center",
      children: [backButton(), { type: "Spacer", weight: 1 }, searchButton()],
    },
    {
      type: "Row", key: "person-badges", positioned: place(16, 190, W - 32, 30, W, H), gap: 8, align: "center",
      children: [
        badge("FILMOGRAFÍA", { color: "primary" }),
        badge(p.knownFor || "REPARTO", { color: "primary" }),
        badge(initials, { color: "primary" }),
      ],
    },
    {
      type: "Row", key: "person-avatar", positioned: place(16, 232, 96, 96, W, H), align: "center",
      children: [
        p.photo
          ? { type: "CircleAvatar", image: p.photo, radius: 44, labelText: p.name || "" }
          : { type: "CircleAvatar", text: initials.slice(0, 1), radius: 44, labelText: p.name || "" },
      ],
    },
    {
      type: "Column", positioned: place(120, 262, W - 136, 66, W, H), justify: "end",
      children: [text(p.name || "Actor", "h1", { bold: true, maxLines: 2 })],
    },
    text(meta, "caption", { color: "primary", bold: true, maxLines: 2, positioned: flow(16, 340, W - 32, W, H) }),
    {
      type: "Row", key: "person-foot", positioned: place(16, 380, W - 32, 32, W, H), gap: 8, align: "center",
      children: [
        { type: "Image", url: ART.CLAPPER, w: 32, h: 32, aspect: "1:1", fit: "contain", alt: "" },
        text("Toca una película o serie para abrir su ficha", "caption", { color: "muted", maxLines: 2 }),
      ],
    },
  ]);
  const facts = [
    p.birthday ? { type: "Row", gap: 8, align: "center", children: [icon("calendar", { color: "primary" }), text("Nacimiento", "caption", { color: "muted" }), text(p.birthday, "p", { bold: true, maxLines: 1 })] } : null,
    p.place ? { type: "Row", gap: 8, align: "center", children: [icon("language", { color: "primary" }), text("Origen", "caption", { color: "muted" }), text(p.place, "p", { bold: true, maxLines: 2 })] } : null,
    p.knownFor ? { type: "Row", gap: 8, align: "center", children: [icon("person", { color: "primary" }), text("Departamento", "caption", { color: "muted" }), text(p.knownFor, "p", { bold: true, maxLines: 1 })] } : null,
  ].filter(Boolean);
  const filterButton = (key, label) => ({
    type: "Button",
    variant: filter === key ? "primary" : "secondary",
    labelText: label,
    labelTextEn: label,
    onPressed: { event: "personFilter", arg: key },
  });
  const children = [
    hero,
    { type: "Column", padding: { left: 16, right: 16 }, children: [letter("L_FILMOGRAFIA", { fill: true })] },
    facts.length ? {
      type: "Card", variant: "filled", radius: "large", padding: 12, fill: true,
      border: { width: 1, color: "primary" },
      children: [{ type: "Column", gap: 8, children: facts }],
    } : null,
    p.biography ? {
      type: "Card", variant: "outlined", radius: "large", padding: 12, fill: true,
      border: { width: 1, color: "primary" },
      children: [{ type: "Column", gap: 8, children: [
        { type: "Row", gap: 8, align: "center", children: [icon("info", { color: "primary" }), text("Sobre " + clean(p.name, 60), "label", { color: "primary", bold: true })] },
        text(p.biography, "caption", { color: "muted", maxLines: 4 }),
      ] }],
    } : null,
    {
      type: "Row", wrap: true, gap: 8, align: "center",
      children: [filterButton("todo", "Todo"), filterButton("movie", "Películas"), filterButton("series", "Series")],
    },
    {
      type: "Row", gap: 8, align: "center",
      children: [
        text(list.length + (list.length === 1 ? " título" : " títulos") + " en la filmografía", "label", { color: "primary", bold: true, maxLines: 2 }),
      ],
    },
    ...(shown.length
      ? (tv
        ? [{ type: "GridView", key: "film-grid", columns: { compact: 1, medium: 1, expanded: 2 }, gap: 12, children: shown.map((it, i) => filmCard(it, i, true)) }]
        : shown.map((it, i) => filmCard(it, i, false)))
      : [{
          type: "Card", variant: "outlined", radius: "large", padding: 24, fill: true,
          children: [{ type: "Column", gap: 8, align: "center", children: [
            icon("movie", { color: "primary" }),
            text("Sin títulos en este filtro.", "h4", { bold: true, textAlign: "center" }),
            text("Prueba con otro filtro de la filmografía.", "caption", { color: "muted", textAlign: "center" }),
          ] }],
        }]),
    list.length > shown.length ? {
      type: "Button", variant: "primary", icon: "refresh",
      labelText: "Mostrar más (" + (list.length - shown.length) + ")",
      labelTextEn: "Show more (" + (list.length - shown.length) + ")",
      onPressed: { event: "personMore" },
    } : null,
  ].filter(Boolean);
  return cinemaShell(children, ui);
}

function letter(name, extra) {
  return { type: "Image", url: ART[name], aspect: LETTER_ASPECT[name], fit: "contain", alt: "", ...(extra || {}) };
}

function slabButton(key, positioned, variant, label, iconName, onTap, opts) {
  const art = variant === "white" ? ART.SLAB_WHITE : variant === "dark" ? ART.SLAB_DARK : ART.SLAB_GOLD;
  // Placas rojas/crema llevan tinta clara por defecto; la placa oscura usa el acento rojo.
  const ink = variant === "dark" ? { color: "primary" } : {};
  return {
    type: "Stack", key, positioned, onTap,
    children: [
      pic(art, undefined, { positioned: FILL, alt: "" }),
      {
        type: "Row", positioned: FILL, gap: 8, align: "center", justify: "center",
        children: [
          iconName ? icon(iconName, ink) : null,
          text(label, (opts && opts.style) || "h4", { bold: true, maxLines: 1, ...ink }),
        ].filter(Boolean),
      },
    ],
  };
}

function meter(label, shown, value, x, y, W, H) {
  const p = Math.max(0, Math.min(100, Number(value) || 0));
  return [
    text(label, "label", { maxLines: 1, positioned: flow(x, y, 60, W, H) }),
    box(ART.BAR_TRACK, x + 62, y + 4, 236, 10, W, H),
    box(ART.BAR_FILL, x + 62, y + 4, Math.max(10, 236 * p / 100), 10, W, H),
    text(shown, "label", { bold: true, textAlign: "end", maxLines: 1, positioned: flow(x + 304, y, 76, W, H) }),
  ];
}

function yearPct(year) {
  const y = Number(year) || 0;
  if (!y) return 0;
  return Math.max(8, Math.min(100, (y - 1960) / 66 * 100));
}

function posterCard(item, key) {
  const target = targetFromItem(item);
  const title = clean(item.title || "Movie+", 46);
  return {
    type: "Stack", key, w: 120, h: 200, radius: "medium",
    border: { width: 2, color: "primary" },
    onTap: { event: "detail", arg: target },
    children: [
      item.poster
        ? pic(item.poster, "120:200", { positioned: FILL, alt: title, altEn: title })
        : pic(ART.CINEMA_HALL, "120:200", { positioned: FILL, alt: title, altEn: title }),
      pic(ART.SCRIM_SOFT, undefined, { positioned: FILL, opacity: 0.92 }),
      {
        type: "Column", positioned: { left: 8, right: 8, bottom: 8 }, gap: 4,
        children: [
          item.rating ? text("★ " + Number(item.rating).toFixed(1), "caption", { color: "primary", bold: true, maxLines: 1 }) : null,
          text(title, "caption", { bold: true, maxLines: 2 }),
        ].filter(Boolean),
      },
    ],
  };
}

function tvPosterCard(item, key) {
  const target = targetFromItem(item);
  const title = clean(item.title || "Movie+", 46);
  return {
    type: "Stack", key, w: 160, h: 240, radius: "large",
    border: { width: 2, color: "primary" },
    onTap: { event: "detail", arg: target },
    focusData: focusOn(item),
    children: [
      item.poster
        ? pic(item.poster, "160:240", { positioned: FILL, alt: title, altEn: title })
        : pic(ART.CINEMA_HALL, "160:240", { positioned: FILL, alt: title, altEn: title }),
      pic(ART.SCRIM_SOFT, undefined, { positioned: FILL, opacity: 0.92 }),
      {
        type: "Column", positioned: { left: 12, right: 12, bottom: 12 }, gap: 4,
        children: [
          item.rating ? text("★ " + Number(item.rating).toFixed(1), "caption", { color: "primary", bold: true, maxLines: 1 }) : null,
          text(title, "label", { bold: true, maxLines: 2 }),
        ].filter(Boolean),
      },
    ],
  };
}

const RAIL_LETTER = ["L_HOY", "L_CARTELERA", "L_TEMPORADAS", "L_HOY", "L_CARTELERA"];
const RAIL_LINE = ["La marquesina de hoy", "Recién llegadas a la sala", "Para tu próxima función", "Lo más visto de la semana", "La función continúa"];

function customRail(row, index, ui) {
  const items = Array.isArray(row.items) ? row.items.slice(0, 8) : [];
  const mark = RAIL_LETTER[index % RAIL_LETTER.length];
  if (isTv(ui)) {
    const tvItems = Array.isArray(row.items) ? row.items.slice(0, 8) : [];
    return {
      type: "Column", key: "rail-" + index, gap: 8,
      children: [
        {
          type: "Row", gap: 16, align: "center", padding: { left: 48, right: 48 },
          children: [
            { type: "Image", url: ART[mark], w: 240, h: 80, aspect: "9:2", fit: "contain", alt: "" },
            {
              type: "Column", weight: 1, gap: 4,
              children: [
                text(clean(row.title, 60), "h4", { bold: true, maxLines: 1 }),
                text(RAIL_LINE[index % RAIL_LINE.length], "caption", { color: "muted", maxLines: 1 }),
              ],
            },
          ],
        },
        {
          type: "SingleChildScrollView", direction: "horizontal",
          children: [{
            type: "Row", gap: 16, padding: { left: 48, right: 48, top: 4, bottom: 16 },
            children: tvItems.map((it, i) => tvPosterCard(it, "p-tv-" + index + "-" + i)),
          }],
        },
      ],
    };
  }
  return {
    type: "Column", key: "rail-" + index, gap: 4,
    children: [
      {
        type: "Column", padding: { left: 16, right: 16, top: 8, bottom: 0 }, gap: 4,
        children: [
          letter(mark, { fill: true }),
          { type: "Row", gap: 8, align: "center", children: [
            text(clean(row.title, 60), "label", { color: "primary", bold: true, maxLines: 1 }),
            text("·  " + RAIL_LINE[index % RAIL_LINE.length], "caption", { color: "muted", maxLines: 1 }),
          ] },
        ],
      },
      {
        type: "SingleChildScrollView", direction: "horizontal",
        children: [{
          type: "Row", gap: 12, padding: { left: 16, right: 16, top: 4, bottom: 8 },
          children: items.map((it, i) => posterCard(it, "p-" + index + "-" + i)),
        }],
      },
    ],
  };
}

function goldButton(key, label, iconName, onTap) {
  return {
    type: "Card", key, variant: "filled", background: "primary", radius: "full", padding: 12, onTap,
    children: [{
      type: "Row", gap: 8, align: "center",
      children: [icon(iconName), text(label, "label", { bold: true, maxLines: 1 })],
    }],
  };
}

function silverButton(key, label, iconName, onTap) {
  return {
    type: "Card", key, variant: "outlined", radius: "full", padding: 12, border: { width: 1, color: "primary" }, onTap,
    children: [{
      type: "Row", gap: 8, align: "center",
      children: [icon(iconName, { color: "primary" }), text(label, "label", { bold: true, color: "primary", maxLines: 1 })],
    }],
  };
}

function tvHero(item, featured, picked, ui) {
  const isSeries = item.kind === "series";
  const target = targetFromItem(item);
  const backdrop = item.backdrop || item.poster || "";
  const title = clean(item.title || "Movie+", 200);
  const rating = Number(item.rating) || 0;
  const meta = [item.year || "", isSeries ? "Serie" : "Película", "Exclusivo Movie+", rating ? "★ " + rating.toFixed(1) : ""].filter(Boolean).join("  ·  ");
  const thumbs = Array.isArray(featured) ? featured.slice(0, 5) : [];
  const thumbsW = thumbs.length ? thumbs.length * 64 + (thumbs.length - 1) * 8 : 0;
  return {
    type: "Stack", key: "mp-hero-tv-" + String(picked || 0), h: 400, fill: true,
    children: [
      backdrop
        ? { type: "Image", url: backdrop, positioned: FILL, h: 16, fit: "cover", alt: title, altEn: title }
        : { type: "Image", url: ART.CINEMA_HALL, positioned: FILL, h: 16, fit: "cover", alt: title, altEn: title },
      { type: "Image", url: ART.SHADE_HERO, positioned: FILL, h: 16, fit: "cover", alt: "" },
      {
        type: "Row", key: "hero-tv-top", positioned: { left: 48, right: 96, top: 24, height: 48 }, gap: 16, align: "center",
        children: [
          { type: "Image", url: ART.APP_ICON, w: 40, h: 40, aspect: "1:1", fit: "contain", alt: "Movie+" },
          { type: "Image", url: ART.WORDMARK, w: 160, h: 40, aspect: "4:1", fit: "contain", alt: "Movie+", altEn: "Movie+" },
          { type: "Spacer", weight: 1 },
          searchButton(),
          refreshButton(),
        ],
      },
      {
        type: "Row", key: "hero-tv-badges", positioned: { left: 48, right: "45%", top: 104, height: 40 }, gap: 12, align: "center",
        children: [
          badge("SALA MOVIE+", { color: "primary" }),
          rating ? badge("★ " + rating.toFixed(1), { color: "primary" }) : null,
          badge(isSeries ? "SERIE" : "PELÍCULA", { color: "primary" }),
        ].filter(Boolean),
      },
      {
        type: "Column", key: "hero-tv-text", positioned: { left: 48, right: "45%", bottom: 112 }, gap: 8,
        children: [
          text(title, title.length > 26 ? "h2" : "h1", { bold: true, maxLines: 2 }),
          text(meta, "label", { color: "primary", bold: true, maxLines: 1 }),
        ],
      },
      {
        type: "Row", key: "hero-tv-actions", positioned: { left: 48, bottom: 32, height: 56 }, gap: 16, align: "center",
        children: [
          {
            type: "Button", variant: "primary", icon: "play",
            labelText: isSeries ? "Ver episodios" : "Ver ahora",
            labelTextEn: isSeries ? "View episodes" : "Watch now",
            onPressed: isSeries ? { event: "detail", arg: target } : { event: "play", arg: target },
          },
          {
            type: "Button", variant: "secondary", icon: "info",
            labelText: "Ver ficha", labelTextEn: "Details",
            onPressed: { event: "detail", arg: target },
          },
        ],
      },
      ...(thumbs.length ? [{
        type: "Row", key: "hero-tv-thumbs", positioned: { right: 48, bottom: 48, width: thumbsW, height: 96 }, gap: 8, align: "center",
        children: thumbs.map((it, i) => {
          const active = i === picked;
          return {
            type: "Stack", key: "hero-tv-dot-" + i, w: 64, h: 96,
            onTap: { event: "heroPick", arg: String(i) },
            border: { width: active ? 3 : 1, color: "primary" },
            opacity: active ? 1 : 0.7,
            children: [
              it.poster
                ? pic(it.poster, "2:3", { positioned: FILL, alt: it.title || "", altEn: it.title || "" })
                : pic(ART.CINEMA_HALL, "2:3", { positioned: FILL, alt: "" }),
            ],
          };
        }),
      }] : []),
    ],
  };
}

function heroScene(item, featured, picked, ui) {
  if (isTv(ui)) return tvHero(item, featured, picked, ui);
  const W = 412, H = 760;
  const isSeries = item.kind === "series";
  const target = targetFromItem(item);
  const t = ui && ui.top > 0 ? Math.min(48, ui.top) : 0;
  const backdrop = item.backdrop || item.poster || "";
  const title = clean(item.title || "Movie+", 200);
  const rating = Number(item.rating) || 0;
  const meta = [item.year || "", isSeries ? "Serie" : "Película", "Exclusivo Movie+"].filter(Boolean).join("  ·  ");
  const thumbs = Array.isArray(featured) ? featured.slice(0, 5) : [];
  const children = [
    backdrop
      ? box(backdrop, 0, 0, W, 560, W, H, { focus: "top", alt: title, altEn: title })
      : box(ART.CINEMA_HALL, 0, 0, W, 560, W, H, { alt: title, altEn: title }),
    box(ART.SHADE_HERO, 0, 0, W, 620, W, H, { fit: "cover" }),
    {
      type: "Row", key: "hero-top", positioned: place(16, 12 + t, 286, 44, W, H), gap: 8, align: "center",
      children: [
        { type: "Image", url: ART.APP_ICON, w: 40, h: 40, aspect: "1:1", fit: "contain", alt: "Movie+" },
        { type: "Image", url: ART.WORDMARK, w: 96, h: 24, aspect: "4:1", fit: "contain", alt: "Movie+", altEn: "Movie+" },
        { type: "Spacer", weight: 1 },
        searchButton(),
        refreshButton(),
      ],
    },
    {
      type: "Row", key: "hero-badges", positioned: place(16, 74 + t, 320, 32, W, H), gap: 8, align: "center",
      children: [
        badge("SALA MOVIE+", { color: "primary" }),
        rating ? badge("★ " + rating.toFixed(1), { color: "primary" }) : null,
        badge(isSeries ? "SERIE" : "PELÍCULA", { color: "primary" }),
      ].filter(Boolean),
    },
    {
      type: "Column", positioned: place(16, 310, W - 32, 92, W, H), justify: "end",
      children: [text(title, title.length > 26 ? "h2" : "h1", { bold: true, maxLines: 2 })],
    },
    text(meta, "caption", { color: "primary", bold: true, maxLines: 1, positioned: flow(16, 408, W - 32, W, H) }),
    ...meter("Nota", rating ? rating.toFixed(1) : "—", rating ? rating * 10 : 0, 16, 444, W, H),
    ...meter("Año", item.year || "—", yearPct(item.year), 16, 472, W, H),
    isSeries
      ? slabButton("hero-play", place(16, 516, 232, 50, W, H), "gold", "Ver episodios", "play", { event: "detail", arg: target })
      : slabButton("hero-play", place(16, 516, 232, 50, W, H), "gold", "Ver ahora", "play", { event: "play", arg: target }),
    {
      type: "Row", key: "hero-info", positioned: place(256, 516, 140, 50, W, H), align: "center", justify: "center",
      onTap: { event: "detail", arg: target },
      children: [text("Ver ficha", "label", { bold: true, maxLines: 1 })],
    },
    { type: "Column", positioned: flow(16, 560, W - 32, W, H), children: [letter("L_ESTRENO", { fill: true })] },
    ...thumbs.map((it, i) => {
      const active = i === picked;
      const x = 16 + i * 76;
      return {
        type: "Stack", key: "hero-dot-" + i, positioned: place(x, 654, 70, 92, W, H),
        onTap: { event: "heroPick", arg: String(i) },
        border: { width: active ? 3 : 1, color: "primary" },
        opacity: active ? 1 : 0.7,
        children: [
          it.poster
            ? pic(it.poster, "70:92", { positioned: FILL, alt: it.title || "", altEn: it.title || "" })
            : pic(ART.CINEMA_HALL, "70:92", { positioned: FILL, alt: "" }),
        ],
      };
    }),
  ];
  return scene("mp-hero-" + String(picked || 0), W, H, children);
}

function heroPager(featured, picked, ui) {
  const items = Array.isArray(featured) ? featured.slice(0, 5) : [];
  if (!items.length) return null;
  const active = Math.max(0, Math.min(Number(picked) || 0, items.length - 1));
  const tv = isTv(ui);
  return {
    type: "Row", gap: tv ? 16 : 8, align: "center", padding: { left: tv ? 48 : 16, right: tv ? 48 : 16 },
    children: [
      { type: "Image", url: ART.TICKET, w: tv ? 64 : 48, h: tv ? 40 : 32, aspect: "3:2", fit: "contain", alt: "" },
      { type: "Spacer", weight: 1 },
      text(String(active + 1).padStart(2, "0") + " / " + String(items.length).padStart(2, "0"), "label", { color: "primary", bold: true }),
    ],
  };
}

function loadingView(ui) {
  const tv = isTv(ui);
  return cinemaShell([
    cinemaTop(ui, null, null, [searchButton()]),
    {
      type: "Stack", key: "mp-loading-art", h: tv ? 320 : 240, fill: true, radius: "large",
      children: [
        { type: "Image", url: ART.CINEMA_HALL, positioned: FILL, h: 16, fit: "cover", alt: "Sala Movie+", altEn: "Movie+ hall" },
        { type: "Image", url: ART.MARQUEE, positioned: tv ? { left: 96, right: 96, top: 64, height: 120 } : { left: 16, right: 16, top: 48, height: 80 }, fit: "contain", alt: "Movie+" },
        { type: "Image", url: ART.SEATS, positioned: { left: 0, right: 0, bottom: 0, height: 64 }, fit: "cover", alt: "" },
      ],
    },
    {
      type: "Card", variant: "filled", radius: "large", padding: 24, fill: true,
      border: { width: 1, color: "primary" },
      children: [{
        type: "Column", gap: 12, align: "center",
        children: [
          { type: "Image", url: ART.REEL, w: 64, h: 64, aspect: "1:1", fit: "contain", alt: "" },
          text("Cargando cartelera...", "h3", { bold: true, textAlign: "center" }),
          text("Preparando la sala Movie+ para ti.", "p", { color: "muted", textAlign: "center" }),
          text("Películas y series · copias verificadas · solo Movie+", "caption", { color: "primary", textAlign: "center" }),
        ],
      }],
    },
  ], ui);
}

function detailLoadingView(state, ui) {
  const l = state && state.detailLoading && typeof state.detailLoading === "object" ? state.detailLoading : {};
  const title = clean(l.title, 120) || "Preparando función";
  const isSeries = l.kind === "series";
  const sub = [isSeries ? "Serie" : "Película", String(l.year || "")].filter(Boolean).join(" · ");
  const backdrop = clean(l.backdrop, 500) || ART.CINEMA_HALL;
  const tvL = isTv(ui);
  const tree = cinemaShell([
    cinemaTop(ui, backButton(), null, []),
    {
      type: "Stack", key: "mp-detail-load-art", h: tvL ? 320 : 240, fill: true, radius: "large",
      children: [
        { type: "Image", url: backdrop, positioned: FILL, h: 16, fit: "cover", alt: title, altEn: title },
        { type: "Image", url: ART.SHADE_HERO, positioned: FILL, h: 16, fit: "cover", alt: "" },
        {
          type: "Column", positioned: { left: tvL ? 48 : 16, right: tvL ? 48 : 16, bottom: 16 }, gap: 4,
          children: [
            text(title, title.length > 28 ? "h2" : "h1", { bold: true, maxLines: 2 }),
            sub ? text(sub, "caption", { color: "primary", bold: true }) : null,
          ].filter(Boolean),
        },
      ],
    },
    {
      type: "Card", variant: "filled", radius: "large", padding: 24, fill: true,
      border: { width: 1, color: "primary" },
      children: [{
        type: "Column", gap: 12, align: "center",
        children: [
          { type: "Image", url: ART.REEL, w: 64, h: 64, aspect: "1:1", fit: "contain", alt: "" },
          { type: "CircularProgressIndicator", text: "Abriendo ficha..." },
          text("Preparando la función...", "p", { color: "muted", textAlign: "center" }),
          text("Cargando reparto, sinopsis y copias disponibles", "caption", { color: "primary", textAlign: "center" }),
        ],
      }],
    },
  ], ui);
  // Kino avisa cuando la pantalla de carga ya está pintada; el timer es el respaldo
  // para versiones donde lifecycle.ready no dispare (mismo evento, sin duplicar fetch).
  tree.lifecycle = { ready: "detailReady" };
  tree.every = { ms: 1000, event: "detailReady" };
  return tree;
}

function detailErrorView(state, ui) {
  const l = state && state.detailLoading && typeof state.detailLoading === "object" ? state.detailLoading : {};
  const title = clean(l.title, 120) || "No se pudo cargar la ficha";
  return cinemaShell([
    cinemaTop(ui, backButton(), null, []),
    {
      type: "Card", variant: "filled", radius: "large", padding: 24, fill: true,
      border: { width: 1, color: "primary" },
      children: [{
        type: "Column", gap: 12, align: "center",
        children: [
          iconTile("warning", { w: 48, h: 48 }),
          text(title, "h3", { bold: true, textAlign: "center", maxLines: 2 }),
          text(String(state && state.detailError || "Revisa tu conexión e inténtalo de nuevo."), "p", { color: "muted", textAlign: "center" }),
          { type: "Button", variant: "primary", labelText: "Reintentar", labelTextEn: "Retry", icon: "refresh", onPressed: { event: "detailRetry" } },
        ],
      }],
    },
  ], ui);
}

function emptyView(ui) {
  const tv = isTv(ui);
  return cinemaShell([
    cinemaTop(ui, null, null, [refreshButton()]),
    {
      type: "Stack", key: "mp-empty-art", h: tv ? 320 : 240, fill: true, radius: "large",
      children: [
        { type: "Image", url: ART.CINEMA_HALL, positioned: FILL, h: 16, fit: "cover", alt: "Sala Movie+", altEn: "Movie+ hall" },
        { type: "Image", url: ART.SEATS, positioned: { left: 0, right: 0, bottom: 0, height: 64 }, fit: "cover", alt: "" },
        { type: "Image", url: ART.REEL, positioned: { right: 16, top: 24, width: 80, height: 80 }, fit: "contain", opacity: 0.8, alt: "" },
      ],
    },
    {
      type: "Card", variant: "filled", radius: "large", padding: 24, fill: true,
      border: { width: 1, color: "primary" },
      children: [{
        type: "Column", gap: 12, align: "center",
        children: [
          iconTile("warning", { w: 48, h: 48 }),
          text("No se pudo cargar la cartelera Movie+", "h3", { bold: true, textAlign: "center" }),
          text("Revisa tu conexión e inténtalo de nuevo.", "p", { color: "muted", textAlign: "center" }),
          { type: "Button", variant: "primary", labelText: "Reintentar", labelTextEn: "Retry", icon: "refresh", onPressed: { event: "refresh" } },
        ],
      }],
    },
  ], ui);
}

const ROW_REFS = {
  "mp-series": { kind: "series" },
  "mp-movies": { kind: "movie" },
  "mp-now": { kind: "movie" },
  "mp-top": { kind: "movie" },
  "mp-anime": { kind: "series", genre: "16", language: "ja" },
  "mp-anime-movies": { kind: "movie", genre: "16", language: "ja" },
  "mp-anime-top": { kind: "series", genre: "16", language: "ja", sort: "vote_count.desc" },
  "mp-doramas": { kind: "series", language: "ko" },
  "mp-doramas-top": { kind: "series", language: "ko", sort: "vote_count.desc" },
};

function rowRef(row) {
  const r = row && ROW_REFS[row.id];
  return r ? JSON.stringify({ v: 1, ...r }) : "";
}

function homeShell(content, ui) {
  const tv = isTv(ui);
  const top = ui && ui.top > 0 ? 48 : 0;
  const bottom = tv ? 48 : (ui && ui.bottom > 0 ? 48 : 32);
  return {
    type: "Scaffold",
    immersive: true,
    body: {
      type: "Stack", fill: true,
      children: [
        { type: "Image", url: ART.CINEMA_BG, positioned: FILL, h: 16, fit: "cover", opacity: 0.55, alt: "" },
        {
          type: "SingleChildScrollView", positioned: FILL,
          children: [{
            type: "Column", padding: { left: 0, right: 0, top, bottom }, gap: tv ? 24 : 12,
            children: content,
          }],
        },
      ],
    },
  };
}

function mainView(state, ui) {
  if (!state.loaded) return loadingView(ui);
  const rows = Array.isArray(state.rows) ? state.rows : [];
  const firstRow = rows.find((r) => r && Array.isArray(r.items) && r.items.length);
  if (!rows.length || !firstRow) return emptyView(ui);
  const featured = firstRow.items.slice(0, 5);
  const picked = Math.max(0, Math.min(Number(state.heroIndex) || 0, featured.length - 1));
  const hero = featured[picked] || state.hero || featured[0];
  const tv = isTv(ui);
  const rails = rows
    .filter((row) => row && Array.isArray(row.items) && row.items.length)
    .map((row, i) => customRail(row, i, ui));
  return homeShell([
    heroScene(hero, featured, picked, ui),
    heroPager(featured, picked, ui),
    ...rails,
    { type: "Column", padding: { left: tv ? 48 : 16, right: tv ? 48 : 16, top: 8, bottom: 0 }, gap: 8, children: [
      letter("L_BUTACA", { fill: true }),
      { type: "Row", gap: 12, align: "center", children: [
        { type: "Image", url: ART.POPCORN, w: 48, h: 64, aspect: "3:4", fit: "contain", alt: "" },
        { type: "Column", weight: 1, gap: 4, children: [
          text("PROYECCIÓN MOVIE+", "label", { color: "primary", bold: true }),
          text("Solo contenido de Movie+, sin portales ni copias externas.", "caption", { color: "muted", maxLines: 2 }),
        ] },
      ] },
    ] },
  ], ui);
}

function searchResultCard(item, tv) {
  const target = targetFromItem(item);
  return {
    type: "Card", key: "res-" + String(item.id || ""),
    variant: "filled", radius: "large", padding: tv ? 12 : 8, fill: true,
    onTap: { event: "detail", arg: target },
    children: [{
      type: "Row", gap: tv ? 16 : 12, align: "center",
      children: [
        item.poster
          ? { type: "Image", url: item.poster, w: tv ? 80 : 48, h: tv ? 120 : 64, aspect: "2:3", fit: "cover", alt: item.title || "", altEn: item.title || "" }
          : iconTile("movie", { w: tv ? 80 : 48, h: tv ? 120 : 64, radius: "medium" }),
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

function searchView(state, ui) {
  const tv = isTv(ui);
  const q = clean(state.searchQ, 120);
  const results = Array.isArray(state.searchResults) ? state.searchResults : [];
  const loading = !!state.searchLoading;
  const done = !!state.searchDone;
  const children = [
    {
      type: "Stack", key: "mp-search-art", h: tv ? 160 : 120, fill: true, radius: "large",
      children: [
        { type: "Image", url: ART.CINEMA_HALL, positioned: FILL, h: 16, fit: "cover", alt: "" },
        { type: "Image", url: ART.MARQUEE, positioned: tv ? { left: 160, right: 160, top: 24, height: 120 } : { left: 24, right: 24, top: 24, height: 72 }, fit: "contain", alt: "Movie+" },
      ],
    },
    {
      type: "Card", variant: "filled", radius: "large", padding: 16, fill: true,
      border: { width: 1, color: "primary" },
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
    const head = {
      type: "Row", gap: 8, align: "center",
      children: [
        text(results.length + (results.length === 1 ? " resultado" : " resultados") + " en Movie+", "label", { color: "primary", bold: true }),
      ],
    };
    if (tv) {
      // el GridView va directo al Column del shell: un nivel extra rebasa la profundidad 10 de Kino
      children.push(head);
      children.push({
        type: "GridView", key: "search-grid", columns: { compact: 1, medium: 1, expanded: 2 }, gap: 12,
        children: results.slice(0, 40).map((it) => searchResultCard(it, true)),
      });
    } else {
      children.push({
        type: "Column", gap: 12,
        children: [head, ...results.slice(0, 40).map((it) => searchResultCard(it, false))],
      });
    }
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
  return cinemaShell([
    cinemaTop(ui, backButton(), null, []),
    ...children,
  ], ui);
}

function tvDetailHero(d) {
  const isSeries = d.kind === "series";
  const title = d.title || "Movie+";
  const backdrop = d.backdrop || d.poster || ART.CINEMA_HALL;
  const meta = [
    d.year || "", d.runtime || "", isSeries ? "Solo en Movie+" : "Exclusivo Movie+",
    d.vote && d.vote !== "0.0" ? "★ " + d.vote : "",
  ].filter(Boolean).join("  ·  ");
  return {
    type: "Stack", key: "mp-detail-hero-tv", h: 400, fill: true,
    children: [
      { type: "Image", url: backdrop, positioned: FILL, h: 16, fit: "cover", alt: title, altEn: title },
      { type: "Image", url: ART.SHADE_HERO, positioned: FILL, h: 16, fit: "cover", alt: "" },
      {
        type: "Row", key: "detail-tv-badges", positioned: { left: 48, right: "45%", bottom: 232, height: 40 }, gap: 12, align: "center",
        children: [
          badge(isSeries ? "SERIE" : "PELÍCULA", { color: "primary" }),
          d.year ? badge(d.year, { color: "primary" }) : null,
          d.vote && d.vote !== "0.0" ? badge("★ " + d.vote, { color: "primary" }) : null,
        ].filter(Boolean),
      },
      {
        type: "Column", key: "detail-tv-title", positioned: { left: 48, right: "45%", bottom: 112 }, gap: 8,
        children: [
          d.logo
            ? { type: "Image", url: d.logo, h: 80, aspect: "4:1", fit: "contain", alt: title, altEn: title }
            : text(title, "h1", { bold: true, maxLines: 2 }),
          meta ? text(meta, "label", { color: "primary", bold: true, maxLines: 1 }) : null,
        ].filter(Boolean),
      },
      {
        type: "Row", key: "detail-tv-actions", positioned: { left: 48, bottom: 32, height: 56 }, gap: 16, align: "center",
        children: [
          {
            type: "Button", variant: "primary", icon: "play",
            labelText: isSeries ? "Reproducir T" + d.activeSeason : "Reproducir",
            labelTextEn: isSeries ? "Play S" + d.activeSeason : "Play",
            onPressed: { event: "play", arg: detailPlayTarget(d) },
          },
          {
            type: "Button", variant: "secondary", icon: "movie",
            labelText: "Tráiler", labelTextEn: "Trailer",
            onPressed: { event: "trailer", arg: JSON.stringify({ tmdbId: d.tmdbId, kind: d.kind, title: d.title }) },
          },
        ],
      },
    ],
  };
}

function detailHero(d, ui) {
  if (isTv(ui)) return tvDetailHero(d);
  const W = 412, H = 480;
  const isSeries = d.kind === "series";
  const t = 12;
  const children = [
    box(d.backdrop || d.poster || ART.CINEMA_HALL, 0, 0, W, H, W, H, { focus: "top", alt: d.title || "", altEn: d.title || "" }),
    box(ART.SHADE_HERO, 0, 0, W, H, W, H, { fit: "cover" }),
    {
      type: "Row", key: "detail-badges", positioned: place(16, 286, 320, 32, W, H), gap: 8, align: "center",
      children: [
        badge(isSeries ? "SERIE" : "PELÍCULA", { color: "primary" }),
        d.year ? badge(d.year, { color: "primary" }) : null,
        d.vote && d.vote !== "0.0" ? badge("★ " + d.vote, { color: "primary" }) : null,
      ].filter(Boolean),
    },
    {
      type: "Column", positioned: place(16, 324, W - 32, 70, W, H), justify: "end",
      children: [
        d.logo
          ? { type: "Image", url: d.logo, h: 64, aspect: "4:1", fit: "contain", alt: d.title || "", altEn: d.title || "" }
          : text(d.title || "Movie+", "h1", { bold: true, maxLines: 2 }),
      ],
    },
    text([d.year || "", d.runtime || "", isSeries ? "Solo en Movie+" : "Exclusivo Movie+"].filter(Boolean).join("  ·  "), "caption", { color: "primary", bold: true, maxLines: 1, positioned: flow(16, 400, W - 32, W, H) }),
    slabButton("detail-play-slab", place(16, 424, 214, 48, W, H), "gold", isSeries ? "Reproducir T" + d.activeSeason : "Reproducir", "play", { event: "play", arg: detailPlayTarget(d) }),
    slabButton("detail-trailer-slab", place(242, 424, 150, 48, W, H), "dark", "Tráiler", "movie", { event: "trailer", arg: JSON.stringify({ tmdbId: d.tmdbId, kind: d.kind, title: d.title }) }),
  ];
  return scene("mp-detail-hero", W, H, children);
}

function detailPlayTarget(d) {
  if (d.kind === "series" && d.episodes && d.episodes.length) return episodeTarget(d, d.episodes[0]);
  return JSON.stringify({ tmdbId: d.tmdbId, kind: "movie", title: d.title, year: d.year, r: d.imdbId, durationSec: d.durationSec || 7200 });
}

function episodeCard(d, ep) {
  const thumb = ep.still
    ? { type: "Image", url: ep.still, w: 120, h: 64, aspect: "16:9", fit: "cover", alt: ep.title || "", altEn: ep.title || "" }
    : { type: "Column", w: 120, h: 64, align: "center", justify: "center", radius: "medium", background: "surfaceVariant", children: [icon("tv", { color: "primary" })] };
  return {
    type: "Card", key: "ep-" + ep.season + "-" + ep.number,
    variant: "filled", radius: "large", padding: 8, fill: true,
    border: { width: 1, color: "primary" },
    onTap: { event: "play", arg: episodeTarget(d, ep) },
    children: [{
      type: "Row", gap: 12, align: "start",
      children: [
        {
          type: "Column", w: 40, h: 40, align: "center", justify: "center", radius: "full", background: "primary",
          children: [text(String(ep.number), "label", { bold: true })],
        },
        thumb,
        {
          type: "Column", weight: 1, gap: 4,
          children: [
            text(ep.title, "h4", { bold: true, maxLines: 2 }),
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

function detailView(state, ui) {
  const d = state.detail;
  if (!d) return state.detailError ? detailErrorView(state, ui) : detailLoadingView(state, ui);
  const isSeries = d.kind === "series";
  const firstEp = d.episodes && d.episodes.length ? d.episodes[0] : null;
  const mainTarget = isSeries && firstEp
    ? episodeTarget(d, firstEp)
    : JSON.stringify({ tmdbId: d.tmdbId, kind: "movie", title: d.title, year: d.year, r: d.imdbId, durationSec: d.durationSec || 7200 });
  const mainLabel = isSeries && firstEp ? "Reproducir T" + d.activeSeason + " E" + firstEp.number : "Reproducir";
  const overviewLong = (d.overview || "").length > 260;
  const downloadArg = JSON.stringify({
    tmdbId: d.tmdbId, kind: isSeries ? "series" : "movie", title: d.title || "",
    year: d.year || "", r: d.imdbId || "", durationSec: d.durationSec || 7200,
  });
  const info = [
    {
      type: "Row", wrap: true, gap: 8, align: "center",
      children: [
        { type: "IconButton", icon: "heart", labelText: "Mi lista", labelTextEn: "My list", onPressed: { event: "fav", arg: JSON.stringify({ tmdbId: d.tmdbId, title: d.title }) } },
        { type: "Button", variant: "secondary", labelText: "Descargar", labelTextEn: "Download", icon: "download", onPressed: { event: "download", arg: downloadArg } },
        text(mainLabel + " · " + (isSeries ? "Temporada " + d.activeSeason : "Película completa"), "caption", { color: "muted", maxLines: 1 }),
      ],
    },
    {
      type: "Stack", key: "detail-ticket-info", h: 96, fill: true,
      children: [
        { type: "Image", url: ART.TICKET_CARD, positioned: FILL, h: 16, fit: "cover", alt: "" },
        {
          type: "Row", gap: 8, align: "center", justify: "center", positioned: FILL,
          children: [
            { type: "Column", weight: 1, gap: 4, align: "center", children: [icon("calendar", { color: "primary" }), text(d.year || "—", "label", { bold: true })] },
            { type: "Column", weight: 1, gap: 4, align: "center", children: [icon("schedule", { color: "primary" }), text(d.runtime || "—", "label", { bold: true, maxLines: 1 })] },
            { type: "Column", weight: 1, gap: 4, align: "center", children: [icon("star", { color: "primary" }), text(d.vote && d.vote !== "0.0" ? d.vote : "—", "label", { bold: true })] },
            { type: "Column", weight: 1, gap: 4, align: "center", children: [icon("subtitles", { color: "primary" }), text(d.cert || "TP", "label", { bold: true, maxLines: 1 })] },
          ],
        },
      ],
    },
    {
      type: "Row", wrap: true, gap: 8, align: "center",
      children: [
        icon("movie", { color: "primary" }),
        text([isSeries ? "Serie" : "Película", d.genres && d.genres.length ? d.genres.join(" · ") : "", "Solo en Movie+"].filter(Boolean).join("  ·  "), "caption", { color: "primary", bold: true, maxLines: 2 }),
      ],
    },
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
          border: { width: 1, color: "primary" },
          children: [{ type: "Row", gap: 8, align: "center", children: [
            { type: "Image", url: ART.CLAPPER, w: 32, h: 32, aspect: "1:1", fit: "contain", alt: "" },
            text("Dirección", "caption", { color: "muted" }),
            text(d.director, "p", { bold: true, maxLines: 2 }),
          ] }],
        }
      : null,
  ].filter(Boolean);

  const tv = isTv(ui);
  const blocks = [detailHero(d, ui), { type: "Column", gap: 12, children: info }];

  if (isSeries && d.seasons && d.seasons.length) {
    const eps = d.episodes || [];
    blocks.push({
      type: "Column", gap: 12,
      children: [
        {
          type: "Row", gap: 12, align: "center",
          children: [
            { type: "Image", url: ART.FILM_FRAMES, w: 64, h: 24, aspect: "8:3", fit: "cover", alt: "" },
            { type: "Column", weight: 1, gap: 4, children: [
              text("Temporadas", "h3", { bold: true }),
              text("Episodios de la serie", "caption", { color: "muted" }),
            ] },
          ],
        },
        {
          type: "Row", wrap: true, gap: 8,
          children: d.seasons.slice(0, 12).map((s) => ({
            type: "Button",
            variant: s.number === d.activeSeason ? "primary" : "secondary",
            labelText: "Temporada " + s.number, labelTextEn: "Season " + s.number,
            onPressed: { event: "season", arg: String(s.number) },
          })),
        },
        {
          type: "Row", gap: 8, align: "center",
          children: [
            icon("play", { color: "primary" }),
            { type: "Column", weight: 1, gap: 4, children: [
              text("Episodios · Temporada " + d.activeSeason, "h3", { bold: true }),
              text(eps.length ? eps.length + " episodios disponibles" : "Sin episodios listados", "caption", { color: "muted" }),
            ] },
          ],
        },
        ...(eps.length
          ? (tv
            ? [{ type: "GridView", key: "eps-grid", columns: { compact: 1, medium: 1, expanded: 2 }, gap: 12, children: eps.slice(0, 30).map((ep) => episodeCard(d, ep)) }]
            : eps.slice(0, 30).map((ep) => episodeCard(d, ep)))
          : [{ type: "Card", variant: "outlined", radius: "large", padding: 16, fill: true, border: { width: 1, color: "primary" }, children: [text("Sin episodios listados en TMDB para esta temporada.", "p", { color: "muted" })] }]),
      ],
    });
  }

  if (d.cast && d.cast.length) {
    blocks.push({
      type: "Column", gap: 12,
      children: [
        sectionHead("person", "Reparto", "Quienes dan vida a la historia"),
        {
          type: "SingleChildScrollView", direction: "horizontal",
          children: [{
            type: "Row", gap: tv ? 16 : 12,
            children: d.cast.slice(0, 12).map((c, i) => ({
              type: "Column", key: "cast-" + (c.id || i), w: tv ? 120 : 80, gap: 4, align: "center",
              onTap: c.id ? { event: "person", arg: JSON.stringify({ id: c.id, name: c.name, photo: c.photo }) } : undefined,
              children: [
                c.photo
                  ? { type: "CircleAvatar", image: c.photo, radius: tv ? 40 : 30, labelText: c.name }
                  : { type: "CircleAvatar", text: (c.name || "?").slice(0, 1), radius: tv ? 40 : 30, labelText: c.name },
                text(c.name, tv ? "label" : "caption", { maxLines: 2, bold: true, textAlign: "center" }),
                c.role ? text(c.role, "caption", { color: "muted", maxLines: 2, textAlign: "center" }) : null,
                c.id ? { type: "Row", gap: 4, align: "center", justify: "center", children: [
                  icon("movie", { color: "primary" }),
                  text("Filmografía", "caption", { color: "primary", bold: true, maxLines: 1 }),
                ] } : null,
              ].filter(Boolean),
            })),
          }],
        },
      ],
    });
  }

  if (d.similar && d.similar.length) {
    blocks.push({
      type: "Column", gap: 12,
      children: [
        sectionHead("bolt", "También en Movie+", "Sigue con la próxima función"),
        {
          type: "SingleChildScrollView", direction: "horizontal",
          children: [{
            type: "Row", gap: tv ? 16 : 12,
            children: tv
              ? d.similar.slice(0, 10).map((it, i) => tvPosterCard(it, "similar-tv-" + i))
              : d.similar.slice(0, 10).map((it, i) => posterCard(it, "similar-" + i)),
          }],
        },
      ],
    });
  }

  return cinemaShell([
    cinemaTop(ui, backButton(), null, [searchButton()]),
    ...blocks,
  ], ui);
}

function authCard(children) {
  const inner = Array.isArray(children) ? children : [children];
  return {
    type: "Card", variant: "filled", radius: "large", padding: 16, fill: true,
    border: { width: 1, color: "primary" },
    children: [{ type: "Column", gap: 12, fill: true, children: inner.flatMap((n) => (n && n.type === "Column" && Array.isArray(n.children) ? n.children : [n])) }],
  };
}

function wizardHero(title, subtitle) {
  return [
    { type: "Image", url: ART.MARQUEE, aspect: "4:1", fit: "contain", fill: true, alt: "Movie+", altEn: "Movie+" },
    text(title, "h2", { bold: true, textAlign: "center", maxLines: 2 }),
    text(subtitle, "p", { color: "primary", textAlign: "center", maxLines: 3 }),
  ];
}

function wizardView(state, ui, step) {
  const tv = isTv(ui);
  const v = state && state.verify && typeof state.verify === "object" ? state.verify : {};
  const wrap = (label, children) => cinemaShell([
    cinemaTop(ui, null, null, []),
    {
      type: "Column", key: "mp-wizard", gap: tv ? 16 : 12,
      children: [
        { type: "Row", gap: 8, align: "center", children: [badge(label, { color: "primary" }), { type: "Spacer", weight: 1 }] },
        ...children,
      ],
    },
  ], ui);

  if (step === "part1") {
    return wrap("CONFIGURACIÓN", [
      ...wizardHero("Configuremos Movie+!", "Te guiaré en el setup"),
      authCard({
        type: "Column", gap: 12,
        children: [
          text("Solo toma unos segundos: instala JRLE, prepáralo para segundo plano y verifica este dispositivo.", "p", { color: "muted" }),
          { type: "Button", variant: "primary", icon: "play", labelText: "Iniciar", labelTextEn: "Start", onPressed: { event: "wizardStart" } },
        ],
      }),
    ]);
  }

  if (step === "part2") {
    return wrap("PASO 1 DE 3", [
      ...wizardHero("Paso 1: JRLE", "Instala JRLE para usar Movie+"),
      authCard({
        type: "Column", gap: 12,
        children: [
          text("JRLE permite a Movie+ acceder al contenido de calidad", "p"),
          text("Descarga e instala JRLE en este dispositivo y luego vuelve aquí.", "caption", { color: "muted" }),
          { type: "Button", variant: "primary", icon: "download", labelText: "Instalar", labelTextEn: "Install", onPressed: { event: "wizardInstall" } },
          { type: "Button", variant: "secondary", icon: "check", labelText: "Ya lo tengo", labelTextEn: "I have it", onPressed: { event: "wizardJrleDone" } },
        ],
      }),
    ]);
  }

  if (step === "part2b") {
    return wrap("PASO 2 DE 3", [
      ...wizardHero("Paso 2: Segundo plano", "JRLE debe seguir activo para contribuir"),
      authCard({
        type: "Column", gap: 8,
        children: [
          text("Desactiva la optimización de batería de JRLE y permite sus notificaciones para que siga contribuyendo en segundo plano.", "p"),
          { type: "Row", gap: 8, align: "start", children: [icon("settings", { color: "primary" }), text("1. Ajustes de Android → Aplicaciones → JRLE → Batería → Sin restricciones.", "caption")] },
          { type: "Row", gap: 8, align: "start", children: [icon("notifications", { color: "primary" }), text("2. Ajustes de Android → Aplicaciones → JRLE → Notificaciones → Permitir.", "caption")] },
          { type: "Row", gap: 8, align: "start", children: [icon("bolt", { color: "primary" }), text("3. En Recientes, mantén JRLE abierto o fijado para que no se cierre.", "caption")] },
          { type: "Button", variant: "primary", icon: "check", labelText: "Ya lo configuré", labelTextEn: "Done", onPressed: { event: "wizardBgDone" } },
        ],
      }),
    ]);
  }

  if (step === "ready") {
    return wrap("LISTO", [
      ...wizardHero("Funcional!", "JRLE está funcionando en tu dispositivo!"),
      authCard({
        type: "Column", gap: 12,
        children: [
          text("JRLE está funcionando en tu dispositivo!", "p", { color: "muted" }),
          { type: "Button", variant: "primary", icon: "play", labelText: "Entrar a Movie+", labelTextEn: "Enter Movie+", onPressed: { event: "wizardFinish" } },
        ],
      }),
    ]);
  }

  const verifying = !!v.busy;
  if (v.mode === "tv" && v.linkId && v.tvCode) {
    return wrap("PASO 3 DE 3", [
      ...wizardHero("Paso 3: Verificar", "Completa esta verificación para usar Movie+"),
      authCard({
        type: "Column", gap: 12,
        children: [
          text("Escanea este código QR con tu teléfono, introduce el código de 6 dígitos y luego pon aquí el código de activación.", "p"),
          {
            type: "Row", gap: tv ? 24 : 12, align: "center", justify: "center",
            children: [
              {
                type: "QrImage",
                value: LINK_SITE + "/jrle-tv-verify?t=" + encodeURIComponent(v.linkId),
                size: tv ? "large" : "medium",
                labelText: "Código QR para verificar tu TV",
                labelTextEn: "QR code to verify your TV",
                expiresInMs: 600000,
                onExpire: { event: "verifyRenew" },
              },
              {
                type: "Column", gap: 8, align: "center",
                children: [
                  text("Código de tu TV", "label", { color: "primary", bold: true }),
                  text(String(v.tvCode).replace(/(\d{4})(\d{4})/, "$1 $2"), "h2", { bold: true }),
                  text("Pon este código en la web desde tu teléfono.", "caption", { color: "muted", maxLines: 3 }),
                ],
              },
            ],
          },
          text(v.tvError || "Luego escribe aquí el código de 6 dígitos que te dio la web.", "caption", { color: v.tvError ? "warning" : "muted", maxLines: 3 }),
          {
            type: "TextField", key: "tvCode", kind: "number",
            labelText: "Código de activación", labelTextEn: "Activation code",
            hintText: "6 dígitos", hintTextEn: "6 digits",
            maxLength: 6, value: "",
            onSubmitted: { event: "tvActivate" },
          },
          { type: "Button", variant: "primary", icon: "check", labelText: "Activar", labelTextEn: "Activate", onPressed: { event: "tvActivate" } },
          { type: "Button", variant: "secondary", icon: "refresh", labelText: "Generar código nuevo", labelTextEn: "New code", onPressed: { event: "verifyStart", arg: "tv" } },
        ],
      }),
    ]);
  }

  const err = clean(v.error, 220);
  return wrap("PASO 3 DE 3", [
    ...wizardHero("Paso 3: Verificar", "Completa esta verificación para usar Movie+"),
    authCard({
      type: "Column", gap: 12,
      children: [
        text(err || "Verifica este dispositivo una sola vez para desbloquear Movie+.", "p", { color: err ? "warning" : "muted" }),
        text("Se abrirá una ventana segura de verificación. Al terminar, Movie+ cargará tu cartelera.", "caption", { color: "muted" }),
        { type: "Button", variant: "primary", icon: "check", labelText: verifying ? "Verificando..." : "Verificar", labelTextEn: "Verify", onPressed: { event: "verifyStart", arg: tv ? "tv" : "phone" } },
        { type: "Button", variant: "secondary", icon: "tv", labelText: "Verificar con QR y código", labelTextEn: "Verify with QR and code", onPressed: { event: "verifyStart", arg: "tv" } },
      ],
    }),
  ]);
}

async function startVerification(mode, state) {
  const id = installId();
  logEvent("link", "start", { mode, plugin: SCOPE });
  const data = await worker("/link/start", { installId: id, plugin: SCOPE, mode });
  if (!data || data.ok !== true || !data.linkId) {
    // Worker sin rutas /v2/link: no romper las copias actuales si el proxy token sigue vigente.
    if (proxyToken()) {
      stSet(ST_LEGACY, "1");
      setWizard("done");
      logEvent("link", "legacy_fallback", { mode });
      return { state: { wizardStep: "done", verify: null, legacy: true }, toast: "Verificación básica activada" };
    }
    return { state: { verify: { busy: false, error: "No se pudo iniciar la verificación. Revisa tu conexión e inténtalo de nuevo." } } };
  }
  if (mode === "tv") {
    if (!data.nonce) return { state: { verify: { busy: false, error: "No se pudo generar el código de TV." } } };
    const tvCode = tvCodeFor(data.linkId, id, data.nonce);
    logEvent("link", "tv_started", {});
    return { state: { verify: { mode: "tv", linkId: data.linkId, nonce: data.nonce, tvCode, expiresAt: Date.now() + (Number(data.expiresInMs) || 600000), tvError: "" } } };
  }
  const proof = browserProof(data.linkId, id);
  if (!kino.visualBrowser || typeof kino.visualBrowser !== "object" || kino.visualBrowser.available === false) {
    if (proxyToken()) {
      stSet(ST_LEGACY, "1");
      setWizard("done");
      logEvent("link", "legacy_no_webview", {});
      return { state: { wizardStep: "done", verify: null, legacy: true }, toast: "Verificación básica activada" };
    }
    return { state: { verify: { busy: false, error: "Este dispositivo no puede abrir la ventana de verificación. Actualiza Kino." } } };
  }
  try {
    const r = await kino.visualBrowser.open({
      url: LINK_SITE + "/jrle-verify?t=" + encodeURIComponent(data.linkId) + "&p=" + proof,
      title: "Verificar Movie+",
      userAgent: LINK_UA + " p=" + proof,
      doneWhen: { cookies: ["jrle_verify"] },
      collect: { cookies: ["jrle_verify"] },
      timeoutMs: 300000,
    });
    const code = r && r.status === "done" && r.cookies && typeof r.cookies.jrle_verify === "string" ? clean(r.cookies.jrle_verify, 200) : "";
    logEvent("link", "window", { status: r ? String(r.status || "") : "null", hasCookie: !!code });
    if (!code) return { state: { verify: { busy: false, error: "Verificación cancelada. Pulsa Verificar para intentarlo de nuevo." } } };
    const ex = await worker("/link/exchange", { installId: id, plugin: SCOPE, code });
    if (!ex || ex.ok !== true || !ex.accessToken) {
      return { state: { verify: { busy: false, error: "No se pudo canjear la verificación. Inténtalo de nuevo." } } };
    }
    saveTokens(ex);
    stDel(ST_LEGACY);
    setWizard("ready");
    logEvent("link", "verified", { mode: "phone" });
    return { state: { wizardStep: "ready", verify: null } };
  } catch (e) {
    const codeErr = e && e.code ? String(e.code) : "";
    logEvent("link", "window_error", { code: codeErr, message: clean(e && e.message ? e.message : String(e), 160) });
    if ((codeErr === "unavailable" || codeErr === "forbidden") && proxyToken()) {
      stSet(ST_LEGACY, "1");
      setWizard("done");
      return { state: { wizardStep: "done", verify: null, legacy: true }, toast: "Verificación básica activada" };
    }
    const msg = codeErr === "busy" ? "Ya hay una ventana abierta. Ciérrala e inténtalo de nuevo." : "No se pudo abrir la ventana de verificación. Inténtalo de nuevo.";
    return { state: { verify: { busy: false, error: msg } } };
  }
}

async function activateTv(state, value) {
  const v = state && state.verify && typeof state.verify === "object" ? state.verify : {};
  const inputs = state && state.inputs && typeof state.inputs === "object" ? state.inputs : {};
  const raw = value != null ? value : (inputs.tvCode != null ? inputs.tvCode : "");
  const code = String(raw).replace(/[^0-9]/g, "").slice(0, 6);
  if (!v.linkId || v.mode !== "tv") {
    return { state: { verify: { busy: false, error: "Genera un código nuevo e inténtalo otra vez." } } };
  }
  if (code.length !== 6) {
    return { state: { verify: { ...v, tvError: "Escribe el código de 6 dígitos que muestra la web." } } };
  }
  const id = installId();
  const proof = tvCompleteProof(v.linkId, code);
  const data = await worker("/link/tv-complete", { installId: id, plugin: SCOPE, linkId: v.linkId, activationCode: code, proof });
  if (!data || data.ok !== true || !data.accessToken) {
    logEvent("link", "tv_complete_failed", { code: data && data.code ? String(data.code) : "no_response" });
    return { state: { verify: { ...v, tvError: "Código incorrecto o caducado. Revisa la web e inténtalo de nuevo." }, inputs: { tvCode: "" } } };
  }
  saveTokens(data);
  stDel(ST_LEGACY);
  setWizard("ready");
  logEvent("link", "verified", { mode: "tv" });
  return { state: { wizardStep: "ready", verify: null, inputs: { tvCode: "" } } };
}

function sheetHero() {
  return [
    { type: "Image", url: ART.MARQUEE, aspect: "4:1", fit: "contain", fill: true, alt: "Movie+ Sala de Cine", altEn: "Movie+ Cinema" },
    { type: "Column", padding: { left: 16, right: 16 }, children: [letter("L_FUNCION", { fill: true })] },
    text("Elige tu función · copias verificadas de Movie+ · sin otros portales", "caption", { color: "primary", textAlign: "center", maxLines: 2 }),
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
        type: "Column", gap: 12, align: "center",
        children: [
          { type: "Image", url: ART.CINEMA_HALL, aspect: "16:9", fit: "cover", fill: true, radius: "large", alt: "" },
          iconTile("warning", { w: 48, h: 48 }),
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
        type: "Column", gap: 10, align: "center",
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
    background: "primary",
    onTap: { event: "pick", arg: JSON.stringify({ ...baseCtx, copyId: COPY, quality: "", variant: "" }) },
    children: [{
      type: "Row", gap: 12, align: "center",
      children: [
        iconTile("bolt", { w: 40, h: 40, background: "surface" }),
        { type: "Column", weight: 1, gap: 4, children: [
          text("Automático", "h4", { bold: true }),
          text("Movie+ elige la mejor copia disponible", "caption", { maxLines: 2 }),
        ] },
        icon("play"),
      ],
    }],
  });
  nodes.push({
    type: "Row", gap: 8, align: "center",
    children: [
      { type: "Image", url: ART.CLAPPER, w: 32, h: 32, aspect: "1:1", fit: "contain", alt: "" },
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
      border: { width: 1, color: "primary" },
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
            type: "Column", w: 48, h: 64, align: "center", justify: "center", radius: "medium", background: "primary",
            children: [
              text(String(idx + 1).padStart(2, "0"), "h4", { bold: true }),
              text("BUTACA", "caption", { maxLines: 1 }),
            ],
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
          { type: "Image", url: ART.REEL, w: 40, h: 40, aspect: "1:1", fit: "contain", alt: "" },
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

export async function screen(ctx = {}) {
  await null;
  const { state = {}, route = {} } = ctx && typeof ctx === "object" ? ctx : {};
  const insets = ctx && ctx.insets && typeof ctx.insets === "object" ? ctx.insets : {};
  // Kino manda device en el contexto; kino.device queda como respaldo si el host no lo trae.
  const device = ctx && typeof ctx.device === "string"
    ? ctx.device
    : (typeof kino !== "undefined" && kino && typeof kino.device === "string" ? kino.device : "");
  const ui = {
    top: Number(insets.top) || 0,
    bottom: Number(insets.bottom) || 0,
    tv: device === "tv",
  };
  if (route.name === "detail") return detailView(state, ui);
  if (route.name === "search") return searchView(state, ui);
  if (route.name === "person" && state.person) return personView(state, ui);
  const step = wizardStep();
  if (step === "done") {
    if (!hasLink()) {
      setWizard("part3");
      return wizardView(state, ui, "part3");
    }
    return mainView(state, ui);
  }
  return wizardView(state, ui, step);
}

export async function screenEvent({ name, arg, value, state = {}, route = {}, caps = [] } = {}) {
  await null;
  const hasLifecycle = Array.isArray(caps) && caps.includes("lifecycle");
  if (name === "wizardStart") {
    setWizard("part2");
    return { state: { wizardStep: "part2", verify: null } };
  }
  if (name === "wizardInstall") {
    return { go: { url: { href: LINK_SITE + "/jrle", title: "Instalar JRLE" } } };
  }
  if (name === "wizardJrleDone") {
    setWizard("part2b");
    return { state: { wizardStep: "part2b" } };
  }
  if (name === "wizardBgDone") {
    setWizard("part3");
    return { state: { wizardStep: "part3" } };
  }
  if (name === "wizardFinish") {
    setWizard("done");
    const rows = await home();
    const hero = rows[0] && rows[0].items && rows[0].items[0] ? rows[0].items[0] : null;
    return { state: { wizardStep: "done", rows, hero, loaded: true, verify: null } };
  }
  if (name === "verifyRenew" || name === "verifyStart") {
    return await startVerification(name === "verifyRenew" ? "tv" : (arg === "tv" ? "tv" : "phone"), state);
  }
  if (name === "tvActivate") {
    return await activateTv(state, value);
  }
  if (name === "open") {
    const a = parseRef(route.args || state.openArgs || "{}");
    if (a && a.tmdbId) {
      if (hasLifecycle) {
        return {
          state: {
            detail: null, detailError: "", expanded: false,
            detailLoading: {
              tmdbId: Number(a.tmdbId) || 0,
              kind: a.kind === "series" || a.kind === "tv" ? "series" : "movie",
              season: Number(a.season) || 1,
              title: clean(a.title, 200),
              year: String(a.year || "").slice(0, 4),
              backdrop: clean(a.backdrop, 500),
            },
          },
          route: { push: "detail" },
        };
      }
      const d = await detail(a.tmdbId, a.kind || "movie", a.season || 1);
      return { state: { detail: d, expanded: false }, route: { push: "detail" } };
    }
    const rows = await home();
    const hero = rows[0] && rows[0].items && rows[0].items[0] ? rows[0].items[0] : null;
    return { state: { rows, hero, loaded: true } };
  }
  if (name === "heroPick") {
    const idx = Math.max(0, Number(arg) || 0);
    return { state: { heroIndex: idx } };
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
    if (hasLifecycle) {
      return {
        state: {
          detail: null, detailError: "", expanded: false,
          detailLoading: {
            tmdbId: id,
            kind: a.kind === "series" || a.kind === "tv" ? "series" : "movie",
            season: Number(a.season) || 1,
            title: clean(a.title, 200),
            year: String(a.year || "").slice(0, 4),
            backdrop: clean(a.backdrop, 500),
          },
        },
        route: { push: "detail" },
      };
    }
    const d = await detail(id, a.kind || "movie", a.season || 1);
    return { state: { detail: d, expanded: false }, route: { push: "detail" } };
  }
  if (name === "detailReady" || name === "detailRetry") {
    if (state && state.detail && !state.detailError) return { state: { detail: state.detail, detailLoading: null, detailError: "", expanded: !!state.expanded } };
    const l = state && state.detailLoading && typeof state.detailLoading === "object" ? state.detailLoading : null;
    const id = Number(l && l.tmdbId) || 0;
    if (!id) return { state: { detail: null, detailLoading: null, detailError: "No se pudo cargar la ficha." } };
    try {
      const d = await detail(id, l.kind === "series" ? "series" : "movie", Number(l.season) || 1);
      return { state: { detail: d, detailLoading: null, detailError: "", expanded: false } };
    } catch (_) {
      return { state: { detail: null, detailLoading: l, detailError: "Revisa tu conexión e inténtalo de nuevo." } };
    }
  }
  if (name === "toggleMore") return { state: { expanded: !state.expanded } };
  if (name === "person") {
    const a = parseRef(arg);
    const id = Number(a.id) || 0;
    if (!id) return { toast: "Actor no disponible" };
    const [info, credits] = await Promise.all([
      tmdb("/person/" + id),
      tmdb("/person/" + id + "/combined_credits"),
    ]);
    const seen = {};
    const raw = [];
    const add = (c) => {
      const kind = c.media_type === "tv" ? "series" : c.media_type === "movie" ? "movie" : "";
      const mediaId = Number(c.id) || 0;
      if (!kind || !mediaId) return;
      const key = kind + "-" + mediaId;
      if (seen[key]) return;
      seen[key] = 1;
      raw.push({
        id: mediaId,
        kind,
        title: clean(c.title || c.name, 120),
        year: String((c.release_date || c.first_air_date || "").slice(0, 4)),
        poster: c.poster_path ? IMG + "w342" + c.poster_path : "",
        backdrop: c.backdrop_path ? IMG + "w780" + c.backdrop_path : "",
        rating: Number(c.vote_average) || 0,
        role: clean(c.character || c.job || "", 60),
        popularity: Number(c.popularity) || 0,
      });
    };
    (credits.cast || []).forEach(add);
    (credits.crew || []).forEach(add);
    raw.sort((x, y) => (y.popularity - x.popularity) || (Number(y.year || 0) - Number(x.year || 0)));
    const all = raw.filter((it) => it.title).slice(0, 64);
    const candidates = all.map((it) => ({
      id: it.id, kind: it.kind, title: it.title, year: it.year,
      poster: it.poster, rating: it.rating, role: it.role,
    }));
    const items = (await filterAvailable(candidates)).slice(0, 48);
    const backdrop = (all.find((it) => it.backdrop) || {}).backdrop || "";
    const person = {
      id,
      name: clean(info.name || a.name, 120),
      photo: info.profile_path ? IMG + "w300" + info.profile_path : clean(a.photo, 300),
      knownFor: clean(info.known_for_department, 40),
      birthday: clean(info.birthday, 40),
      place: clean(info.place_of_birth, 100),
      biography: clean(info.biography, 320),
      backdrop,
      items,
    };
    if (!items.length) return { toast: "Sin filmografía disponible para este actor" };
    return { state: { person, personFilter: "todo", personLimit: 18 }, route: { push: "person" } };
  }
  if (name === "personFilter") {
    const f = arg === "movie" || arg === "series" ? arg : "todo";
    return { state: { personFilter: f, personLimit: 18 } };
  }
  if (name === "personMore") {
    const cur = Math.max(12, Math.min(Number(state.personLimit) || 18, 48));
    return { state: { personLimit: Math.min(48, cur + 12) } };
  }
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
    logEvent("copies", data ? "loaded" : "failed", {
      tmdbId: ctx.tmdbId, kind: ctx.kind || "movie", count: copies.length,
      noPlayable: meta.noPlayable, error: meta.error,
    });
    return {
      sheet: {
        title: "Copias Movie+",
        titleEn: "Movie+ copies",
        body: copiesSheet(ctx, copies, meta),
      },
    };
  }
  if (name === "download") {
    const a = parseRef(arg);
    const tmdbId = Number(a.tmdbId) || 0;
    const kind = a.kind === "series" || a.kind === "tv" ? "series" : "movie";
    if (!tmdbId) {
      logEvent("download", "reject", { reason: "missing_tmdb", kind: a.kind || "" });
      return { toast: "Título no disponible" };
    }
    const ref = JSON.stringify(withScope({
      tmdbId, kind, title: a.title || "", year: a.year || "",
      r: a.r || "", durationSec: Number(a.durationSec) || 7200,
    }));
    const title = clean(a.title || "Movie+", 200);
    logEvent("download", "go_native", {
      tmdbId, kind, title, year: a.year || "", hasImdb: !!a.r,
      durationSec: Number(a.durationSec) || 7200, refBytes: ref.length,
    });
    return {
      go: {
        title: { ref, kind, id: "tmdb-" + tmdbId, title },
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
    const playRef = JSON.stringify(ref);
    logEvent("pick", "go_play", {
      tmdbId, kind: ref.kind, copyId: ref.copyId, quality: ref.quality,
      variant: ref.variant, season: ref.season, episode: ref.episode,
      durationSec: ref.durationSec, refBytes: playRef.length,
    });
    return {
      go: {
        play: {
          ref: playRef,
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
