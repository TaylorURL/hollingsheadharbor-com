import HARBORS from '../../constants/harbors/HarborConstants.json';
import { SERVICE_AREAS } from '../../constants/companies/CompanyConstants';
import { shortHarborName } from '../../utils/harbors/HarborNameUtility';

// Grouped by state in SERVICE_AREAS order; a state with no harbors is left out.
const HARBORS_BY_STATE = SERVICE_AREAS.map((state) => ({
  ...state,
  harbors: HARBORS.filter((harbor) => harbor.state === state.code),
})).filter((state) => state.harbors.length > 0);

/* The list beside every harbor chart. `idFor` names each button when the page has to find one
   again; leave it out where a second list can be on the page. */
function HarborList({ selected, onSelect, idFor }) {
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
                    id={idFor?.(harbor.name)}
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

export default HarborList;
