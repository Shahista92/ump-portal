// Accessibility helpers applied app-wide.
// MapLibre puts aria-label="Map marker" on plain <div>s, which screen readers ignore
// (axe: aria-prohibited-attr). Give each marker an image role and a meaningful name.
const fixMarker = el => {
  if (el.getAttribute('role')) return;
  const name = (el.getAttribute('title') || el.textContent || '').replace(/\s+/g, ' ').trim();
  el.setAttribute('role', 'img');
  el.setAttribute('aria-label', name ? name.slice(0, 80) : 'Map marker');
};
const scan = root => root.querySelectorAll && root.querySelectorAll('.maplibregl-marker:not([role]), .mapboxgl-marker:not([role])').forEach(fixMarker);
export function installA11y() {
  scan(document);
  new MutationObserver(list => {
    for (const m of list) m.addedNodes.forEach(n => { if (n.nodeType !== 1) return; if (n.matches && n.matches('.maplibregl-marker, .mapboxgl-marker')) fixMarker(n); else scan(n); });
  }).observe(document.body, { childList: true, subtree: true });
}
