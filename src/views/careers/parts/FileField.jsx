import Icon from '../../../components/icons/Icon';
import useFieldID from '../../../hooks/applications/useFieldID';
import { describedBy } from '../../../utils/applications/FieldUtility';
import { FieldShell } from './FieldShell';

export function FileField({ name, label, file, onChange, accept, hint, error }) {
  const id = useFieldID(name);
  return (
    <FieldShell id={id} label={label} error={error} hint={hint} announceError>
      <div className="flex flex-wrap items-center gap-3">
        <label
          htmlFor={id}
          className="pressable inline-flex min-h-control items-center gap-2 rounded-control border border-line-field bg-surface-field px-4 py-3 text-control font-semibold text-accent hover:border-line-strong hover:bg-surface-accent"
        >
          <Icon name="document" className="h-4 w-4" />
          Choose File
        </label>
        <input
          id={id}
          name={name}
          type="file"
          accept={accept}
          onChange={(event) => onChange(event.target.files?.[0] ?? null)}
          aria-describedby={describedBy(id, hint, error) || undefined}
          className="sr-only"
        />
        {file ? (
          <span className="flex items-center gap-2 text-base text-ink-muted">
            {file.name}
            <button
              type="button"
              onClick={() => onChange(null)}
              className="pressable text-accent-contrast hover:text-danger-ink"
              aria-label="Remove Attached File"
            >
              <Icon name="close" className="h-4 w-4" />
            </button>
          </span>
        ) : (
          <span className="text-base text-ink-muted">No file chosen</span>
        )}
      </div>
    </FieldShell>
  );
}
