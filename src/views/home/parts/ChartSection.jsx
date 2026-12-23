import { useRef, useState } from 'react';
import LazyHarborChart from '../../../components/harbors/LazyHarborChart';
import Icon from '../../../components/icons/Icon';
import useMediaQuery from '../../../hooks/layout/useMediaQuery';
import HARBORS from '../../../constants/harbors/HarborConstants.json';
import {
  CONTACT_EMAIL,
  PHONE_NUMBER,
  SERVICE_AREAS,
} from '../../../constants/companies/CompanyConstants';
import { shortHarborName } from '../../../utils/harbors/HarborNameUtility';

const WIDE_QUERY = '(min-width: 1024px)';

/* The text column's right edge on a wide screen: the page's own margin plus the column.
   Keep the two widths matched to the column's below and to .chart-veil. */
const PAGE_MAX_PX = 1280;
const PAGE_PADDING_PX = 32;
const TEXT_COLUMN_PX = 500;
const SMALL_TEXT_COLUMN_PX = 416;

// The chosen harbor's details, in the lower right of a wide screen.
const DETAIL_WIDTH_PX = 384;
const DETAIL_HEIGHT_PX = 236;
const DETAIL_MARGIN_PX = 32;

const EDGE_PX = 6;

function wideLayout({ width, height }, isClose) {
  const isSmall = width < PAGE_MAX_PX;
  const margin = Math.max(0, (width - PAGE_MAX_PX) / 2) + PAGE_PADDING_PX;
  const column = margin + (isSmall ? SMALL_TEXT_COLUMN_PX : TEXT_COLUMN_PX);
  const frame = {
    left: column + 96,
    right: Math.min(width, 1720) - (isSmall ? 72 : 104),
    top: 64,
    bottom: height - 64,
  };

  // The chart can be taller than the screen; the details stay on the part in view.
  const headerHeight = document.querySelector('.site-header')?.offsetHeight ?? 0;
  const visible = Math.min(height, window.innerHeight - headerHeight);
  const detail = {
    left: width - margin - DETAIL_WIDTH_PX - EDGE_PX,
    right: width - margin + EDGE_PX,
    top: visible - DETAIL_MARGIN_PX - DETAIL_HEIGHT_PX - EDGE_PX,
    bottom: visible,
  };
  return {
    frame,
    focus: { x: (frame.left + frame.right) / 2, y: detail.top * 0.6 },
    area: {
      left: column + EDGE_PX,
      right: width - EDGE_PX,
      top: EDGE_PX,
      bottom: height - EDGE_PX,
    },
    blocked: isClose ? [detail] : [],
  };
}

const narrowLayout = ({ width, height }, isClose) => ({
  frame: {
    left: 74,
    right: width - 94,
    top: isClose ? 36 : 16,
    bottom: height - (isClose ? 36 : 16),
  },
  focus: { x: width / 2, y: height / 2 },
  area: { left: EDGE_PX, right: width - EDGE_PX, top: EDGE_PX, bottom: height - EDGE_PX },
  blocked: [],
});

const NARROW_CLOSENESS = 0.8;

// Dots closer than this can't be told apart by thumb.
const CLUMP_GAP_PX = 16;

const harborButtonId = (name) => `harbor-${name.toLowerCase().replace(/[^a-z]+/g, '-')}`;

// Grouped by state in SERVICE_AREAS order; a state with no harbors is left out.
const HARBORS_BY_STATE = SERVICE_AREAS.map((state) => ({
  ...state,
  harbors: HARBORS.filter((harbor) => harbor.state === state.code),
})).filter((state) => state.harbors.length > 0);

const stateName = (code) => SERVICE_AREAS.find((state) => state.code === code)?.name ?? code;

