import { Link } from 'react-router-dom';

function HiringSection() {
  return (
    <section className="border-t border-line bg-surface">
      <div className="container-page flex flex-col items-start gap-4 py-7 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="font-display text-xl font-bold md:text-2xl">
          We are hiring wheelmen and deckhands
        </h2>
        <Link to="/careers" className="btn-outline">
          See Open Positions
        </Link>
      </div>
    </section>
  );
}

export default HiringSection;
