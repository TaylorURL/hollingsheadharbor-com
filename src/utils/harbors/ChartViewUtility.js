/* A view is { scale, x, y }: a chart point p lands at p * scale + offset, in pixels.
   A frame is { left, top, right, bottom } in pixels: the part of the chart the harbors fill. */

const center = (low, high) => (low + high) / 2;

// The outlines run from 0 to this many chart units each way.
export const CHART_UNITS = 1000;

const clamp = (value, low, high) => Math.min(Math.max(value, low), high);

// The view that fits every point inside the frame, and no smaller than the chart's own height.
export function overviewOf(points, frame, height) {
  const xs = points.map((point) => point.x);
  const ys = points.map((point) => point.y);
  const [left, right] = [Math.min(...xs), Math.max(...xs)];
  const [top, bottom] = [Math.min(...ys), Math.max(...ys)];
  const fit = Math.min(
    (frame.right - frame.left) / (right - left),
    (frame.bottom - frame.top) / (bottom - top)
  );
  const scale = Math.max(fit, height / CHART_UNITS);
  const y = center(frame.top, frame.bottom) - center(top, bottom) * scale;
  return {
    scale,
    x: center(frame.left, frame.right) - center(left, right) * scale,
    y: clamp(y, height - CHART_UNITS * scale, 0),
  };
}

// The view that puts one chart point at `focus`, `closeUp` pixels to a chart unit.
export function closeUpOf(point, closeUp, focus) {
  return { scale: closeUp, x: focus.x - point.x * closeUp, y: focus.y - point.y * closeUp };
}

// Points along an SVG path, one chart unit apart.
export function pointsAlong(path) {
  const element = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  element.setAttribute('d', path);
  const count = Math.ceil(element.getTotalLength());
  return Array.from({ length: count + 1 }, (_, at) => {
    const { x, y } = element.getPointAtLength(at);
    return { x, y };
  });
}

export function placeIn(view, point) {
  return { x: point.x * view.scale + view.x, y: point.y * view.scale + view.y };
}

const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

/* The view that fits a few points inside the frame, no closer than it takes to put `gap`
   pixels between the nearest two. */
export function groupViewOf(points, frame, gap) {
  const nearest = Math.min(
    ...points.flatMap((a, i) => points.slice(i + 1).map((b) => distance(a, b)))
  );
  const xs = points.map((point) => point.x);
  const ys = points.map((point) => point.y);
  const [left, right] = [Math.min(...xs), Math.max(...xs)];
  const [top, bottom] = [Math.min(...ys), Math.max(...ys)];
  const scale = Math.min(
    gap / nearest,
    (frame.right - frame.left) / (right - left),
    (frame.bottom - frame.top) / (bottom - top)
  );
  return closeUpOf({ x: center(left, right), y: center(top, bottom) }, scale, {
    x: center(frame.left, frame.right),
    y: center(frame.top, frame.bottom),
  });
}

export function nearestMark(marks, spot) {
  return marks.reduce((best, mark) =>
    distance(mark.spot, spot) < distance(best.spot, spot) ? mark : best
  );
}

// The mark and every other one joined to it by steps shorter than `gap` pixels.
export function clumpOf(marks, mark, gap) {
  const clump = [mark];
  for (const member of clump) {
    for (const other of marks) {
      if (!clump.includes(other) && distance(other.spot, member.spot) < gap) clump.push(other);
    }
  }
  return clump;
}
