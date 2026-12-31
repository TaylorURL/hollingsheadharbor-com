import useFieldID from '../../../hooks/applications/useFieldID';
import { controlClasses, describedBy } from '../../../utils/applications/FieldUtility';
import { FieldShell } from './FieldShell';

export function TextField({
  name,
  label,
  value,
  onChange,
  type = 'text',
  required,
  error,
  hint,
  ...rest
}) {
  const id = useFieldID(name);
  return (
    <FieldShell id={id} label={label} required={required} error={error} hint={hint}>
      <input
        id={id}
        name={name}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={error ? 'true' : undefined}
        aria-required={required ? 'true' : undefined}
        aria-describedby={describedBy(id, hint, error) || undefined}
        className={controlClasses(Boolean(error))}
        {...rest}
      />
    </FieldShell>
  );
}
