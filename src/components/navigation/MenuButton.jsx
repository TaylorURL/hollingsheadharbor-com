function MenuButton({ isOpen, onToggle, controls, ref }) {
  const bar = 'absolute left-0 h-0.5 w-6 bg-current transition duration-base ease-out';
  return (
    <button
      ref={ref}
      type="button"
      onClick={onToggle}
      aria-label={isOpen ? 'Close Menu' : 'Open Menu'}
      aria-expanded={isOpen}
      aria-controls={controls}
      className="pressable -mr-2.5 flex h-11 w-11 items-center justify-center text-accent lg:hidden"
    >
      <span className="relative block h-4 w-6" aria-hidden="true">
        <span className={`${bar} top-0 ${isOpen ? 'translate-y-[7px] rotate-45' : ''}`} />
        <span className={`${bar} top-[7px] ${isOpen ? 'opacity-0' : ''}`} />
        <span className={`${bar} top-[14px] ${isOpen ? '-translate-y-[7px] -rotate-45' : ''}`} />
      </span>
    </button>
  );
}

export default MenuButton;
