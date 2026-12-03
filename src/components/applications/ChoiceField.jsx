import useFieldID from '../../hooks/applications/useFieldID';
import { describedBy } from '../../utils/applications/FieldUtility';
import { FieldHint } from './FieldHint';
import { FieldError } from './FieldError';

// Buttons, not a select, so a long form shows at a glance which questions are answered.
export function ChoiceField({
  name,
  label,
  value,
  onChange,
  options = ['Yes', 'No'],
  required,
  error,
  hint,
}) {
  const id = useFieldID(name);
  return (
    <fieldset id={id} aria-describedby={describedBy(id, hint, error) || undefined}>
      <legend className="mb-2 block text-sm font-semibold text-accent-strong">
        {label}
        {required && (
          <span className="ml-1 text-accent-contrast" aria-hidden="true">
            *
          </span>
        )}
      </legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => {
          const isSelected = value === option;
          return (
            <button
              key={option}
              type="button"
              onClick={() => onChange(option)}
              aria-pressed={isSelected}
              className={`pressable min-h-control rounded-control border px-4 py-3 text-control font-semibold ${
                isSelected
                  ? 'border-accent bg-accent text-ink-on-accent hover:border-accent-strong hover:bg-accent-strong'
                  : `bg-surface-field text-accent hover:border-line-strong hover:bg-surface-accent ${
                      error ? 'border-danger' : 'border-line-field'
                    }`
              }`}
            >
              {option}
            </button>
          );
        })}
      </div>
      {hint && <FieldHint id={`${id}-hint`}>{hint}</FieldHint>}
      {error && <FieldError id={`${id}-error`}>{error}</FieldError>}
    </fieldset>
  );
}
