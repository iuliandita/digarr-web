// One entry per picture: the point, as a fraction of the picture, that the zoom moves into.
const focus = [[0.672, 0.722], [0.724, 0.715], [0.79, 0.5], [0.6, 0.5]] as const;
// Zoom depth (1 per picture) against the magnification shown in the corner.
const scale = [[0, 1], [0.6, 8], [0.95, 150], [1.6, 300], [2, 1500], [2.6, 2600], [3, 5000], [3.45, 8000]] as const;
const depth = 3.45;
// Depth at which each picture starts to fade in, chosen so no text panel rests on a half-finished fade.
const fadeIn = [0, 0.55, 1.28, 2.62] as const;

const clamp = (x: number, min = 0, max = 1): number => Math.max(min, Math.min(max, x));
const smooth = (x: number): number => { const t = clamp(x); return t * t * (3 - 2 * t); };

function magnification(z: number): number {
  let i = 0;
  while (i < scale.length - 2 && z > scale[i + 1]![0]) i++;
  const [from, low] = scale[i]!;
  const [to, high] = scale[i + 1]!;
  const value = low * Math.pow(high / low, clamp((z - from) / (to - from)));
  const step = Math.pow(10, Math.max(0, Math.floor(Math.log10(value)) - 1));
  return Math.round(value / step) * step;
}

export function initZoom(): void {
  const track = document.querySelector<HTMLElement>('[data-track]');
  const counter = document.querySelector<HTMLElement>('[data-counter]');
  if (!track || !counter || !document.documentElement.classList.contains('zoom')) return;
  const layers = [...track.querySelectorAll<HTMLImageElement>('.layer')];
  const panels = [...track.querySelectorAll<HTMLElement>('.panel')];
  const last = panels.length - 1;
  const range = (): number => track.offsetHeight - innerHeight;
  const target = (): number => clamp(scrollY / range());
  let position = target();
  let frame = 0;

  const aim = (): void => layers.forEach((layer, i) => {
    const { offsetWidth: w, offsetHeight: h } = layer;
    const iw = Number(layer.getAttribute('width'));
    const ih = Number(layer.getAttribute('height'));
    const cover = Math.max(w / iw, h / ih);
    const [px, py] = getComputedStyle(layer).objectPosition.split(' ').map(v => parseFloat(v) / 100) as [number, number];
    const [fx, fy] = focus[i]!;
    layer.style.transformOrigin = `${clamp((w - iw * cover) * px + fx * iw * cover, 0, w)}px ${clamp((h - ih * cover) * py + fy * ih * cover, 0, h)}px`;
  });

  const draw = (): void => {
    const z = position * depth;
    layers.forEach((layer, i) => {
      const d = z - i;
      const opacity = i ? smooth((z - fadeIn[i]!) / 0.28) : 1;
      const visible = opacity > 0 && d < 1.05;
      layer.style.visibility = visible ? 'visible' : 'hidden';
      if (!visible) return;
      layer.style.opacity = String(opacity);
      layer.style.transform = `scale(${Math.max(1, Math.pow(3.4, d + (i ? 0.42 : 0))).toFixed(4)})`;
    });
    panels.forEach((panel, i) => {
      const opacity = 1 - smooth((Math.abs(position * last - i) - 0.32) / 0.13);
      panel.style.opacity = String(opacity);
      panel.classList.toggle('off', opacity < 0.5);
    });
    counter.textContent = `${magnification(z).toLocaleString(document.documentElement.lang)}x`;
  };

  const step = (): void => {
    const gap = target() - position;
    position = Math.abs(gap) < 0.0002 ? target() : position + gap * 0.12;
    draw();
    frame = position === target() ? 0 : requestAnimationFrame(step);
  };
  const wake = (): void => { if (!frame) frame = requestAnimationFrame(step); };

  // A faded-out panel can still take keyboard focus, so scroll to it.
  panels.forEach((panel, i) => panel.addEventListener('focusin', () => {
    if (panel.classList.contains('off')) scrollTo({ top: track.offsetTop + (range() * i) / last });
  }));
  addEventListener('scroll', wake, { passive: true });
  addEventListener('resize', () => { aim(); wake(); });
  aim();
  draw();
}
