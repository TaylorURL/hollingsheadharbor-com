import useElementSize from '../../hooks/layout/useElementSize';
import WATERWAYS from '../../constants/harbors/WaterwayConstants.json';
import {
  CLOSE_LABELS,
  DEFAULT_LABEL,
  FAR_LABELS,
  HARBOR_LABELS,
} from '../../constants/harbors/ChartLabelConstants';
import { placeNames } from '../../utils/harbors/ChartNameUtility';
import {
  CHART_UNITS,
  closeUpOf,
  clumpOf,
  groupViewOf,
  nearestMark,
  overviewOf,
  placeIn,
  pointsAlong,
} from '../../utils/harbors/ChartViewUtility';
import { shortHarborName } from '../../utils/harbors/HarborNameUtility';

const LANE_POINTS = WATERWAYS.lanes.flatMap((lane) => pointsAlong(lane.path));
const ROUTE_POINTS = WATERWAYS.routes.flatMap((route) => pointsAlong(route.path));
const HARBOR_POINTS = new Map(WATERWAYS.harbors.map((point) => [point.name, point]));

const TAP_REACH_PX = 40;
// The room a thumb needs between two dots.
const GROUP_GAP_PX = 56;
const EDGE_FADE_PX = 72;

// The outlines stop at x = -12, and the land goes on; a wide screen shows past it.
const LAND_BEYOND = 'M-3000 -3000H-9V3000H-3000Z';

/* Each kind of name on the chart. `font` and `height` are what placeNames measures with, so
   keep them matched to the classes. */
const NAME_STYLES = {
  chosen: { font: '700 16px', height: 24, className: 'text-base font-bold text-accent' },
  harbor: { font: '600 14px', height: 20, className: 'text-caption font-semibold text-accent' },
  water: { font: 'italic 13px', height: 18, className: 'text-[0.8125rem] italic text-navy-500' },
  state: { font: '14px', height: 20, className: 'text-caption text-navy-500' },
};

const RANK = Object.keys(HARBOR_LABELS);
const labelOf = (harbor) => HARBOR_LABELS[harbor.name] ?? DEFAULT_LABEL;

const isWithin = (box, spot) =>
  spot.x > box.left && spot.x < box.right && spot.y > box.top && spot.y < box.bottom;

function labelText(harbor, isClose) {
  const { far } = labelOf(harbor);
  return isClose || far === undefined ? shortHarborName(harbor) : far;
}

function Outlines({ view, selected }) {
  const tone = (route) =>
    selected?.waterway?.includes(route.name) ? 'stroke-navy-800' : 'stroke-navy-500';
  return (
    <svg className="absolute inset-0 h-full w-full" focusable="false">
      <g
        className="chart-moving"
        style={{ transform: `translate(${view.x}px, ${view.y}px) scale(${view.scale})` }}
        fill="none"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <path
          d={WATERWAYS.land}
          className="fill-surface stroke-navy-300"
          fillRule="evenodd"
          strokeWidth="1"
        />
        <path d={LAND_BEYOND} className="fill-surface" />
        <path
          d={WATERWAYS.lakes}
          className="fill-chart-water stroke-navy-300"
          fillRule="evenodd"
          strokeWidth="1"
        />
        <path d={WATERWAYS.borders} className="stroke-navy-200" strokeWidth="1" />
        <path d={WATERWAYS.rivers} className="stroke-navy-300" strokeWidth="1.25" />
        {WATERWAYS.lanes.map((lane) => (
          <path
            key={lane.name}
            d={lane.path}
            className={tone(lane)}
            strokeWidth="1.75"
            strokeDasharray="5 6"
          />
        ))}
        {WATERWAYS.routes.map((route) => (
          <path
            key={route.name}
            d={route.path}
            className={tone(route)}
            strokeWidth={selected?.waterway?.includes(route.name) ? 3.5 : 1.75}
          />
        ))}
      </g>
    </svg>
  );
}

/* A dot, its name beside it at `offset` when there is room, and a larger area to press. */
function HarborMark({ harbor, text, spot, offset, isSelected, isSmall }) {
  const style = isSelected ? NAME_STYLES.chosen : NAME_STYLES.harbor;
  const dot = isSmall ? 'h-3 w-3 border' : 'h-3.5 w-3.5 border-2';
  return (
    <div
      className="chart-moving absolute left-0 top-0"
      style={{ transform: `translate(${spot.x}px, ${spot.y}px)`, zIndex: isSelected ? 2 : 1 }}
    >
      <div className="group absolute h-0 w-0 cursor-pointer">
        <span className="absolute -left-3 -top-3 flex h-6 w-6 items-center justify-center">
          <span
            className={`rounded-full border-white bg-red-600 transition-[width,height] duration-base ease-out ${
              isSelected ? 'h-5 w-5 border-2' : `${dot} group-hover:h-[18px] group-hover:w-[18px]`
            }`}
          />
        </span>
        {offset && (
          <span
            data-harbor={harbor.name}
            className={`chart-label absolute whitespace-nowrap ${style.className}`}
            style={{ left: offset[0], top: offset[1], lineHeight: `${style.height}px` }}
          >
            {text}
          </span>
        )}
      </div>
    </div>
  );
}

function ChartName({ name }) {
  return (
    <span
      className="chart-moving absolute left-0 top-0"
      style={{ transform: `translate(${name.spot.x}px, ${name.spot.y}px)` }}
    >
      <span
        className={`chart-label absolute whitespace-nowrap ${name.style.className}`}
        style={{ transform: `translate(-50%, -50%) rotate(${name.turn}deg)` }}
      >
        {name.text}
      </span>
    </span>
  );
}

