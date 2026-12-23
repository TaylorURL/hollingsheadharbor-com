/* Writes src/constants/harbors/WaterwayConstants.json: the coast, the lakes and the waterways that
   join the harbors, as SVG paths in one projection. Downloads are kept in the cache folder.
   Sources, both free to use:
   - US Army Corps of Engineers, National Waterway Network, ArcGIS "Waterway_Networks" layers 0 and 1
   - Natural Earth 1:10m land, lakes and state lines
   Usage: node scripts/WaterwayService.js <cache folder> [output file] */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const HARBORS_FILE = new URL('../src/constants/harbors/HarborConstants.json', import.meta.url);
const CHART_FILE = new URL('../src/constants/harbors/WaterwayConstants.json', import.meta.url);
const [, , CACHE, OUT = CHART_FILE] = process.argv;
if (!CACHE) throw new Error('Name a cache folder outside the repo.');
const NWN =
  'https://services7.arcgis.com/n1YM8pTrFmm7L4hs/ArcGIS/rest/services/Waterway_Networks/FeatureServer/';
const NATURAL_EARTH =
  'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/';
const HUB = 'Hollingshead Harbor';
// The two ends of the Gulf coast's own waterway, drawn whole though the shortest routes skip part of it.
const GULF_ENDS = ['Freeport Harbor', 'Pensacola Harbor'];
const GULF_WATERWAY = 'GULF INTRACOASTAL WATERWAY';

// Open water, drawn dashed. The Corps' lane across Lake Erie doubles back, so this one is straight.
const LANES = ['Lake Huron', 'Lake Michigan', 'Lake Erie'];
const LAKE_ERIE_PATH = 'M777.5 261.4l-59.3 8.5-22.6-7.5M761.2 269.5l-10-4.3';

// Albers equal-area conic, the projection of most US atlas maps, centred on the network.
const RAD = Math.PI / 180;
const [P1, P2, LAT0, LON0] = [29.5, 45.5, 37, -88.5].map((d) => d * RAD);
const N = (Math.sin(P1) + Math.sin(P2)) / 2;
const C = Math.cos(P1) ** 2 + 2 * N * Math.sin(P1);
const RHO0 = Math.sqrt(C - 2 * N * Math.sin(LAT0)) / N;
const EARTH_KM = 6371;
const W = 1000;
const H = 1000;
const KM_PER_UNIT = 2.35;
const CENTRE_KM = [-20, 15];
const project = ([lon, lat]) => {
  const rho = Math.sqrt(C - 2 * N * Math.sin(lat * RAD)) / N;
  const theta = N * (lon * RAD - LON0);
  const x = EARTH_KM * rho * Math.sin(theta);
  const y = EARTH_KM * (RHO0 - rho * Math.cos(theta));
  return [W / 2 + (x - CENTRE_KM[0]) / KM_PER_UNIT, H / 2 - (y - CENTRE_KM[1]) / KM_PER_UNIT];
};

// Wider than the viewBox so the cut edge of the land never shows.
const BLEED = 12;
const BOX = [-BLEED, -BLEED, W + BLEED, H + BLEED];
const EDGES = [
  [0, BOX[0], 1],
  [0, BOX[2], -1],
  [1, BOX[1], 1],
  [1, BOX[3], -1],
];
const keeps = (p, [axis, value, sign]) => (p[axis] - value) * sign >= 0;
const cut = (a, b, [axis, value]) => {
  const t = (value - a[axis]) / (b[axis] - a[axis]);
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
};

function clipRing(ring) {
  let points = ring;
  for (const edge of EDGES) {
    const next = [];
    points.forEach((point, i) => {
      const prev = points[(i + points.length - 1) % points.length];
      if (keeps(point, edge) !== keeps(prev, edge)) next.push(cut(prev, point, edge));
      if (keeps(point, edge)) next.push(point);
    });
    points = next;
  }
  return points;
}

function clipLine(line) {
  const runs = [];
  let run = [];
  const flush = () => {
    if (run.length > 1) runs.push(run);
    run = [];
  };
  for (let i = 1; i < line.length; i += 1) {
    let segment = [line[i - 1], line[i]];
    for (const edge of EDGES) {
      if (!segment) break;
      const [a, b] = segment.map((p) => keeps(p, edge));
      if (!a && !b) segment = null;
      else if (a !== b) {
        const hit = cut(segment[0], segment[1], edge);
        segment = a ? [segment[0], hit] : [hit, segment[1]];
      }
    }
    if (!segment) flush();
    else {
      if (!run.length) run.push(segment[0]);
      run.push(segment[1]);
      if (segment[1] !== line[i]) flush();
    }
  }
  flush();
  return runs;
}

