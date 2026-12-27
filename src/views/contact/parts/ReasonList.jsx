import { Link } from 'react-router-dom';
import { QUOTE_DETAILS } from '../../../constants/quotes/QuoteConstants';

function Reason({ id, title, children }) {
  return (
    <section
      id={id}
      className="grid gap-3 border-b border-line py-6 md:grid-cols-[13rem_1fr] md:gap-8 lg:grid-cols-[18rem_1fr] lg:gap-10 md:py-8"
    >
      <h2 className="font-display text-2xl font-bold">{title}</h2>
      <div className="text-prose text-ink-body">{children}</div>
    </section>
  );
}

function ReasonList() {
  return (
    <div className="mt-6 border-t border-line-strong md:mt-9">
      <Reason title="Quote a move">
        <p>Have four things ready. They decide the routing and the equipment.</p>
        <dl className="mt-4 grid gap-x-10 gap-y-2.5 sm:grid-cols-2">
          {QUOTE_DETAILS.map((item) => (
            <div key={item.term} className="md:max-xl:block flex flex-wrap gap-x-2">
              <dt className="font-semibold text-ink">{item.term}:</dt>
              <dd>{item.detail}</dd>
            </div>
          ))}
        </dl>
      </Reason>
      <Reason title="Ask about a move under way">
        <p>Give the boat or barge name to reach the people running it.</p>
      </Reason>
      <Reason id="hiring" title="Work on the boats">
        <p>We are hiring wheelmen and deckhands.</p>
        <Link to="/careers" className="btn-outline mt-4">
          See Open Positions
        </Link>
      </Reason>
    </div>
  );
}

export default ReasonList;
