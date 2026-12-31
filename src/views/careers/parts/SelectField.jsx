import Icon from '../../../components/icons/Icon';
import useFieldID from '../../../hooks/applications/useFieldID';
import { controlClasses, describedBy } from '../../../utils/applications/FieldUtility';
import { FieldShell } from './FieldShell';

export function SelectField({
  name,
  label,
  value,
  onChange,
  options,
  required,
  error,
  hint,
  placeholder = 'Select…',
  ...rest
}) {
  const id = useFieldID(name);
  return (
    <FieldShell id={id} label={label} required={required} error={error} hint={hint}>
      <div className="relative">
        <select
          id={id}
          name={name}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-invalid={error ? 'true' : undefined}
          aria-required={required ? 'true' : undefined}
          aria-describedby={describedBy(id, hint, error) || undefined}
          className={controlClasses(Boolean(error), 'cursor-pointer appearance-none pr-10')}
          {...rest}
        >
          <option value="">{placeholder}</option>
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <Icon
          name="chevron-down"
          className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
        />
      </div>
    </FieldShell>
  );
}