function HarborList({ selected, onSelect }) {
  return (
    <ul className="border-t border-line-strong" aria-label="Harbors by State">
      {HARBORS_BY_STATE.map((state) => (
        <li
          key={state.code}
          className="flex border-b border-line lg:min-h-[2.5rem] lg:items-center"
        >
          <span className="w-[5.75rem] shrink-0 py-2.5 text-base text-ink-muted lg:w-28 lg:py-0">
            {state.name}
          </span>
          <ul className="flex flex-wrap gap-x-1">
            {state.harbors.map((harbor) => {
              const isSelected = harbor.name === selected?.name;
              return (
                <li key={harbor.name}>
                  <button
                    type="button"
                    id={harborButtonId(harbor.name)}
                    data-harbor-button=""
                    aria-pressed={isSelected}
                    onClick={() => onSelect(harbor.name)}
                    className={`pressable flex min-h-control items-center gap-2 rounded-sm px-2 text-base font-semibold lg:min-h-[2.25rem] ${
                      isSelected
                        ? 'bg-accent text-ink-on-accent'
                        : 'text-accent hover:bg-surface-accent'
                    }`}
                  >
                    <span
                      className="h-2 w-2 shrink-0 rounded-full bg-red-600 ring-1 ring-white"
                      aria-hidden="true"
                    />
                    {shortHarborName(harbor)}
                  </button>
                </li>
              );
            })}
          </ul>
        </li>
      ))}
    </ul>
  );
}

function ShowAllButton({ onClear, ...props }) {
  return (
    <button
      type="button"
      onClick={onClear}
      className="text-link mt-1 flex min-h-control w-full items-center justify-center lg:-mb-2"
      {...props}
    >
      Show All {HARBORS.length} Harbors
    </button>
  );
}

/* Its two controls are out of the plain tab order: tabThrough reaches them right after the
   chosen harbor's button in the list. */
function HarborDetail({ harbor, onClear }) {
  return (
    <div className="container-page py-5 lg:rounded-md lg:border lg:border-line-strong lg:bg-surface lg:p-5">
      <h2 className="font-display text-2xl font-bold">{harbor.name}</h2>
      <p className="mt-1 text-base text-ink-body">
        {harbor.city}, {stateName(harbor.state)}
      </p>
      {harbor.waterway && <p className="text-base text-ink-body">{harbor.waterway}</p>}
      <a
        href={`tel:${PHONE_NUMBER}`}
        tabIndex={-1}
        data-harbor-detail=""
        className="btn-secondary mt-4 w-full px-4"
      >
        <Icon name="phone" className="h-4 w-4 shrink-0" />
        Call About Cargo From {harbor.city}
      </a>
      <ShowAllButton onClear={onClear} tabIndex={-1} data-harbor-detail="" />
    </div>
  );
}

/* Tab goes from the chosen harbor to its details, then on through the list, though on screen
   the details sit elsewhere. */
function tabThrough(event) {
  if (event.key !== 'Tab') return;
  const section = event.currentTarget;
  const details = [...section.querySelectorAll('[data-harbor-detail]')];
  if (details.length === 0) return;
  const harbors = [...section.querySelectorAll('[data-harbor-button]')];
  const chosen = harbors.findIndex((button) => button.getAttribute('aria-pressed') === 'true');
  const stops = [...harbors.slice(0, chosen + 1), ...details, ...harbors.slice(chosen + 1)];
  const at = stops.indexOf(document.activeElement);
  if (at === -1) return;

  const next = stops[at + (event.shiftKey ? -1 : 1)];
  if (next) {
    event.preventDefault();
    next.focus();
  } else if (!event.shiftKey) {
    // The browser moves on from here, past the list.
    harbors.at(-1).focus({ preventScroll: true });
  }
}

