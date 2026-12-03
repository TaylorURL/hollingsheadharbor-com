import { useId } from 'react';

// The id comes from `name` so the error summary can link to the field.
export default function useFieldID(name) {
  const generated = useId();
  return name ? `field-${name}` : generated;
}
