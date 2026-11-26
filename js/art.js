/*
 * FREAKY — arte gerada
 * ----------------------------------------------------------------------------
 * Enquanto não temos pôsteres oficiais (licenciados via API), cada filme ganha
 * um cartaz tipográfico com um motivo abstrato desenhado em SVG. As cores e o
 * motivo vêm de `film.art` em data.js. Se `film.poster` existir, ele vence.
 */
(function () {
  const F = window.FREAKY;

  // Hash + PRNG determinísticos: o mesmo filme gera sempre a mesma arte.
  function hash(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function rng(seed) {
    let s = seed || 1;
    return function () { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t ^= t + Math.imul(t ^ (t >>> 7), 61 | t); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  const r2 = (n) => Math.round(n * 10) / 10;

  // Cada motivo desenha num viewBox 200×300, centrado em (100, 125).
  const S = 'fill="none" stroke="currentColor" vector-effect="non-scaling-stroke"';
  const motifs = {
    moon: () => `
      <circle cx="100" cy="118" r="54" fill="currentColor" opacity=".9"/>
      <circle cx="122" cy="104" r="50" fill="var(--c0)"/>
      <circle cx="100" cy="118" r="74" ${S} opacity=".25"/>`,
    eye: () => `
      <path d="M30 125 Q100 55 170 125 Q100 195 30 125Z" ${S} stroke-width="1.4"/>
      <circle cx="100" cy="125" r="27" ${S} stroke-width="1.2"/>
      <circle cx="100" cy="125" r="11" fill="currentColor"/>
      <path d="M100 152 L100 196" ${S} stroke-width="1" opacity=".55" stroke-dasharray="2 5"/>`,
    door: () => `
      <rect x="62" y="48" width="76" height="156" ${S} stroke-width="1.2"/>
      <rect x="62" y="48" width="9" height="156" fill="currentColor" opacity=".9"/>
      <path d="M62 204 L18 280 L71 280 L71 204Z" fill="currentColor" opacity=".18"/>
      <circle cx="126" cy="130" r="3" fill="currentColor"/>`,
    slash: () => `
      <path d="M44 210 L162 40" ${S} stroke-width="2.4"/>
      <path d="M58 214 L170 52" ${S} stroke-width=".8" opacity=".4"/>
      <circle cx="80" cy="222" r="3" fill="currentColor"/>
      <circle cx="92" cy="238" r="2" fill="currentColor" opacity=".7"/>
      <circle cx="74" cy="252" r="1.5" fill="currentColor" opacity=".5"/>`,
    ring: () => [0, 1, 2, 3, 4].map((i) => `<circle cx="100" cy="125" r="${22 + i * 15}" ${S} stroke-width="${i === 0 ? 2 : 1}" opacity="${1 - i * 0.18}"/>`).join('') + '<circle cx="100" cy="125" r="6" fill="currentColor"/>',
    circle: () => `
      <circle cx="100" cy="128" r="66" ${S} stroke-width="2.2" stroke-dasharray="1 7" stroke-linecap="round"/>
      <circle cx="100" cy="128" r="58" ${S} stroke-width=".7" opacity=".5"/>
      <circle cx="100" cy="128" r="4" fill="currentColor"/>`,
    triangle: () => `
      <path d="M100 210 L32 72 L168 72Z" ${S} stroke-width="1.3"/>
      <circle cx="100" cy="118" r="24" ${S} stroke-width="1"/>
      <path d="M100 40 L100 72 M100 210 L100 248" ${S} stroke-width=".8" opacity=".5"/>`,
    cross: () => `
      <path d="M48 60 L152 196 M152 60 L48 196" ${S} stroke-width="2.2"/>
      <path d="M40 60 L160 60 M40 196 L160 196" ${S} stroke-width=".7" opacity=".35"/>`,
    waves: () => Array.from({ length: 9 }, (_, i) => {
      const y = 70 + i * 16, a = 6 + (i % 3) * 3;
      return `<path d="M10 ${y} Q55 ${y - a} 100 ${y} T190 ${y}" ${S} stroke-width="${i === 4 ? 1.8 : 0.9}" opacity="${1 - Math.abs(4 - i) * 0.18}"/>`;
    }).join(''),
    spiral: () => {
      let d = '';
      for (let t = 0; t < 26; t += 0.15) { const rr = 2 + t * 2.9; d += `${d ? 'L' : 'M'}${r2(100 + Math.cos(t) * rr)} ${r2(125 + Math.sin(t) * rr)} `; }
      return `<path d="${d}" ${S} stroke-width="1.1"/>`;
    },
    drop: () => `
      <path d="M100 42 C100 42 52 118 52 150 A48 48 0 0 0 148 150 C148 118 100 42 100 42Z" fill="currentColor" opacity=".92"/>
      <path d="M78 150 A22 22 0 0 0 96 172" fill="none" stroke="var(--c0)" stroke-width="3" stroke-linecap="round" opacity=".5"/>`,
    house: () => `
      <path d="M46 200 L46 112 L100 66 L154 112 L154 200Z" ${S} stroke-width="1.3"/>
      <rect x="88" y="120" width="24" height="30" fill="currentColor" opacity=".95"/>
      <path d="M46 200 L154 200" ${S} stroke-width="2"/>
      <path d="M100 66 L100 30" ${S} stroke-width=".8" opacity=".4"/>`,
    rays: () => {
      let out = '<circle cx="100" cy="190" r="34" fill="currentColor" opacity=".95"/>';
      for (let i = 0; i < 17; i++) { const a = Math.PI + (i / 16) * Math.PI; out += `<path d="M${r2(100 + Math.cos(a) * 46)} ${r2(190 + Math.sin(a) * 46)} L${r2(100 + Math.cos(a) * 150)} ${r2(190 + Math.sin(a) * 150)}" ${S} stroke-width=".8" opacity="${i % 2 ? 0.35 : 0.8}"/>`; }
      return out + '<path d="M0 190 L200 190" stroke="var(--c0)" stroke-width="80" transform="translate(0 40)"/>';
    },
    tree: (rand) => {
      let out = '';
      (function branch(x, y, ang, len, w, depth) {
        const x2 = x + Math.cos(ang) * len, y2 = y + Math.sin(ang) * len;
        out += `<path d="M${r2(x)} ${r2(y)} L${r2(x2)} ${r2(y2)}" ${S} stroke-width="${r2(w)}"/>`;
        if (depth > 0) { branch(x2, y2, ang - 0.35 - rand() * 0.35, len * 0.72, w * 0.68, depth - 1); branch(x2, y2, ang + 0.3 + rand() * 0.35, len * 0.7, w * 0.68, depth - 1); }
      })(100, 236, -Math.PI / 2, 48, 3, 7);
      return out;
    },
    dots: (rand) => {
      let out = '';
      for (let y = 40; y < 230; y += 12) for (let x = 16; x < 190; x += 12) { const o = rand(); if (o > 0.35) out += `<circle cx="${x + r2((rand() - 0.5) * 4)}" cy="${y}" r="${o > 0.93 ? 2.6 : 1}" fill="currentColor" opacity="${r2(o * 0.8)}"/>`; }
      return out;
    },
    grid: (rand, uid) => {
      let out = '';
      for (let i = -6; i <= 6; i++) { out += `<path d="M${100 + i * 22 - 120} 250 L${100 + i * 22 + 120} 10" ${S} stroke-width=".8" opacity=".55"/><path d="M${100 + i * 22 + 120} 250 L${100 + i * 22 - 120} 10" ${S} stroke-width=".8" opacity=".55"/>`; }
      return `<clipPath id="g-${uid}"><rect x="30" y="50" width="140" height="160"/></clipPath><g clip-path="url(#g-${uid})">${out}</g><rect x="30" y="50" width="140" height="160" ${S} stroke-width="1.4"/>`;
    },
    claw: () => [0, 1, 2, 3].map((i) => `<path d="M${54 + i * 22} 52 Q${44 + i * 22} 130 ${70 + i * 22} 214" ${S} stroke-width="${2.4 - i * 0.3}" stroke-linecap="round"/>`).join(''),
    egg: () => `
      <ellipse cx="100" cy="128" rx="48" ry="64" fill="currentColor" opacity=".9"/>
      <path d="M70 92 L86 104 L80 116 L98 126 L92 140" fill="none" stroke="var(--c0)" stroke-width="2.2" stroke-linejoin="round"/>
      <ellipse cx="100" cy="196" rx="70" ry="8" fill="currentColor" opacity=".15"/>`,
    stairs: () => {
      let d = 'M30 230';
      for (let i = 0; i < 7; i++) d += ` L${30 + i * 20} ${230 - i * 24} L${50 + i * 20} ${230 - i * 24}`;
      return `<path d="${d}" ${S} stroke-width="1.3"/><path d="M60 196 C70 120 92 90 118 74 L122 80 C100 98 84 128 76 198Z" fill="currentColor" opacity=".9"/>`;
    },
    window: () => `
      <rect x="64" y="70" width="72" height="96" fill="currentColor" opacity=".95"/>
      <path d="M100 70 L100 166 M64 118 L136 118" stroke="var(--c0)" stroke-width="5"/>
      <path d="M64 166 L20 270 L180 270 L136 166Z" fill="currentColor" opacity=".12"/>`,
    mask: () => `
      <ellipse cx="100" cy="122" rx="46" ry="66" ${S} stroke-width="1.4"/>
      <ellipse cx="82" cy="110" rx="9" ry="14" fill="currentColor"/>
      <ellipse cx="118" cy="110" rx="9" ry="14" fill="currentColor"/>
      <path d="M92 158 Q100 164 108 158" ${S} stroke-width="1.2"/>`,
    lines: () => {
      let out = '';
      for (let i = -5; i <= 5; i++) out += `<path d="M100 96 L${100 + i * 34} 260" ${S} stroke-width="${i === 0 ? 1.4 : 0.8}" opacity="${1 - Math.abs(i) * 0.12}"/>`;
      for (let j = 0; j < 7; j++) { const y = 110 + Math.pow(j, 1.7) * 9; out += `<path d="M${100 - (y - 96) * 1.1} ${r2(y)} L${100 + (y - 96) * 1.1} ${r2(y)}" ${S} stroke-width=".6" opacity=".35"/>`; }
      return out + '<circle cx="100" cy="96" r="4" fill="currentColor"/>';
    },
    flower: () => {
      let out = '';
      for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; out += `<ellipse cx="${r2(100 + Math.cos(a) * 38)}" cy="${r2(125 + Math.sin(a) * 38)}" rx="30" ry="11" transform="rotate(${r2((a * 180) / Math.PI)} ${r2(100 + Math.cos(a) * 38)} ${r2(125 + Math.sin(a) * 38)})" ${S} stroke-width="1"/>`; }
      return out + '<circle cx="100" cy="125" r="13" fill="currentColor"/>';
    },
    teeth: () => {
      let top = 'M24 112', bot = 'M24 140';
      for (let i = 0; i < 8; i++) { top += ` L${34 + i * 19} 136 L${43 + i * 19} 112`; bot += ` L${34 + i * 19} 116 L${43 + i * 19} 140`; }
      return `<path d="${top}" ${S} stroke-width="1.6" stroke-linejoin="round"/><path d="${bot}" ${S} stroke-width="1.6" stroke-linejoin="round" opacity=".6"/>`;
    },
    knot: (rand) => {
      let out = '';
      for (let i = 0; i < 9; i++) {
        const p = () => `${r2(40 + rand() * 120)} ${r2(55 + rand() * 140)}`;
        out += `<path d="M${p()} C${p()} ${p()} ${p()}" ${S} stroke-width="${r2(0.6 + rand())}" opacity="${r2(0.4 + rand() * 0.6)}"/>`;
      }
      return out;
    }
  };

  let uidCounter = 0;
  function svg(film, viewBox) {
    const m = motifs[film.art.motif] || motifs.ring;
    return `<svg class="art__motif" viewBox="${viewBox || '0 0 200 300'}" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${m(rng(hash(film.id)), ++uidCounter)}</svg>`;
  }

  function vars(film) {
    return `--c0:${film.art.c[0]};--c1:${film.art.c[1]}`;
  }

  // Cartaz 2:3
  F.poster = function (film) {
    if (film.poster) {
      return `<div class="art art--img" data-film="${film.id}"><img src="${film.poster}" alt="" loading="lazy"></div>`;
    }
    const variant = hash(film.id) % 2 ? 'top' : 'bottom';
    return `
      <div class="art art--${variant}" data-film="${film.id}" style="${vars(film)}" aria-hidden="true">
        <div class="art__bg"></div>
        ${svg(film)}
        <div class="art__grain"></div>
        <div class="art__type">
          <span class="art__year">${film.year}</span>
          <span class="art__title">${film.title}</span>
          <span class="art__dir">${film.director}</span>
        </div>
      </div>`;
  };

  // Fundo largo para a ficha do filme
  F.backdrop = function (film) {
    if (film.backdrop) {
      return `<div class="art art--wide art--img" data-film="${film.id}"><img src="${film.backdrop}" alt=""></div>`;
    }
    return `
      <div class="art art--wide" data-film="${film.id}" style="${vars(film)}" aria-hidden="true">
        <div class="art__bg"></div>
        ${svg(film, '-150 0 350 300')}
        <div class="art__grain"></div>
      </div>`;
  };
})();
