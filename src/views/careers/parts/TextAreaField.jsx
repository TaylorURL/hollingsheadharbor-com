import useFieldID from '../../../hooks/applications/useFieldID';
import { controlClasses, describedBy } from '../../../utils/applications/FieldUtility';
import { FieldShell } from './FieldShell';

export function TextAreaField({
  name,
  label,
  value,
  onChange,
  required,
  error,
  hint,
  rows = 4,
  ...rest
}) {
  const id = useFieldID(name);
  return (
    <FieldShell id={id} label={label} required={required} error={error} hint={hint}>
      <textarea
        id={id}
        name={name}
        rows={rows}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={error ? 'true' : undefined}
        aria-required={required ? 'true' : undefined}
        aria-describedby={describedBy(id, hint, error) || undefined}
        className={controlClasses(Boolean(error), 'resize-y')}
        {...rest}
      />
    </FieldShell>
  );
}
