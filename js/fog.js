/*
 * FREAKY — névoa
 * ----------------------------------------------------------------------------
 * Canvas leve: alguns "tufos" de névoa pré-renderizados vagando devagar.
 * Pausa sozinho quando sai da tela ou quando a aba fica oculta, e fica
 * parado (um único quadro) para quem pede movimento reduzido.
 */
(function () {
  const F = window.FREAKY;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function sprite(rgb) {
    const c = document.createElement('canvas');
    c.width = c.height = 256;
    const g = c.getContext('2d');
    const grad = g.createRadialGradient(128, 128, 0, 128, 128, 128);
    grad.addColorStop(0, `rgba(${rgb},1)`);
    grad.addColorStop(0.45, `rgba(${rgb},.45)`);
    grad.addColorStop(1, `rgba(${rgb},0)`);
    g.fillStyle = grad;
    g.fillRect(0, 0, 256, 256);
    return c;
  }

  class Fog {
    constructor(canvas, opts = {}) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.opts = Object.assign({ count: 26, alpha: 0.07, speed: 1, tint: '217,214,210', blood: 0.25 }, opts);
      this.white = sprite(this.opts.tint);
      this.red = sprite('110,18,32');
      this.visible = true;
      this.raf = 0;
      this.resize = this.resize.bind(this);
      this.tick = this.tick.bind(this);
      this.resize();
      this.seed();
      if ('ResizeObserver' in window) new ResizeObserver(this.resize).observe(canvas);
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(([e]) => { this.visible = e.isIntersecting; this.loop(); }).observe(canvas);
      }
      document.addEventListener('visibilitychange', () => this.loop());
      reduced ? this.draw(0) : this.loop();
    }
    resize() {
      // meia resolução: névoa não precisa de nitidez, e a GPU agradece
      const r = this.canvas.getBoundingClientRect();
      this.w = Math.max(1, Math.round(r.width / 2));
      this.h = Math.max(1, Math.round(r.height / 2));
      this.canvas.width = this.w;
      this.canvas.height = this.h;
      if (reduced && this.puffs) this.draw(0);
    }
    seed() {
      const { count, blood } = this.opts;
      this.puffs = Array.from({ length: count }, (_, i) => ({
        x: Math.random(),
        y: 0.35 + Math.random() * 0.75,
        s: 0.35 + Math.random() * 0.7,
        v: (0.004 + Math.random() * 0.012) * (i % 2 ? 1 : -0.6),
        p: Math.random() * Math.PI * 2,
        red: Math.random() < blood
      }));
    }
    loop() {
      cancelAnimationFrame(this.raf);
      if (reduced || !this.visible || document.hidden) return;
      this.last = performance.now();
      this.raf = requestAnimationFrame(this.tick);
    }
    tick(now) {
      const dt = Math.min(64, now - this.last) / 1000;
      this.last = now;
      this.draw(dt);
      this.raf = requestAnimationFrame(this.tick);
    }
    draw(dt) {
      const { ctx, w, h } = this;
      const { alpha, speed } = this.opts;
      ctx.clearRect(0, 0, w, h);
      const t = performance.now() / 1000;
      for (const p of this.puffs) {
        p.x += p.v * dt * speed;
        if (p.x > 1.3) p.x = -0.3;
        if (p.x < -0.3) p.x = 1.3;
        const size = p.s * Math.max(w, h) * 0.9;
        const breathe = 0.75 + 0.25 * Math.sin(t * 0.25 + p.p);
        ctx.globalAlpha = (p.red ? alpha * 1.6 : alpha) * breathe;
        ctx.drawImage(p.red ? this.red : this.white, p.x * w - size / 2, p.y * h - size / 2 + Math.sin(t * 0.15 + p.p) * 6, size, size * 0.55);
      }
      ctx.globalAlpha = 1;
    }
  }

  F.Fog = Fog;
})();