// Ramer-Douglas-Peucker, in viewBox units.
function simplify(points, tolerance) {
  if (points.length < 3) return points;
  const keep = new Uint8Array(points.length);
  keep[0] = 1;
  keep[points.length - 1] = 1;
  const stack = [[0, points.length - 1]];
  while (stack.length) {
    const [s, e] = stack.pop();
    const [ax, ay] = points[s];
    const dx = points[e][0] - ax;
    const dy = points[e][1] - ay;
    const length = Math.hypot(dx, dy);
    let worst = tolerance;
    let at = -1;
    for (let i = s + 1; i < e; i += 1) {
      const px = points[i][0] - ax;
      const py = points[i][1] - ay;
      const d = length ? Math.abs(dy * px - dx * py) / length : Math.hypot(px, py);
      if (d > worst) [worst, at] = [d, i];
    }
    if (at > 0) {
      keep[at] = 1;
      stack.push([s, at], [at, e]);
    }
  }
  return points.filter((_, i) => keep[i]);
}

// Relative path commands in tenths of a unit: about half the bytes of absolute ones.
function toPath(points, closed) {
  let [px, py] = points[0].map((n) => Math.round(n * 10));
  let d = `M${px / 10} ${py / 10}l`;
  const steps = [];
  for (const point of points.slice(1)) {
    const [x, y] = point.map((n) => Math.round(n * 10));
    if (x === px && y === py) continue;
    steps.push(`${(x - px) / 10} ${(y - py) / 10}`);
    [px, py] = [x, y];
  }
  if (!steps.length) return '';
  d += steps
    .join(' ')
    .replace(/ -/g, '-')
    .replace(/(^|[ -])0\./g, '$1.');
  return closed ? `${d}z` : d;
}

const area = (r) =>
  Math.abs(
    r.reduce((s, [x, y], i) => {
      const [u, v] = r[(i + 1) % r.length];
      return s + x * v - u * y;
    }, 0) / 2
  );

const ringsOf = ({ type, coordinates }) =>
  type === 'Polygon' ? coordinates : type === 'MultiPolygon' ? coordinates.flat() : [];
const linesOf = ({ type, coordinates }) =>
  type === 'LineString' ? [coordinates] : type === 'MultiLineString' ? coordinates : [];

const polygonPath = (features, tolerance, smallest) =>
  features
    .flatMap((f) => ringsOf(f.geometry))
    .map((ring) => clipRing(ring.map(project)))
    .filter((ring) => ring.length > 3 && area(ring) >= smallest)
    .map((ring) => {
      // Split the ring so the two ends of the simplified line are far apart.
      const half = Math.floor(ring.length / 2);
      const a = simplify(ring.slice(0, half + 1), tolerance);
      const b = simplify([...ring.slice(half), ring[0]], tolerance);
      return toPath([...a, ...b.slice(1, -1)], true);
    })
    .join('');
const linePath = (lines, tolerance) =>
  lines
    .flatMap((line) => clipLine(line.map(project)))
    .map((run) => toPath(simplify(run, tolerance), false))
    .join('');