/* `layoutFor` takes the chart's size in pixels and returns where things may go on it:
   `frame` for the harbors, `focus` for a chosen one, `area` for marks and names, and
   `blocked`, the boxes something else covers. `closeness` scales how far the chart moves in.
   A press on dots less than `clumpGap` pixels apart moves in on them as a `group`, a list of
   harbor names, instead of choosing one.
   `hasFarNames` off leaves only the dots until the chart moves in, for a chart too small to
   keep each name beside its dot. `hasNeighborNames` off names only the chosen harbor.
   `children` lie over the outlines and under the harbors and names. */
function HarborChart({
  harbors,
  selected,
  group,
  onSelect,
  onSelectGroup,
  layoutFor,
  closeness = 1,
  clumpGap = 0,
  hasFarNames = true,
  hasNeighborNames = true,
  children,
}) {
  const [ref, size] = useElementSize();

  let content = null;
  if (size) {
    const target = selected && HARBOR_POINTS.get(selected.name);
    const isClose = Boolean(target || group);
    const { frame, focus, area, blocked } = layoutFor(size, isClose);
    let view;
    if (target) view = closeUpOf(target, labelOf(selected).closeUp * closeness, focus);
    else if (group) {
      view = groupViewOf(
        group.map((name) => HARBOR_POINTS.get(name)),
        frame,
        GROUP_GAP_PX
      );
    } else view = overviewOf([...HARBOR_POINTS.values()], frame, size.height);

    const marks = harbors
      .filter((harbor) => HARBOR_POINTS.has(harbor.name))
      .map((harbor) => {
        const isSelected = harbor.name === selected?.name;
        return {
          key: harbor.name,
          harbor,
          isSelected,
          text: labelText(harbor, isClose),
          spot: placeIn(view, HARBOR_POINTS.get(harbor.name)),
          side: labelOf(harbor).side,
          rank: isSelected ? -1 : RANK.indexOf(harbor.name),
          ...(isSelected ? NAME_STYLES.chosen : NAME_STYLES.harbor),
        };
      })
      .filter(({ spot }) => spot.x > area.left && !blocked.some((box) => isWithin(box, spot)));

    const names = (isClose ? CLOSE_LABELS : FAR_LABELS).map((label) => {
      const style = label.isWater ? NAME_STYLES.water : NAME_STYLES.state;
      return {
        key: `${label.name} ${label.x}`,
        text: label.name,
        isWater: label.isWater,
        spot: placeIn(view, label),
        turn: label.turn,
        style,
        font: style.font,
        height: style.height,
      };
    });
    // Sorted in a copy: moving the marks themselves would cut their motion short.
    const isNamed = (mark) => (isClose ? mark.isSelected || hasNeighborNames : hasFarNames);
    // An unnamed dot still keeps names off itself.
    const named = marks.map((mark) => (isNamed(mark) ? mark : { ...mark, text: '' }));
    const ranked = [...named].sort((a, b) => a.rank - b.rank);
    const placed = placeNames({
      marks: ranked,
      names: isClose || hasFarNames ? names : [],
      lines: LANE_POINTS.map((point) => placeIn(view, point)),
      routeLines: hasNeighborNames ? [] : ROUTE_POINTS.map((point) => placeIn(view, point)),
      area,
      blocked,
    });

    /* Presses land here whichever mark they hit, since the dots can overlap. A name is certain;
       otherwise the nearest dot counts, unless others are too close to it to tell apart. */
    const press = (event) => {
      const name = event.target.closest('[data-harbor]')?.dataset.harbor;
      if (name) {
        onSelect(name);
        return;
      }
      const box = event.currentTarget.getBoundingClientRect();
      const spot = { x: event.clientX - box.left, y: event.clientY - box.top };
      const nearest = nearestMark(marks, spot);
      if (Math.hypot(nearest.spot.x - spot.x, nearest.spot.y - spot.y) > TAP_REACH_PX) return;
      const clump = clumpOf(marks, nearest, clumpGap);
      if (clump.length > 1) onSelectGroup(clump.map((mark) => mark.key));
      else onSelect(nearest.key);
    };

    // The outlines end at the chart's right side, so a wider screen fades them out there.
    const end = placeIn(view, { x: CHART_UNITS, y: 0 }).x;

    /* The keyboard and screen readers use the list of harbors beside the chart, which does
       the same thing; the chart is hidden from both so each harbor is met once. */
    content = (
      <div className="absolute inset-0 isolate bg-chart-water" onClick={press} aria-hidden="true">
        <Outlines view={view} selected={selected} />
        {end < size.width && (
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(90deg, rgb(var(--surface) / 0) ${end - EDGE_FADE_PX}px, rgb(var(--surface)) ${end}px)`,
            }}
          />
        )}
        {children}
        {names
          .filter((name) => placed.has(name.key))
          .map((name) => (
            <ChartName key={name.key} name={name} />
          ))}
        {marks.map((mark) => (
          <HarborMark
            key={mark.key}
            harbor={mark.harbor}
            text={mark.text}
            spot={mark.spot}
            offset={placed.get(mark.key)}
            isSelected={mark.isSelected}
            isSmall={view.scale < 0.5}
          />
        ))}
      </div>
    );
  }

  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden">
      {content}
    </div>
  );
}

export default HarborChart;
