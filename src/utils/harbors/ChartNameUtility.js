/* Finds room for the names on the harbor chart. A box is { left, top, right, bottom } in
   pixels from the chart's corner. */

const GAP_PX = 12;
const DOT_REACH_PX = 9;
const LINE_GAP_PX = 6;

const SIDES = {
  right: (w, h) => [GAP_PX, -h / 2],
  left: (w, h) => [-GAP_PX - w, -h / 2],
  above: (w, h) => [-w / 2, -h - 8],
  below: (w) => [-w / 2, 8],
  'above-right': (w, h) => [-4, -h - 8],
  'above-left': (w, h) => [4 - w, -h - 8],
  'below-right': () => [-4, 8],
  'below-left': (w) => [-w - 4, 8],
};

let context = null;

function widthOf(text, font) {
  context ??= document.createElement('canvas').getContext('2d');
  context.font = `${font} Inter, 'Helvetica Neue', Arial, sans-serif`;
  return Math.ceil(context.measureText(text).width) + 2;
}

const isInside = (box, area) =>
  box.left >= area.left &&
  box.top >= area.top &&
  box.right <= area.right &&
  box.bottom <= area.bottom;

const overlaps = (a, b) =>
  a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;

const holds = (box, spot) =>
  spot.x > box.left && spot.x < box.right && spot.y > box.top && spot.y < box.bottom;

const boxAt = (left, top, width, height) => ({
  left,
  top,
  right: left + width,
  bottom: top + height,
});

/* `marks` are harbors, the most important first: { key, text, spot, side, font, height }.
   `names` are waters and states, centered on their spot: { key, text, spot, turn, font, height }.
   `lines` are spots along the lines no harbor's name may cross, and `routeLines` along those no
   state's name may touch and a harbor's name crosses only when every side does.
   Returns a Map from key to the name's [left, top] beside its spot. A name with no room inside
   `area`, or none clear of `blocked` and the names before it, is left out. */
export function placeNames({ marks, names, lines, routeLines = [], area, blocked }) {
  const dots = marks.map((mark) =>
    boxAt(
      mark.spot.x - DOT_REACH_PX,
      mark.spot.y - DOT_REACH_PX,
      2 * DOT_REACH_PX,
      2 * DOT_REACH_PX
    )
  );
  const taken = [...blocked];
  const placed = new Map();

  marks.forEach((mark, index) => {
    if (!mark.text) return;
    const width = widthOf(mark.text, mark.font);
    const others = dots.filter((_, other) => other !== index);
    const sides = [...new Set([mark.side, ...Object.keys(SIDES)])];
    const isClear = (side) => {
      const [left, top] = SIDES[side](width, mark.height);
      const box = boxAt(mark.spot.x + left, mark.spot.y + top, width, mark.height);
      return !routeLines.some((spot) => holds(box, spot));
    };
    const clear = sides.filter(isClear);
    for (const side of new Set([...clear, ...sides])) {
      const [left, top] = SIDES[side](width, mark.height);
      const box = boxAt(mark.spot.x + left, mark.spot.y + top, width, mark.height);
      if (
        isInside(box, area) &&
        ![...taken, ...others].some((used) => overlaps(box, used)) &&
        !lines.some((spot) => holds(box, spot))
      ) {
        taken.push(box);
        placed.set(mark.key, [left, top]);
        return;
      }
    }
  });

  for (const name of names) {
    const width = widthOf(name.text, name.font);
    const turn = (Math.abs(name.turn) * Math.PI) / 180;
    const across = width * Math.cos(turn) + name.height * Math.sin(turn);
    const down = width * Math.sin(turn) + name.height * Math.cos(turn);
    const box = boxAt(name.spot.x - across / 2, name.spot.y - down / 2, across, down);
    const reach = boxAt(box.left - LINE_GAP_PX, box.top, across + 2 * LINE_GAP_PX, down);
    if (!name.isWater && routeLines.some((spot) => holds(reach, spot))) continue;
    if (isInside(box, area) && ![...taken, ...dots].some((used) => overlaps(box, used))) {
      taken.push(box);
      placed.set(name.key, [0, 0]);
    }
  }
  return placed;
}
