import { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import HarborList from '../harbors/HarborList';
import LazyHarborChart from '../harbors/LazyHarborChart';
import HARBORS from '../../constants/harbors/HarborConstants.json';
import { harborPath } from '../../utils/harbors/HarborLinkUtility';
import { stateName } from '../../utils/harbors/HarborNameUtility';

// Room for the names left and right of the outermost harbors.
const chartLayout = ({ width, height }) => {
  const isSmall = width < 520;
  const end = isSmall ? 28 : 44;
  return {
    frame: {
      left: isSmall ? 40 : 100,
      right: width - (isSmall ? 70 : 110),
      top: end,
      bottom: height - end,
    },
    focus: { x: width / 2, y: height / 2 },
    area: { left: 6, right: width - 6, top: 6, bottom: height - 6 },
    blocked: [],
  };
};

function HarborNote({ harbor }) {
  if (!harbor)
    return <p className="pt-3 text-base text-ink-body">Choose a harbor to see its waterway.</p>;
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-6 pt-1">
      <p className="pt-2 text-base text-ink-body lg:pt-0">
        <span className="mr-3 font-semibold text-ink">
          {harbor.city}, {stateName(harbor.state)}
        </span>
        {harbor.waterway}
      </p>
      <Link to={harborPath(harbor.name)} className="text-link flex min-h-control items-center">
        Open on the Full Map
      </Link>
    </div>
  );
}

/* The harbors and their chart, for every page but home, whose own chart is the full one. */
function HarborMenu({ isWide = false }) {
  const [selectedName, setSelectedName] = useState(null);
  const selected = HARBORS.find((harbor) => harbor.name === selectedName) ?? null;
  const chartRef = useRef(null);

  // On a phone the chart sits above the list, so a choice brings it into view.
  const toggle = (name) => {
    setSelectedName((open) => (open === name ? null : name));
    if (!isWide) {
      requestAnimationFrame(() => chartRef.current?.scrollIntoView({ block: 'nearest' }));
    }
  };

  return (
    <div
      className={
        isWide
          ? 'container-page grid h-full grid-cols-[27rem_1fr] xl:grid-cols-[36rem_1fr]'
          : 'md:grid md:grid-cols-2 md:gap-6'
      }
    >
      <div
        ref={chartRef}
        className={`relative border-line md:order-last ${
          isWide
            ? 'border-x'
            : 'mb-4 h-64 border max-md:-mx-4 max-md:border-x-0 max-md:sm:-mx-6 md:mb-0 md:h-auto'
        }`}
      >
        <LazyHarborChart
          harbors={HARBORS}
          selected={selected}
          onSelect={toggle}
          layoutFor={chartLayout}
          closeness={0.5}
          hasFarNames={isWide}
          hasNeighborNames={false}
        />
      </div>
      <div className={isWide ? 'py-6 pr-8' : ''}>
        <HarborList selected={selected} onSelect={toggle} />
        <div aria-live="polite">
          <HarborNote harbor={selected} />
        </div>
      </div>
    </div>
  );
}

/* On the home page a choice goes to the chart already there, so the phone menu holds no second
   one. Choosing leaves the menu, because the address changes. */
export function HomeHarborMenu({ selectedName }) {
  const navigate = useNavigate();
  const selected = HARBORS.find((harbor) => harbor.name === selectedName);
  return <HarborList selected={selected} onSelect={(name) => navigate(harborPath(name))} />;
}

export default HarborMenu;
