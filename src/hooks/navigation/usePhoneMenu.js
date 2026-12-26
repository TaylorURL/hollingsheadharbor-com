import { useEffect, useRef, useState } from 'react';

const DESKTOP_QUERY = '(min-width: 1024px)';

/* The open phone menu holds the page behind it still. Turning to a wide screen closes it, so
   the page is not left locked with no button to free it. */
export default function usePhoneMenu(onMenuChange) {
  const [isOpen, setIsOpen] = useState(false);
  const buttonRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;
    const root = document.documentElement;
    const wide = window.matchMedia(DESKTOP_QUERY);
    const close = () => setIsOpen(false);
    const onKey = (event) => {
      if (event.key !== 'Escape') return;
      buttonRef.current?.focus();
      close();
    };
    root.style.overflow = 'hidden';
    onMenuChange(true);
    wide.addEventListener('change', close);
    document.addEventListener('keydown', onKey);
    return () => {
      root.style.overflow = '';
      onMenuChange(false);
      wide.removeEventListener('change', close);
      document.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onMenuChange]);

  return { isOpen, setIsOpen, buttonRef };
}
