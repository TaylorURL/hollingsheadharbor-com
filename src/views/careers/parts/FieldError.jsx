import Icon from '../../../components/icons/Icon';

/* Not an alert by default: a failed submit shows many at once, and the summary at the top
   announces them. Use `announce` for an error that appears outside a submit. */
export function FieldError({ id, announce, children }) {
  return (
    <p
      id={id}
      role={announce ? 'alert' : undefined}
      className="mt-2 flex items-center gap-2 text-caption font-medium text-danger-ink"
    >
      <Icon name="close" className="h-4 w-4 shrink-0" />
      {children}
    </p>
  );
}
