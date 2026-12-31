import { PARTS } from '../../../constants/applications/ApplicationFormConstants';
import {
  ERROR_ORDER,
  anchorId,
  labelForError,
  partOf,
} from '../../../utils/applications/ApplicationErrorUtility';

function goToField(errorKey) {
  const element = document.getElementById(anchorId(errorKey));
  const control = element?.tagName === 'FIELDSET' ? element.querySelector('button') : element;
  control?.focus({ preventScroll: true });
  control?.scrollIntoView({ block: 'center' });
}

const LISTED_ERRORS_MAX = 6;

/* A few errors are listed one by one. Past that, one line per part: a list of thirty fields
   would push the form itself off the screen. */
export function ErrorSummary({ errors, ref }) {
  const keys = ERROR_ORDER.filter((key) => errors[key]);
  if (keys.length === 0) return null;

  const lines =
    keys.length <= LISTED_ERRORS_MAX
      ? keys.map((key) => ({ key, label: labelForError(key), note: errors[key] }))
      : PARTS.map((part, index) => {
          const inPart = keys.filter((key) => partOf(key) === index);
          return { key: inPart[0], label: part.title, note: `${inPart.length} to fix` };
        }).filter((line) => line.key);

  return (
    <div
      ref={ref}
      role="alert"
      tabIndex={-1}
      className="mt-6 scroll-mt-[5.5rem] border-l-2 border-danger bg-danger-surface px-5 py-4 focus:outline-none lg:mt-0 lg:scroll-mt-[2rem]"
    >
      <p className="text-base font-semibold text-danger-ink">
        {keys.length === 1
          ? 'One answer needs fixing before we can take this application.'
          : `${keys.length} answers need fixing before we can take this application.`}
      </p>
      <ul className="mt-1.5">
        {lines.map((line) => (
          <li key={line.key}>
            <a
              href={`#${anchorId(line.key)}`}
              onClick={(event) => {
                event.preventDefault();
                goToField(line.key);
              }}
              className="pressable flex min-h-control flex-wrap items-center gap-x-3 py-1.5 text-base text-ink-body md:min-h-0"
            >
              <span className="font-semibold text-accent underline decoration-accent/35 underline-offset-4">
                {line.label}
              </span>
              <span>{line.note}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