async function cached(name, load) {
  mkdirSync(CACHE, { recursive: true });
  const file = `${CACHE}/${name}`;
  if (!existsSync(file)) writeFileSync(file, JSON.stringify(await load()));
  return JSON.parse(readFileSync(file, 'utf8'));
}
const getJSON = async (url) => {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${response.status} ${url}`);
  return response.json();
};
const naturalEarth = (name) =>
  cached(`${name}.geojson`, () => getJSON(`${NATURAL_EARTH}${name}.geojson`));
const layer = (file, id, outFields) =>
  cached(file, async () => {
    const all = [];
    for (;;) {
      const query = new URLSearchParams({
        where: '1=1',
        geometry: '-104,24,-74,49',
        geometryType: 'esriGeometryEnvelope',
        inSR: 4326,
        outSR: 4326,
        outFields,
        orderByFields: 'OBJECTID',
        resultOffset: all.length,
        resultRecordCount: 2000,
        f: 'geojson',
      });
      const { features } = await getJSON(`${NWN}${id}/query?${query}`);
      all.push(...features);
      if (features.length < 2000) return all;
    }
  });
const links = await layer('nwn.json', 1, 'RIVERNAME,GEO_CLASS,ANODE,BNODE');
const nodeAt = new Map(
  (await layer('nwn-nodes.json', 0, 'NODENUM')).map((n) => [
    n.properties.NODENUM,
    n.geometry.coordinates,
  ])
);

const miles = (a, b) => {
  const s =
    Math.sin(((b[1] - a[1]) * RAD) / 2) ** 2 +
    Math.cos(a[1] * RAD) * Math.cos(b[1] * RAD) * Math.sin(((b[0] - a[0]) * RAD) / 2) ** 2;
  return 2 * 3958.8 * Math.asin(Math.sqrt(s));
};

// The network as a graph: open-sea links are left out, so a route keeps to rivers,
// canals, lakes and the Intracoastal Waterway.
const lineMiles = (line) => line.slice(1).reduce((s, p, i) => s + miles(line[i], p), 0);

// A link drawn in several pieces is one stretch of water: join them by their nearest ends.
function joined(parts) {
  const rest = parts.map((part) => part.slice());
  let line = rest.shift();
  while (rest.length) {
    let best = { gap: Infinity };
    rest.forEach((part, index) => {
      [
        [line.at(-1), part[0], () => [...line, ...part]],
        [line.at(-1), part.at(-1), () => [...line, ...part.slice().reverse()]],
        [line[0], part.at(-1), () => [...part, ...line]],
        [line[0], part[0], () => [...part.slice().reverse(), ...line]],
      ].forEach(([p, q, build]) => {
        const gap = miles(p, q);
        if (gap < best.gap) best = { gap, index, build };
      });
    });
    line = best.build();
    rest.splice(best.index, 1);
  }
  return line;
}

const nameOf = (raw) => {
  const name = raw ?? '';
  if (/^(GULF INTRACOASTAL|FRANKLIN CANAL|CHARENTON|MOORING ANCHORS|SABINE NECHES)/.test(name)) {
    return GULF_WATERWAY;
  }
  if (/^CHICAGO RIVER/.test(name)) return 'CHICAGO RIVER';
  return name.replace('TENNESSEE TOMBIGBEE', 'TENNESSEE-TOMBIGBEE');
};

const edges = links
  .filter((l) => l.properties.GEO_CLASS !== 'O' && l.geometry && linesOf(l.geometry).length)
  .map((l) => {
    const line = joined(linesOf(l.geometry));
    return {
      line,
      a: l.properties.ANODE,
      b: l.properties.BNODE,
      name: nameOf(l.properties.RIVERNAME),
      length: lineMiles(line),
    };
  });

// Turn round links drawn from their B node to their A node. A node number more than
// WRONG_MILES from the line's end is an error in the file (a Tennessee-Tombigbee link has
// one), so the node nearest that end takes its place.
const WRONG_MILES = 5;
const gap = (node, point) => (nodeAt.has(node) ? miles(nodeAt.get(node), point) : 0);
const nearest = (point) => {
  let hit = [Infinity];
  for (const [node, at] of nodeAt) {
    const d = miles(at, point);
    if (d < hit[0]) hit = [d, node];
  }
  return hit[1];
};
for (const edge of edges) {
  const cost = () =>
    Math.min(gap(edge.a, edge.line[0]), WRONG_MILES) +
    Math.min(gap(edge.b, edge.line.at(-1)), WRONG_MILES);
  const asDrawn = cost();
  edge.line.reverse();
  if (cost() >= asDrawn) edge.line.reverse();
  if (gap(edge.a, edge.line[0]) > WRONG_MILES) edge.a = nearest(edge.line[0]);
  if (gap(edge.b, edge.line.at(-1)) > WRONG_MILES) edge.b = nearest(edge.line.at(-1));
}
const graph = new Map();
const join = (from, to, edge) => graph.set(from, [...(graph.get(from) ?? []), [to, edge]]);
for (const edge of edges) {
  join(edge.a, edge.b, edge);
  join(edge.b, edge.a, edge);
}

function shortest(start) {
  const best = new Map([[start, 0]]);
  const via = new Map();
  const open = new Set([start]);
  while (open.size) {
    let node;
    for (const n of open) if (node === undefined || best.get(n) < best.get(node)) node = n;
    open.delete(node);
    for (const [next, edge] of graph.get(node) ?? []) {
      const d = best.get(node) + edge.length;
      if (d < (best.get(next) ?? Infinity)) {
        best.set(next, d);
        via.set(next, [node, edge]);
        open.add(next);
      }
    }
  }
  return { best, via };
}

// The nearest point of the network, and that link's nearer end.
function snap(harbor) {
  let hit = { distance: Infinity };
  for (const edge of edges) {
    edge.line.forEach((point, i) => {
      const distance = miles([harbor.lon, harbor.lat], point);
      if (distance < hit.distance) hit = { distance, edge, i };
    });
  }
  return hit;
}
const lengthTo = (edge, i) =>
  edge.line.slice(1, i + 1).reduce((s, p, k) => s + miles(edge.line[k], p), 0);

const harbors = JSON.parse(readFileSync(HARBORS_FILE, 'utf8'));
const hub = harbors.find((h) => h.name === HUB);
const hubSnap = snap(hub);
const used = new Set();
// Links used only in part, as the first and last point the routes touch.
const partOf = new Map();
const addPart = (edge, from, to) => {
  const [lo, hi] = partOf.get(edge) ?? [Infinity, -Infinity];
  partOf.set(edge, [Math.min(lo, from), Math.max(hi, to)]);
};
const rows = [];
for (const harbor of harbors) {
  const { edge, i } = snap(harbor);
  const ends = [
    [edge.a, lengthTo(edge, i), [0, i]],
    [edge.b, edge.length - lengthTo(edge, i), [i, edge.line.length - 1]],
  ];
  let route = { total: Infinity };
  if (edge === hubSnap.edge) {
    const [lo, hi] = [i, hubSnap.i].sort((x, y) => x - y);
    route = { total: Math.abs(lengthTo(edge, i) - lengthTo(edge, hubSnap.i)), direct: [lo, hi] };
  }
  for (const [from, extra, part] of [
    [hubSnap.edge.a, lengthTo(hubSnap.edge, hubSnap.i), [0, hubSnap.i]],
    [
      hubSnap.edge.b,
      hubSnap.edge.length - lengthTo(hubSnap.edge, hubSnap.i),
      [hubSnap.i, hubSnap.edge.line.length - 1],
    ],
  ]) {
    const { best, via } = shortest(from);
    for (const [to, tail, tailPart] of ends) {
      const total = extra + tail + (best.get(to) ?? Infinity);
      if (total >= route.total) continue;
      const path = [];
      for (let node = to; via.has(node); node = via.get(node)[0]) path.push(via.get(node)[1]);
      route = { total, path, part, tailPart };
    }
  }
  if (route.direct) addPart(edge, ...route.direct);
  else if (route.path) {
    route.path.forEach((e) => used.add(e));
    addPart(hubSnap.edge, ...route.part);
    addPart(edge, ...route.tailPart);
  }
  if (route.total === Infinity) throw new Error(`no water route to ${harbor.name}`);
  const [x, y] = project([harbor.lon, harbor.lat]).map((n) => Math.round(n * 10) / 10);
  if (x < 0 || x > W || y < 0 || y > H) throw new Error(`${harbor.name} falls outside the map`);
  rows.push({ name: harbor.name, x, y });
}

const title = (s) =>
  (s ?? '')
    .toLowerCase()
    .replace(/\b[a-z]/g, (c) => c.toUpperCase())
    .replace(/^St\b\.?/, 'St.');
const grouped = new Map();
const put = (name, line) => grouped.set(name, [...(grouped.get(name) ?? []), line]);
for (const edge of used) put(edge.name, edge.line);
for (const [edge, [from, to]] of partOf) {
  if (!used.has(edge) && to > from) put(edge.name, edge.line.slice(from, to + 1));
}

// The Gulf waterway's links between its two end harbors, with the parts the routes already use.
function wholeGulf() {
  const [from, to] = GULF_ENDS.map((name) => snap(harbors.find((h) => h.name === name)).edge);
  const { via } = shortest(from.a);
  const links = new Set([...used].filter((edge) => edge.name === GULF_WATERWAY));
  let node = [to.a, to.b].find((end) => via.has(end));
  if (node === undefined) throw new Error('no way along the Gulf between its end harbors');
  for (; via.has(node); node = via.get(node)[0]) {
    const [, edge] = via.get(node);
    if (edge.name === GULF_WATERWAY) links.add(edge);
  }
  const parts = [...partOf]
    .filter(([edge, [lo, hi]]) => edge.name === GULF_WATERWAY && !links.has(edge) && hi > lo)
    .map(([edge, [lo, hi]]) => edge.line.slice(lo, hi + 1));
  return [...[...links].map((edge) => edge.line), ...parts];
}

// Chain links end to end before simplifying, so joints cost no bytes and leave no gaps.
function chain(lines) {
  const key = (p) => `${p[0].toFixed(5)},${p[1].toFixed(5)}`;
  const rest = lines.map((l) => l.slice());
  const out = [];
  while (rest.length) {
    let run = rest.pop();
    for (let grew = true; grew;) {
      grew = false;
      for (let i = 0; i < rest.length; i += 1) {
        const l = rest[i];
        const [s, e, ls, le] = [run[0], run.at(-1), l[0], l.at(-1)].map(key);
        if (e === ls) run = [...run, ...l.slice(1)];
        else if (e === le) run = [...run, ...l.reverse().slice(1)];
        else if (s === le) run = [...l, ...run.slice(1)];
        else if (s === ls) run = [...l.reverse(), ...run.slice(1)];
        else continue;
        rest.splice(i, 1);
        grew = true;
        break;
      }
    }
    out.push(run);
  }
  return out;
}

const NETWORK_TOLERANCE = 0.35;
const gulf = wholeGulf();
const network = [...grouped]
  .map(([name, lines]) => ({
    name: title(name),
    path: linePath(chain(name === GULF_WATERWAY ? gulf : lines), NETWORK_TOLERANCE),
  }))
  .filter(({ path }) => path);
const routes = network.filter(({ name }) => !LANES.includes(name));
const lanes = network
  .filter(({ name }) => LANES.includes(name))
  .map((lane) => (lane.name === 'Lake Erie' ? { ...lane, path: LAKE_ERIE_PATH } : lane));

// The rest of the shallow-draft system, for context: main navigable rivers and canals.
const CONTEXT =
  /^(MISSISSIPPI|OHIO|TENNESSEE|CUMBERLAND|MISSOURI|ILLINOIS|ARKANSAS|VERDIGRIS|RED|OUACHITA|BLACK|ATCHAFALAYA|KANAWHA|MONONGAHELA|ALLEGHENY|GREEN|KENTUCKY|ALABAMA|BLACK WARRIOR|TOMBIGBEE|CHATTAHOOCHEE|APALACHICOLA|CLINCH|WHITE|SABINE) RIVER$|^GULF INTRACOASTAL WATERWAY$|^TENNESSEE.TOMBIGBEE/;
const context = new Map();
for (const edge of edges) {
  if (used.has(edge) || !CONTEXT.test(edge.name ?? '')) continue;
  context.set(edge.name, [...(context.get(edge.name) ?? []), edge.line]);
}
const rivers = [...context.values()].map((lines) => linePath(chain(lines), 0.7)).join('');

const land = polygonPath((await naturalEarth('ne_10m_land')).features, 0.5, 4);
const lakes = polygonPath(
  (await naturalEarth('ne_10m_lakes')).features.filter(
    (f) => f.properties.scalerank <= 1 || /Okeechobee|Pontchartrain/.test(f.properties.name ?? '')
  ),
  0.45,
  12
);
const borders = linePath(
  (await naturalEarth('ne_10m_admin_1_states_provinces_lines')).features
    .filter((f) => f.properties.ADM0_A3 === 'USA' || f.properties.adm0_a3 === 'USA')
    .flatMap((f) => linesOf(f.geometry)),
  0.9
);

const MAX_BYTES = 60000;
const chart = { land, lakes, borders, rivers, routes, lanes, harbors: rows };
const json = `${JSON.stringify(chart, null, 2)}\n`;
if (json.length > MAX_BYTES) throw new Error(`${json.length} bytes is over ${MAX_BYTES}`);
writeFileSync(OUT, json);
