import { FieldHint } from './FieldHint';
import { FieldError } from './FieldError';

export function FieldShell({ id, label, required, error, hint, announceError, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold text-accent-strong">
        {label}
        {required && (
          <span className="ml-1 text-accent-contrast" aria-hidden="true">
            *
          </span>
        )}
      </label>
      {children}
      {hint && <FieldHint id={`${id}-hint`}>{hint}</FieldHint>}
      {error && (
        <FieldError id={`${id}-error`} announce={announceError}>
          {error}
        </FieldError>
      )}
    </div>
  );
}
