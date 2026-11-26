/*
 * FREAKY — film grain
 * ----------------------------------------------------------------------------
 * Camada fixa sobre o site inteiro (pointer-events: none):
 *  - grão de película: um tile de ruído gerado aqui mesmo (sem arquivo de imagem),
 *    sacudido em passos pelo CSS, como fotogramas de filme;
 *  - vinheta nos cantos e leve oscilação de luz do projetor;
 *  - riscos verticais e poeirinhas que aparecem de vez em quando.
 * Intensidade: variáveis --grain-* no topo de css/styles.css.
 * Quem pede movimento reduzido fica com grão e vinheta parados, sem riscos.
 */
(function () {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Tile de ruído: pixels claros e escuros com alfa variável, para funcionar em qualquer fundo.
  function noiseTile(size) {
    const c = document.createElement('canvas');
    c.width = c.height = size;
    const g = c.getContext('2d');
    const img = g.createImageData(size, size);
    const d = img.data;
    for (let i = 0; i < d.length; i += 4) {
      const v = Math.random();
      const light = v > 0.5;
      const shade = light ? 200 + Math.random() * 55 : Math.random() * 45;
      d[i] = d[i + 1] = d[i + 2] = shade;
      d[i + 3] = Math.pow(Math.random(), 2.2) * 255;
    }
    g.putImageData(img, 0, 0);
    return c.toDataURL('image/png');
  }

  const root = document.createElement('div');
  root.className = 'film-look';
  root.setAttribute('aria-hidden', 'true');
  root.innerHTML = '<div class="film-look__grain"></div><div class="film-look__vignette"></div><div class="film-look__flicker"></div><div class="film-look__marks"></div>';
  document.body.appendChild(root);

  try {
    root.querySelector('.film-look__grain').style.backgroundImage = `url(${noiseTile(220)})`;
  } catch (_) { /* sem canvas: fica só a vinheta */ }

  if (reduced) return;

  // Riscos e poeira: nascem num ponto aleatório, vivem uns quadros e somem.
  const marks = root.querySelector('.film-look__marks');
  function mark() {
    const el = document.createElement('i');
    const scratch = Math.random() < 0.55;
    el.className = scratch ? 'mark mark--scratch' : 'mark mark--dust';
    el.style.left = `${Math.random() * 100}%`;
    if (scratch) {
      el.style.height = `${40 + Math.random() * 60}%`;
      el.style.top = `${Math.random() * 30}%`;
    } else {
      el.style.top = `${Math.random() * 100}%`;
      const s = 1 + Math.random() * 2.5;
      el.style.width = el.style.height = `${s}px`;
    }
    marks.appendChild(el);
    setTimeout(() => el.remove(), 90 + Math.random() * 160);
  }
  function loop() {
    if (!document.hidden) {
      const n = Math.random() < 0.25 ? 2 : 1;
      for (let i = 0; i < n; i++) mark();
    }
    setTimeout(loop, 350 + Math.random() * 1500);
  }
  loop();
})();
