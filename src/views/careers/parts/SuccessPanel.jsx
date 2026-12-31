import { useEffect, useRef } from 'react';
import Icon from '../../../components/icons/Icon';
import { PHONE_DISPLAY, PHONE_NUMBER } from '../../../constants/companies/CompanyConstants';

// `data-sent` tells the careers page to drop its introduction to the form.
export function SuccessPanel({ position, onReset }) {
  const panelRef = useRef(null);
  const headingRef = useRef(null);
  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true });
    panelRef.current?.scrollIntoView({ block: 'start' });
  }, []);

  return (
    <div
      ref={panelRef}
      data-sent=""
      role="status"
      className="scroll-mt-[2rem] pb-16 lg:scroll-mt-[2.5rem] lg:pb-32"
    >
      <Icon name="check-circle" className="h-12 w-12 text-accent" strokeWidth={1.5} />
      <h2
        ref={headingRef}
        tabIndex={-1}
        className="mt-5 font-display text-3xl font-bold text-ink focus:outline-none"
      >
        Application received
      </h2>
      <p className="mt-3 max-w-lg text-lead text-ink-body">
        We have your {position.toLowerCase()} application. Our hiring office will contact you about
        next steps.
      </p>
      <p className="mt-3 max-w-lg text-prose text-ink-body">
        Questions before then? Call{' '}
        <a href={`tel:${PHONE_NUMBER}`} className="text-link whitespace-nowrap">
          {PHONE_DISPLAY}
        </a>
        .
      </p>
      <button type="button" onClick={onReset} className="btn-outline mt-7">
        Submit Another Application
      </button>
    </div>
  );
}
