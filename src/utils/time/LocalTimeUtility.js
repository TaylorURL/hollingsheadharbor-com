/* Dates are read in the company's time zone, so the footer year turns over when the
   company's does, not on the visitor's clock. */
const ZONE = 'America/Chicago';

export function currentYear() {
  return Number(
    new Intl.DateTimeFormat('en-CA', { timeZone: ZONE, year: 'numeric' }).format(new Date())
  );
}
