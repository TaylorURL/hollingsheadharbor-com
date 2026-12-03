import useFieldID from '../../hooks/applications/useFieldID';
import { FieldError } from './FieldError';

export function CheckboxField({ name, label, checked, onChange, required, error }) {
  const id = useFieldID(name);
  return (
    <div>
      <label
        htmlFor={id}
        className={`pressable flex items-start gap-3 rounded-control border p-3.5 ${
          checked
            ? 'border-accent bg-surface-accent'
            : `bg-surface-field hover:bg-surface-accent ${
                error ? 'border-danger' : 'border-line-field'
              }`
        }`}
      >
        <input
          id={id}
          name={name}
          type="checkbox"
          checked={checked}
          onChange={(event) => onChange(event.target.checked)}
          aria-invalid={error ? 'true' : undefined}
          aria-required={required ? 'true' : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className="mt-1 h-5 w-5 shrink-0 rounded-sm border-line-field"
        />
        <span className="text-sm font-semibold text-accent-strong">
          {label}
          {required && (
            <span className="ml-1 text-accent-contrast" aria-hidden="true">
              *
            </span>
          )}
        </span>
      </label>
      {error && <FieldError id={`${id}-error`}>{error}</FieldError>}
    </div>
  );
}
