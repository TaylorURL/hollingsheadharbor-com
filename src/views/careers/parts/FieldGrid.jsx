export function FieldGrid({ children, columns = 2 }) {
  const layout = columns === 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2';
  return <div className={`grid grid-cols-1 gap-x-5 gap-y-6 ${layout}`}>{children}</div>;
}