function ChartSection() {
  const [selectedName, setSelectedName] = useState(null);
  const [group, setGroup] = useState(null);
  const isWide = useMediaQuery(WIDE_QUERY);
  const chartRef = useRef(null);
  const selected = HARBORS.find((harbor) => harbor.name === selectedName) ?? null;

  // Below a wide screen the chart sits above the list, so a choice brings it into view.
  const show = (name, names) => {
    setSelectedName(name);
    setGroup(names);
    if (!isWide) {
      requestAnimationFrame(() => chartRef.current?.scrollIntoView({ block: 'nearest' }));
    }
  };

  const select = (name) => show(name, null);

  // The button that called this goes away, so focus returns to the harbor it was showing.
  const clear = () => {
    const name = selectedName ?? group[0];
    document.getElementById(harborButtonId(name))?.focus({ preventScroll: true });
    setSelectedName(null);
    setGroup(null);
  };

  return (
    <section
      onKeyDown={tabThrough}
      className="relative border-b border-line pt-[var(--header-offset)] md:pt-[var(--header-offset-wide)] lg:min-h-[min(100svh,60rem)] lg:pb-12 xl:pb-14"
    >
      <div className="container-page pointer-events-none relative z-10 lg:pt-12 xl:pt-14">
        <div className="pointer-events-auto pt-6 lg:max-w-[26rem] lg:pt-0 xl:max-w-[31.25rem]">
          <h1 className="page-title lg:max-xl:text-[2.75rem]">
            Bulk cargo by water, through 13 harbors in 6 states
          </h1>
          <p className="mt-3 text-lead text-ink-body lg:mt-5">
            We hire out vessels, charter barges and plan shipments. Our harbors sit on the inland
            rivers, the Gulf coast and the Great Lakes.
          </p>
          <div className="mt-6 hidden gap-3 lg:flex">
            <a
              href={`tel:${PHONE_NUMBER}`}
              className={`px-5 ${selected ? 'btn-outline' : 'btn-secondary'}`}
            >
              <Icon name="phone" className="h-4 w-4" />
              Call About Your Cargo
            </a>
            <a href={`mailto:${CONTACT_EMAIL}`} className="btn-outline px-5">
              Email Us
            </a>
          </div>
        </div>
      </div>

      <div
        ref={chartRef}
        className="mt-5 scroll-mb-[calc(var(--rail-offset)+0.5rem)] lg:absolute lg:inset-0 lg:top-[var(--header-offset-wide)] lg:mt-0"
      >
        <div
          className={`relative border-y border-line md:h-96 lg:absolute lg:inset-0 lg:h-auto lg:border-0 ${
            selected || group ? 'h-64' : 'h-56'
          }`}
        >
          <LazyHarborChart
            harbors={HARBORS}
            selected={selected}
            group={isWide ? null : group}
            onSelect={select}
            onSelectGroup={(names) => show(null, names)}
            clumpGap={isWide ? 0 : CLUMP_GAP_PX}
            layoutFor={isWide ? wideLayout : narrowLayout}
            closeness={isWide ? 1 : NARROW_CLOSENESS}
          >
            <div className="chart-veil absolute inset-0 hidden lg:block" />
          </LazyHarborChart>
        </div>
        {/* On a wide screen the details stick to the bottom of the window, so the call button
            shows even when the chart is taller than the screen. */}
        <div className="pointer-events-none lg:absolute lg:bottom-8 lg:right-[max(2rem,calc((100%-var(--page-max-width))/2+2rem))] lg:top-0 lg:flex lg:w-[24rem] lg:items-end">
          <div className="pointer-events-auto lg:sticky lg:bottom-8 lg:w-full" aria-live="polite">
            {selected && <HarborDetail harbor={selected} onClear={clear} />}
            {group && !isWide && <ShowAllButton onClear={clear} />}
          </div>
        </div>
      </div>

      <div className="container-page pointer-events-none relative z-10">
        <div className="pointer-events-auto mt-5 lg:mt-7 lg:max-w-[26rem] xl:max-w-[31.25rem]">
          <p className="mb-2 text-base text-ink-body">
            One connected network of rivers, coast and lakes joins all 13. Choose a harbor to see
            its waterway.
          </p>
          <HarborList selected={selected} onSelect={select} />
        </div>
      </div>
    </section>
  );
}

export default ChartSection;
