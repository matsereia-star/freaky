/*
 * FREAKY — film grain
 * ----------------------------------------------------------------------------
 * Camada fixa sobre o site inteiro (pointer-events: none):
 *  - grão de película: um tile de ruído gerado aqui mesmo (sem arquivo de imagem),
 *    sacudido em passos pelo CSS, como fotogramas de filme;
 *  - vinheta nos cantos e leve oscilação de luz do projetor.
 * Intensidade: variáveis --grain-* no topo de css/styles.css.
 * Quem pede movimento reduzido fica com grão e vinheta parados.
 */
(function () {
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
  root.innerHTML = '<div class="film-look__grain"></div><div class="film-look__vignette"></div><div class="film-look__flicker"></div>';
  document.body.appendChild(root);

  try {
    root.querySelector('.film-look__grain').style.backgroundImage = `url(${noiseTile(220)})`;
  } catch (_) { /* sem canvas: fica só a vinheta */ }
})();
