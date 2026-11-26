/*
 * FREAKY — TMDB
 * ----------------------------------------------------------------------------
 * Troca as artes geradas por pôsteres e fundos oficiais e acha o trailer.
 *  1. Ao abrir o site: busca cada filme (título original + ano) e preenche
 *     film.poster / film.backdrop / film.tmdbId. Os cartazes são trocados no lugar,
 *     sem recarregar a tela.
 *  2. Ao abrir a ficha: busca os vídeos e preenche film.trailer (YouTube).
 * Resultados ficam em localStorage (30 dias) para não repetir chamadas.
 * Sem token em js/config.js, ou se a API falhar, nada muda: a arte gerada continua.
 * Filmes com `poster`, `backdrop` ou `trailer` já escritos em data.js não são sobrescritos.
 */
(function () {
  const F = window.FREAKY;
  const token = ((window.FREAKY_CONFIG || {}).tmdbToken || '').trim();
  if (!token) return;

  const API = 'https://api.themoviedb.org/3';
  const IMG = 'https://image.tmdb.org/t/p';
  const KEY = 'freaky:tmdb:v1';
  const TTL = 30 * 24 * 3600 * 1000;
  const isV4 = token.length > 40;

  let cache = {};
  try { cache = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (_) { cache = {}; }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(cache)); } catch (_) { /* cheio ou bloqueado */ } };
  const fresh = (e) => e && Date.now() - e.at < TTL;

  function get(path, params) {
    const q = new URLSearchParams(params);
    const headers = { accept: 'application/json' };
    if (isV4) headers.Authorization = `Bearer ${token}`; else q.set('api_key', token);
    return fetch(`${API}${path}?${q}`, { headers }).then((r) => {
      if (!r.ok) throw new Error(`TMDB ${r.status}`);
      return r.json();
    });
  }

  const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]/g, '');

  function pick(results, film) {
    const want = norm(film.original);
    const byYear = (r) => r.release_date && Math.abs(+r.release_date.slice(0, 4) - film.year) <= 1;
    const pool = results.filter(byYear);
    return pool.find((r) => norm(r.original_title) === want)
      || pool.find((r) => norm(r.title) === want)
      || pool[0] || null;
  }

  function apply(film, e) {
    if (!e) return false;
    let changed = false;
    if (e.id) film.tmdbId = e.id;
    if (e.poster && !film.poster) { film.poster = `${IMG}/w500${e.poster}`; changed = true; }
    if (e.backdrop && !film.backdrop) { film.backdrop = `${IMG}/w1280${e.backdrop}`; changed = true; }
    if (e.trailer && !film.trailer) { film.trailer = e.trailer; changed = true; }
    return changed;
  }

  // Troca o markup dos cartazes deste filme que já estão na página.
  function refresh(film) {
    document.querySelectorAll(`.art[data-film="${film.id}"]`).forEach((el) => {
      const html = el.classList.contains('art--wide') ? F.backdrop(film) : F.poster(film);
      const t = document.createElement('div');
      t.innerHTML = html.trim();
      el.replaceWith(t.firstElementChild);
    });
  }

  function lookup(film) {
    const c = cache[film.id];
    if (fresh(c)) { if (apply(film, c)) refresh(film); return Promise.resolve(); }
    const search = (lang) => get('/search/movie', { query: film.original, year: film.year, language: lang, include_adult: 'false' });
    return search('pt-BR')
      .then((d) => pick(d.results || [], film) || search('en-US').then((d2) => pick(d2.results || [], film)))
      .then((m) => {
        const e = { at: Date.now(), id: m ? m.id : null, poster: m && m.poster_path, backdrop: m && m.backdrop_path };
        cache[film.id] = Object.assign(cache[film.id] || {}, e);
        save();
        if (apply(film, e)) refresh(film);
      })
      .catch(() => { /* sem rede ou limite: segue com a arte gerada */ });
  }

  // Trailer: prefere pt-BR, depois inglês; só "Trailer" do YouTube.
  function trailer(film) {
    if (film.trailer) return Promise.resolve(film.trailer);
    const c = cache[film.id];
    if (c && fresh(c) && c.trailerDone) { apply(film, c); return Promise.resolve(film.trailer || null); }
    const go = (id) => get(`/movie/${id}/videos`, { language: 'pt-BR', include_video_language: 'pt,en,null' }).then((d) => {
      const vids = (d.results || []).filter((v) => v.site === 'YouTube');
      const best = (k) => vids.find((v) => v.type === 'Trailer' && v.official && v.iso_639_1 === k)
        || vids.find((v) => v.type === 'Trailer' && v.iso_639_1 === k);
      const v = best('pt') || best('en') || vids.find((x) => x.type === 'Trailer') || null;
      const e = cache[film.id] = Object.assign(cache[film.id] || { at: Date.now() }, { trailer: v ? v.key : null, trailerDone: true });
      save();
      apply(film, e);
      return film.trailer || null;
    });
    const ready = film.tmdbId ? Promise.resolve() : lookup(film);
    return ready.then(() => (film.tmdbId ? go(film.tmdbId) : null)).catch(() => null);
  }

  F.tmdb = { trailer, lookup };

  // Preenche o acervo todo com poucas chamadas simultâneas (o TMDB tolera bem, mas sem exagero).
  function warm() {
    const queue = F.films.slice();
    const worker = () => {
      const f = queue.shift();
      return f ? lookup(f).then(worker) : null;
    };
    for (let i = 0; i < 4; i++) worker();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', warm); else warm();
})();
