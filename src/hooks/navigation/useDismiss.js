import { useEffect } from 'react';

/* While `isOpen`, Escape calls `onDismiss(true)`, and a press or focus outside `ref` calls
   `onDismiss(false)`. The argument says whether focus should go back to the opener. */
export default function useDismiss(ref, isOpen, onDismiss) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (event) => event.key === 'Escape' && onDismiss(true);
    const onOutside = (event) => !ref.current?.contains(event.target) && onDismiss(false);
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onOutside);
    document.addEventListener('focusin', onOutside);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onOutside);
      document.removeEventListener('focusin', onOutside);
    };
  }, [ref, isOpen, onDismiss]);
}
