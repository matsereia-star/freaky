/*
 * FREAKY — app
 * ----------------------------------------------------------------------------
 * Duas telas: o acervo (home) e a ficha do filme. Navegação por hash
 * (#filme-<id>) para funcionar até abrindo o index.html direto do disco.
 */
(function () {
  const F = window.FREAKY;
  const $ = (sel, el = document) => el.querySelector(sel);
  const $$ = (sel, el = document) => Array.from(el.querySelectorAll(sel));
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const byId = Object.fromEntries(F.films.map((f) => [f.id, f]));
  const sections = [...F.categories, ...F.moods];
  const sectionById = Object.fromEntries(sections.map((s) => [s.id, s]));

  /* ── Notas ─────────────────────────────────────────────────────────── */

  // Índice Freaky: média das notas disponíveis, todas normalizadas para 0–100.
  function index(film) {
    const r = film.ratings, parts = [];
    if (r.imdb != null) parts.push(r.imdb * 10);
    if (r.rt != null) parts.push(r.rt);
    if (r.mc != null) parts.push(r.mc);
    if (r.lb != null) parts.push(r.lb * 20);
    return Math.round(parts.reduce((a, b) => a + b, 0) / parts.length);
  }
  F.films.forEach((f) => { f.index = index(f); });

  const fmt = (n) => String(n).replace('.', ',');
  const runtime = (m) => (m >= 60 ? `${Math.floor(m / 60)}h${String(m % 60).padStart(2, '0')}` : `${m} min`);
  const meterLabels = { medo: 'Medo', gore: 'Gore', tensao: 'Tensão', bizarro: 'Bizarrice' };

  function filmsIn(id) {
    const list = F.films.filter((f) => f.cats.includes(id));
    return id === 'lancamentos'
      ? list.sort((a, b) => b.year - a.year || b.index - a.index)
      : list.sort((a, b) => b.index - a.index);
  }

  function pips(n) {
    return `<span class="pips" aria-hidden="true">${[1, 2, 3, 4, 5].map((i) => `<i${i <= n ? ' class="on"' : ''}></i>`).join('')}</span>`;
  }

  /* ── Componentes ───────────────────────────────────────────────────── */

  function card(film) {
    return `
      <a class="card mist" href="#filme-${film.id}" data-film="${film.id}">
        <div class="card__poster">
          ${F.poster(film)}
          <div class="card__info">
            <div class="card__top">
              <span class="badge" title="Índice Freaky">${film.index}</span>
              <span class="card__meta">${film.year} · ${runtime(film.runtime)}</span>
            </div>
            <p class="card__tag">${film.tagline}</p>
            <dl class="card__meters">
              ${['medo', 'gore', 'tensao'].map((k) => `<div><dt>${meterLabels[k]}</dt><dd>${pips(film.meters[k])}</dd></div>`).join('')}
            </dl>
            <span class="card__open">Abrir ficha <span aria-hidden="true">→</span></span>
          </div>
        </div>
        <div class="card__caption">
          <span class="card__title">${film.title}</span>
          <span class="card__sub">${film.year} · ${film.director}</span>
        </div>
      </a>`;
  }

  function row(section, films, opts = {}) {
    const kind = opts.kind || (F.moods.includes(section) ? 'Sensação' : 'Categoria');
    return `
      <section class="row" id="${opts.anchor || 'cat-' + section.id}" data-section="${section.id}">
        <header class="row__head mist">
          <div class="row__text">
            <p class="eyebrow"><span>${kind}</span><span class="dot" aria-hidden="true"></span><span>${section.label}</span><span class="row__count">${films.length} filmes</span></p>
            <h2 class="row__title">${section.title}</h2>
            <p class="row__line">${section.line}</p>
          </div>
          <div class="row__nav">
            <button class="arrow" data-dir="-1" aria-label="Ver filmes anteriores de ${section.label}">←</button>
            <button class="arrow" data-dir="1" aria-label="Ver mais filmes de ${section.label}">→</button>
          </div>
        </header>
        <div class="row__track" tabindex="0" aria-label="${section.title}">
          ${films.map(card).join('')}
        </div>
      </section>`;
  }

  /* ── Home ──────────────────────────────────────────────────────────── */

  const byIdOf = (id) => byId[id];

  function home() {
    const total = F.films.length;
    return `
      <section class="hero" id="topo">
        <canvas class="fog" data-fog="hero"></canvas>
        <div class="hero__glow" aria-hidden="true"></div>
        <div class="wrap hero__inner">
          <div class="hero__text">
          <p class="eyebrow hero__eyebrow rise" style="--d:.1s"><span>Curadoria de horror</span><span class="dot" aria-hidden="true"></span><span>Só o que presta</span></p>
          <h1 class="hero__title rise" style="--d:.25s">A gente assistiu a todas as porcarias. <em>Você fica só com os pesadelos bons.</em></h1>
          <p class="hero__lead rise" style="--d:.45s">O Freaky é um acervo de terror escolhido a dedo e, quando necessário, a machado. Nada de sequência caça-níquel, susto de gato pulando da janela ou fantasma de computação gráfica barata. Só os filmes que valem cada noite mal dormida.</p>
          <div class="hero__actions rise" style="--d:.6s">
            <a class="btn btn--blood" href="#acervo">Entrar no acervo</a>
            <button class="btn btn--ghost" data-action="random">Me surpreenda <span class="btn__hint">(por sua conta e risco)</span></button>
          </div>
          <dl class="hero__stats rise" style="--d:.75s">
            <div><dt>Filmes que sobreviveram à triagem</dt><dd>${total}</dd></div>
            <div><dt>Continuações desnecessárias</dt><dd>0</dd></div>
            <div><dt>Noites em claro garantidas</dt><dd>∞</dd></div>
          </dl>
          <p class="hero__fine rise" style="--d:.9s">Termos de uso: o Freaky não se responsabiliza por luzes acesas, portas trancadas duas vezes ou pela sensação de que tem alguém atrás de você. (Tem.)</p>
          </div>
          <div class="hero__stack" aria-label="Sessão da meia-noite">
            ${F.featured.map(byIdOf).map((f, i) => `
              <a class="stack__item stack__item--${i} rise" href="#filme-${f.id}" style="--d:${0.55 + i * 0.18}s" aria-label="${f.title}">
                <span class="stack__card">${F.poster(f)}</span>
              </a>`).join('')}
            <p class="stack__label rise" style="--d:1.1s"><span class="dot" aria-hidden="true"></span>Sessão da meia-noite</p>
          </div>
        </div>
      </section>

      <nav class="tabs" aria-label="Categorias">
        <div class="tabs__track">
          ${F.categories.map((c) => `<a class="tab" href="#cat-${c.id}" data-tab="${c.id}">${c.label}</a>`).join('')}
          <span class="tabs__sep" aria-hidden="true"></span>
          <a class="tab tab--mood" href="#sensacoes" data-tab="sensacoes">Por sensação</a>
        </div>
      </nav>

      <div id="acervo" class="catalog">
        ${F.categories.map((c) => row(c, filmsIn(c.id))).join('')}
      </div>

      <section class="moods" id="sensacoes"><div class="wrap">
        <header class="moods__head mist">
          <p class="eyebrow"><span>Por sensação</span></p>
          <h2 class="moods__title">Como você quer <em>sofrer</em> hoje?</h2>
          <p class="moods__lead">Escolha pelo que você quer sentir. A gente não julga. Muito.</p>
        </header>
        <div class="moods__grid">
          ${F.moods.map((m, i) => `
            <a class="mood mist" href="#cat-${m.id}" style="--i:${i}">
              <span class="mood__label">${m.label}</span>
              <span class="mood__title">${m.title}</span>
              <span class="mood__line">${m.line}</span>
              <span class="mood__count">${filmsIn(m.id).length} filmes <span aria-hidden="true">↓</span></span>
            </a>`).join('')}
        </div>
      </div></section>

      <div class="catalog">
        ${F.moods.map((m) => row(m, filmsIn(m.id))).join('')}
      </div>`;
  }

  /* ── Ficha do filme ────────────────────────────────────────────────── */

  function related(film) {
    const score = (f) => f.cats.filter((c) => film.cats.includes(c)).length;
    return F.films
      .filter((f) => f.id !== film.id && score(f) > 0)
      .sort((a, b) => score(b) - score(a) || b.index - a.index)
      .slice(0, 10);
  }

  function ratingRow(label, value, max, display) {
    const pct = value == null ? 0 : Math.round((value / max) * 100);
    return `
      <li class="rating">
        <span class="rating__label">${label}</span>
        <span class="rating__bar" aria-hidden="true"><i style="--w:${pct}%"></i></span>
        <span class="rating__value">${value == null ? '<span class="na">sem nota</span>' : display}</span>
      </li>`;
  }

  function trailerBlock(film) {
    const q = encodeURIComponent(`${film.original} ${film.year} trailer`);
    const search = `https://www.youtube.com/results?search_query=${q}`;
    const inner = `
      ${F.backdrop(film)}
      <span class="trailer__play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor"/></svg></span>
      <span class="trailer__label"><strong>Assistir trailer</strong><span>${film.trailer ? 'Reproduz aqui mesmo' : 'Abre no YouTube'}</span></span>`;
    return film.trailer
      ? `<button class="trailer" data-trailer="${film.trailer}">${inner}</button>`
      : `<a class="trailer" href="${search}" target="_blank" rel="noopener">${inner}</a>`;
  }

  function detail(film) {
    const cats = film.cats.map((c) => sectionById[c]).filter(Boolean);
    const rel = related(film);
    const r = film.ratings;
    return `
      <article class="film" style="--c0:${film.art.c[0]};--c1:${film.art.c[1]}">
        <section class="film__hero">
          <div class="film__backdrop">${F.backdrop(film)}</div>
          <canvas class="fog" data-fog="film"></canvas>
          <div class="film__shade" aria-hidden="true"></div>
          <div class="wrap film__heroInner">
            <a class="back rise" href="#acervo" data-back style="--d:.05s"><span aria-hidden="true">←</span> Voltar ao acervo</a>
            <div class="film__headline">
              <div class="film__titles">
                <p class="eyebrow rise" style="--d:.15s">${cats.map((c) => `<a href="#cat-${c.id}">${c.label}</a>`).join('<span class="dot" aria-hidden="true"></span>')}</p>
                <h1 class="film__title rise" style="--d:.25s">${film.title}</h1>
                <p class="film__meta rise" style="--d:.35s">
                  ${film.original !== film.title ? `<span class="film__original">${film.original}</span>` : ''}
                  <span>${film.year}</span><span>${runtime(film.runtime)}</span><span>${film.country}</span><span>Dir. ${film.director}</span>
                </p>
                <p class="film__tagline rise" style="--d:.45s">“${film.tagline}”</p>
                <div class="film__actions rise" style="--d:.55s">
                  <a class="btn btn--blood" href="#trailer">Assistir trailer</a>
                  <span class="btn btn--ghost btn--soon" aria-disabled="true">Sessão em breve</span>
                </div>
              </div>
              <div class="film__posterWrap rise" style="--d:.35s">
                <div class="film__poster">${F.poster(film)}</div>
                <div class="film__index" title="Média das notas abaixo, de 0 a 100">
                  <span class="film__indexNum">${film.index}</span>
                  <span class="film__indexLabel">Índice<br>Freaky</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section class="wrap film__body">
          <div class="film__main">
            <div class="block mist">
              <h2 class="block__title">Sinopse</h2>
              <p class="film__synopsis">${film.synopsis}</p>
            </div>
            <blockquote class="verdict mist">
              <span class="verdict__label">O veredito do Freaky</span>
              <p>${film.verdict}</p>
            </blockquote>
            <div class="block mist">
              <h2 class="block__title">Medidor de estrago</h2>
              <dl class="meters">
                ${Object.keys(meterLabels).map((k) => `
                  <div class="meter">
                    <dt>${meterLabels[k]}</dt>
                    <dd><span class="meter__bar" aria-hidden="true">${[1, 2, 3, 4, 5].map((i) => `<i${i <= film.meters[k] ? ' class="on"' : ''}></i>`).join('')}</span><span class="meter__num">${film.meters[k]}/5</span></dd>
                  </div>`).join('')}
              </dl>
            </div>
            <div class="block mist" id="trailer">
              <h2 class="block__title">Trailer</h2>
              <div class="trailer__frame">${trailerBlock(film)}</div>
            </div>
          </div>

          <aside class="film__side">
            <div class="block mist">
              <h2 class="block__title">Notas pelo mundo</h2>
              <ul class="ratings">
                ${ratingRow('IMDb', r.imdb, 10, `${fmt(r.imdb)}<small>/10</small>`)}
                ${ratingRow('Rotten Tomatoes', r.rt, 100, `${r.rt}<small>%</small>`)}
                ${ratingRow('Metacritic', r.mc, 100, `${r.mc}<small>/100</small>`)}
                ${ratingRow('Letterboxd', r.lb, 5, `${fmt(r.lb)}<small>/5</small>`)}
              </ul>
              <p class="note">Notas aproximadas. Em breve, atualizadas automaticamente.</p>
            </div>
            <div class="block mist">
              <h2 class="block__title">Ficha técnica</h2>
              <dl class="facts">
                <div><dt>Direção</dt><dd>${film.director}</dd></div>
                <div><dt>Elenco</dt><dd>${film.cast.join(', ')}</dd></div>
                <div><dt>Ano</dt><dd>${film.year}</dd></div>
                <div><dt>Duração</dt><dd>${film.runtime} min</dd></div>
                <div><dt>País</dt><dd>${film.country}</dd></div>
                <div><dt>Título original</dt><dd>${film.original}</dd></div>
              </dl>
            </div>
            <div class="soon mist">
              <span class="soon__label">Onde assistir</span>
              <p>Em breve, aqui mesmo no Freaky. Até lá, vá treinando o grito.</p>
            </div>
          </aside>
        </section>

        ${rel.length ? `<div class="catalog catalog--related">${row({ id: 'rel', label: 'Recomendados', title: 'Se você sobreviveu a esse…', line: 'Filmes que dividem a mesma vibe. Ou o mesmo trauma.' }, rel, { kind: 'Próxima sessão', anchor: 'relacionados' })}</div>` : ''}
      </article>`;
  }

  /* ── Névoa: revelação ao rolar ─────────────────────────────────────── */

  let revealer = null;
  function observeMist(root) {
    const els = $$('.mist', root);
    if (reduced || !('IntersectionObserver' in window)) { els.forEach((el) => el.classList.add('is-in')); return; }
    if (!revealer) {
      revealer = new IntersectionObserver((entries) => {
        let n = 0;
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.style.setProperty('--d', `${Math.min(n++, 8) * 70}ms`);
          e.target.classList.add('is-in');
          revealer.unobserve(e.target);
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -4% 0px' });
    }
    els.forEach((el) => revealer.observe(el));
  }

  function startFog(root) {
    $$('canvas[data-fog]', root).forEach((c) => {
      const film = c.dataset.fog === 'film';
      new F.Fog(c, film ? { count: 18, alpha: 0.06, blood: 0.35 } : { count: 28, alpha: 0.075, blood: 0.22 });
    });
  }

  /* ── Carrosséis ────────────────────────────────────────────────────── */

  function wireRows(root) {
    $$('.row', root).forEach((rowEl) => {
      const track = $('.row__track', rowEl);
      const [prev, next] = $$('.arrow', rowEl);
      const update = () => {
        prev.disabled = track.scrollLeft < 8;
        next.disabled = track.scrollLeft + track.clientWidth > track.scrollWidth - 8;
      };
      $$('.arrow', rowEl).forEach((b) => b.addEventListener('click', () => {
        track.scrollBy({ left: Number(b.dataset.dir) * track.clientWidth * 0.82, behavior: reduced ? 'auto' : 'smooth' });
      }));
      track.addEventListener('scroll', update, { passive: true });
      update();
    });
  }

  // Destaca a aba da categoria que está na tela.
  let spy = null;
  function wireTabs(root) {
    const tabs = $$('.tab', root);
    if (!tabs.length || !('IntersectionObserver' in window)) return;
    if (spy) spy.disconnect();
    const setActive = (id) => tabs.forEach((t) => {
      const on = t.dataset.tab === id || (id && F.moods.some((m) => m.id === id) && t.dataset.tab === 'sensacoes');
      t.classList.toggle('is-active', on);
      if (on) t.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    });
    spy = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.dataset.section || e.target.id); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    $$('.row, #sensacoes', root).forEach((s) => spy.observe(s));
  }

  /* ── Busca ─────────────────────────────────────────────────────────── */

  const norm = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  function openSearch() {
    const dlg = $('#search');
    dlg.hidden = false;
    document.body.classList.add('is-locked');
    requestAnimationFrame(() => dlg.classList.add('is-open'));
    const input = $('#search-input');
    input.value = '';
    renderResults('');
    setTimeout(() => input.focus(), 30);
  }
  function closeSearch() {
    const dlg = $('#search');
    dlg.classList.remove('is-open');
    document.body.classList.remove('is-locked');
    setTimeout(() => { dlg.hidden = true; }, reduced ? 0 : 300);
  }
  function renderResults(q) {
    const out = $('#search-results');
    const nq = norm(q.trim());
    const list = nq
      ? F.films.filter((f) => norm([f.title, f.original, f.director, f.cast.join(' '), f.year].join(' ')).includes(nq))
      : F.films.slice().sort((a, b) => b.index - a.index).slice(0, 8);
    $('#search-hint').textContent = nq
      ? (list.length ? `${list.length} ${list.length === 1 ? 'resultado' : 'resultados'}` : 'Nada por aqui. Nem um grito.')
      : 'Os mais bem avaliados do acervo';
    out.innerHTML = list.map((f) => `
      <a class="result" href="#filme-${f.id}">
        <span class="result__poster">${F.poster(f)}</span>
        <span class="result__text"><strong>${f.title}</strong><span>${f.year} · ${f.director}</span></span>
        <span class="badge">${f.index}</span>
      </a>`).join('');
  }

  /* ── Roteamento ────────────────────────────────────────────────────── */

  const view = $('#view');
  let current = null;
  let homeScroll = 0;

  function render(route) {
    if (route.type === 'film') {
      const film = byId[route.id];
      view.innerHTML = detail(film);
      document.title = `${film.title} · Freaky`;
      if (F.tmdb) {
        F.tmdb.trailer(film).then((id) => {
          const frame = $('.trailer__frame');
          if (id && frame && current && current.id === film.id && !$('.trailer__iframe', frame)) frame.innerHTML = trailerBlock(film);
        });
      }
      window.scrollTo(0, 0);
    } else {
      view.innerHTML = home();
      document.title = 'Freaky';
    }
    startFog(view);
    wireRows(view);
    wireTabs(view);
    observeMist(view);
    current = route;
  }

  function parse() {
    const h = decodeURIComponent(location.hash.slice(1));
    if (h.startsWith('filme-') && byId[h.slice(6)]) return { type: 'film', id: h.slice(6) };
    return { type: 'home', anchor: h };
  }

  function scrollToAnchor(anchor, smooth) {
    const el = anchor && document.getElementById(anchor);
    if (!el) return false;
    const top = el.getBoundingClientRect().top + window.scrollY - (anchor === 'topo' ? 0 : 120);
    window.scrollTo({ top, behavior: smooth && !reduced ? 'smooth' : 'auto' });
    return true;
  }

  function navigate() {
    const route = parse();
    const sameView = current && current.type === route.type && (route.type === 'home' || current.id === route.id);
    if (sameView) {
      if (route.type === 'home') scrollToAnchor(route.anchor, true);
      return;
    }
    if (current && current.type === 'home') homeScroll = window.scrollY;
    const swap = () => {
      render(route);
      if (route.type === 'home') {
        if (!scrollToAnchor(route.anchor, false)) window.scrollTo(0, homeScroll);
      }
      view.classList.remove('is-leaving');
    };
    if (!current || reduced) return swap();
    view.classList.add('is-leaving');
    setTimeout(swap, 380);
  }

  /* ── Eventos globais ───────────────────────────────────────────────── */

  function random() {
    const pick = F.films[Math.floor(Math.random() * F.films.length)];
    location.hash = `filme-${pick.id}`;
  }

  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-action], [data-trailer], .result, #search [data-close]');
    if (!t) return;
    if (t.dataset.action === 'random') { e.preventDefault(); closeSearch(); random(); }
    if (t.dataset.action === 'search') { e.preventDefault(); openSearch(); }
    if (t.matches('.result') || t.matches('[data-close]')) closeSearch();
    if (t.dataset.trailer) {
      e.preventDefault();
      t.outerHTML = `<iframe class="trailer__iframe" src="https://www.youtube-nocookie.com/embed/${t.dataset.trailer}?autoplay=1&rel=0" title="Trailer" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
    }
  });

  // Âncoras internas da ficha (ex.: #trailer) rolam sem trocar de tela.
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href="#trailer"]');
    if (!a) return;
    e.preventDefault();
    scrollToAnchor('trailer', true);
  });

  document.addEventListener('keydown', (e) => {
    const open = !$('#search').hidden;
    if (e.key === 'Escape' && open) closeSearch();
    if (e.key === '/' && !open && !/input|textarea/i.test(document.activeElement.tagName)) { e.preventDefault(); openSearch(); }
  });

  $('#search-input').addEventListener('input', (e) => renderResults(e.target.value));

  const header = $('.header');
  const onScroll = () => header.classList.toggle('is-solid', window.scrollY > 40);
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('hashchange', navigate);

  /* ── Abertura: o logo surge da névoa ───────────────────────────────── */

  function intro() {
    const veil = $('#veil');
    let seen = false;
    try { seen = sessionStorage.getItem('freaky:intro') === '1'; } catch (_) { /* sem storage, sem problema */ }
    if (reduced || seen) { veil.remove(); document.documentElement.classList.add('is-ready'); return; }
    try { sessionStorage.setItem('freaky:intro', '1'); } catch (_) { /* idem */ }
    new F.Fog($('canvas', veil), { count: 22, alpha: 0.1, blood: 0.3, speed: 2.2 });
    const done = () => {
      if (veil.classList.contains('is-gone')) return;
      veil.classList.add('is-gone');
      document.documentElement.classList.add('is-ready');
      setTimeout(() => veil.remove(), 1200);
    };
    veil.addEventListener('click', done);
    setTimeout(done, 1900);
  }

  document.documentElement.classList.add('js-mist');
  navigate();
  onScroll();
  intro();
})();
