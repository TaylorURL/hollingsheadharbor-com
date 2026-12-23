import { useLayoutEffect, useRef, useState } from 'react';

// Returns [ref, { width, height }] in CSS pixels; the size is null until the first layout.
export default function useElementSize() {
  const ref = useRef(null);
  const [size, setSize] = useState(null);

  useLayoutEffect(() => {
    const element = ref.current;
    const measure = () => setSize({ width: element.clientWidth, height: element.clientHeight });
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return [ref, size];
}
