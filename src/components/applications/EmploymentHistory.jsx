import { useEffect, useRef, useState } from 'react';

const ADD_BUTTON_ID = 'add-employer';

/* Shows the most recent employer and opens the others one at a time. The form keeps every
   slot, so a slot never opened is still sent, empty. Removing one empties it. */
export function EmploymentHistory({ employers, onChange, renderEmployer }) {
  const [shown, setShown] = useState(1);
  const focusNext = useRef(null);

  useEffect(() => {
    if (!focusNext.current) return;
    document.getElementById(focusNext.current)?.focus();
    focusNext.current = null;
  }, [shown]);

  const add = () => {
    focusNext.current = `field-employer${shown}-name`;
    setShown(shown + 1);
  };

  const removeLast = () => {
    const index = shown - 1;
    for (const field of Object.keys(employers[index])) onChange(index, field, '');
    focusNext.current = ADD_BUTTON_ID;
    setShown(index);
  };

  const left = employers.length - shown;

  return (
    <>
      {employers.slice(0, shown).map((_, index) => (
        <div key={index} className={index > 0 ? 'border-t border-line pt-6' : undefined}>
          {renderEmployer(
            index,
            index > 0 && index === shown - 1 ? (
              <button
                type="button"
                onClick={removeLast}
                className="text-link flex min-h-control items-center"
              >
                Remove
              </button>
            ) : null
          )}
        </div>
      ))}
      {left > 0 && (
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line pt-6">
          <button id={ADD_BUTTON_ID} type="button" onClick={add} className="btn-outline px-5">
            Add Another Employer
          </button>
          <span className="text-caption text-ink-muted">Optional. You can add {left} more.</span>
        </div>
      )}
    </>
  );
}
