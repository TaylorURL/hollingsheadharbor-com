import Icon from '../icons/Icon';
import useScrolledPast from '../../hooks/scroll/useScrolledPast';

const VISIBILITY_THRESHOLD_PX = 400;

/* Sits between the page and the footer and sticks to the bottom of the window until the footer
   arrives. Only a window with room beside the page shows it, so it never covers a field. */
function BackToTop() {
  const isVisible = useScrolledPast(VISIBILITY_THRESHOLD_PX);

  const scrollToTop = () => window.scrollTo({ top: 0 });

  return (
    <div className="pointer-events-none sticky bottom-6 z-sticky hidden h-0 items-end justify-end pr-6 min-[1400px]:flex">
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Back to Top"
        className={`pressable pointer-events-auto flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-line-strong bg-surface text-accent hover:border-accent ${
          isVisible ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        <Icon name="arrow-up" className="h-5 w-5" />
      </button>
    </div>
  );
}

export default BackToTop;
