// Figma tree-lights (1302:4): animate the original exported lights and their glows.
// Keep the SVG as the static fallback; never redraw or replace its artwork.
export function createHeroTree(host) {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let lights = [], elapsed = 0, previous = 0;
  const reset = () => {
    for (const { node } of lights) {
      node.removeAttribute('transform');
      node.removeAttribute('opacity');
    }
    elapsed = previous = 0;
  };
  motion.addEventListener('change', reset);

  if (host) fetch('/assets/hero-tree.svg')
    .then(response => {
      if (!response.ok) throw new Error('Tree asset unavailable');
      return response.text();
    })
    .then(source => {
      const doc = new DOMParser().parseFromString(source, 'image/svg+xml');
      const root = doc.documentElement;
      const tree = root.querySelector('#tree-lights');
      if (!tree || doc.querySelector('parsererror')) return;
      // The first four circles are ambient glow; the next 31 form the spiral.
      const exported = document.importNode(root, true);
      const nodes = [...exported.querySelector('#tree-lights').children].slice(4, 35);
      lights = nodes.map(node => {
        const circle = node.matches('circle') ? node : node.querySelector('circle');
        return { node, x: +circle.getAttribute('cx'), y: +circle.getAttribute('cy') };
      });
      host.replaceChildren(exported);
    })
    .catch(() => { /* The original SVG image remains visible on load failure. */ });

  // Smoothly follow the actual Figma spiral, from its tip down to its widest turn.
  function point(progress) {
    const index = progress * (lights.length - 1);
    const i = Math.floor(index), t = index - i;
    const sample = j => lights[Math.max(0, Math.min(lights.length - 1, j))];
    const a = sample(i - 1), b = sample(i), c = sample(i + 1), d = sample(i + 2);
    const curve = key => 0.5 * ((2 * b[key]) + (-a[key] + c[key]) * t
      + (2 * a[key] - 5 * b[key] + 4 * c[key] - d[key]) * t * t
      + (-a[key] + 3 * b[key] - 3 * c[key] + d[key]) * t * t * t);
    return { x: curve('x'), y: curve('y') };
  }

  return {
    frame(now) {
      if (motion.matches || !lights.length) { previous = 0; return; }
      // Cap delta so returning from an inactive tab never jumps the tree.
      elapsed += previous ? Math.min(now - previous, 64) : 0;
      previous = now;
      lights.forEach((light, i) => {
        const p = (i / lights.length + elapsed / 18000) % 1;
        const target = point(p);
        const edge = Math.min(1, p / 0.035, (1 - p) / 0.035);
        const depth = 0.68 + 0.32 * Math.cos(p * Math.PI * 6);
        light.node.setAttribute('transform', `translate(${(target.x - light.x).toFixed(2)} ${(target.y - light.y).toFixed(2)})`);
        light.node.setAttribute('opacity', (edge * depth).toFixed(3));
      });
    },
  };
}
