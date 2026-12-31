import { createPortal } from 'react-dom';
import Icon from '../../../components/icons/Icon';
import useCurrentSection from '../../../hooks/scroll/useCurrentSection';

function goToPart(id) {
  document.getElementById(id)?.scrollIntoView({ block: 'start' });
  document.getElementById(`${id}-title`)?.focus({ preventScroll: true });
}

function statusOf(part) {
  if (part.wrong > 0) return `${part.wrong} to fix`;
  if (part.left > 0) return `${part.left} to go`;
  return 'Done';
}

const statusTone = (part) => (part.wrong > 0 ? 'text-danger-ink font-semibold' : 'text-ink-muted');

function PartList({ parts, current }) {
  return (
    <nav aria-label="Parts of the Application">
      <p className="text-base font-semibold text-ink">Your Application</p>
      <ol className="mt-3">
        {parts.map((part, index) => {
          const isCurrent = index === current;
          return (
            <li key={part.id}>
              <button
                type="button"
                aria-current={isCurrent ? 'step' : undefined}
                onClick={() => goToPart(part.id)}
                className={`pressable flex min-h-control w-full items-center gap-3 border-l-2 py-1.5 pl-4 text-left text-base hover:text-accent ${
                  isCurrent
                    ? 'border-accent font-semibold text-accent'
                    : 'border-line text-ink-body'
                }`}
              >
                <span className="flex-1">{part.title}</span>
                <span className={`figure-tabular text-caption font-normal ${statusTone(part)}`}>
                  {part.left === 0 && part.wrong === 0 ? (
                    <>
                      <Icon name="check" className="h-5 w-5 text-accent" strokeWidth={2.25} />
                      <span className="sr-only">Done</span>
                    </>
                  ) : (
                    statusOf(part)
                  )}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

function segmentTone(part, isCurrent) {
  if (part.wrong > 0) return 'bg-danger';
  if (part.left === 0) return 'bg-accent';
  return isCurrent ? 'bg-navy-400' : 'bg-navy-100';
}

// Stays under the header while the form scrolls.
function PartBar({ parts, current }) {
  const part = parts[current];
  return (
    <div className="sticky top-[var(--header-offset)] z-10 -mx-4 border-b border-line bg-surface px-4 pb-3 pt-2.5 sm:-mx-6 sm:px-6 md:top-[var(--header-offset-wide)] lg:hidden">
      <p className="flex items-baseline justify-between gap-3 text-label">
        <span className="min-w-0 truncate text-ink">
          <span className="font-normal text-ink-muted">
            Part {current + 1} of {parts.length}:
          </span>{' '}
          {part.title}
        </span>
        <span className={`figure-tabular shrink-0 font-normal ${statusTone(part)}`}>
          {statusOf(part)}
        </span>
      </p>
      <div className="mt-2 grid grid-cols-5 gap-1" aria-hidden="true">
        {parts.map((item, index) => (
          <span
            key={item.id}
            className={`h-1 rounded-full transition-colors duration-base ${segmentTone(item, index === current)}`}
          />
        ))}
      </div>
    </div>
  );
}

/* Shows where an applicant is: a bar over the form on a phone, and on a wide screen a list
   placed in `slot`, the element beside the form. */
export function FormProgress({ parts, ids, slot }) {
  const current = useCurrentSection(ids);
  return (
    <>
      <PartBar parts={parts} current={current} />
      {slot && createPortal(<PartList parts={parts} current={current} />, slot)}
    </>
  );
}
