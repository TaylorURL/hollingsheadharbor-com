import { Link } from 'react-router-dom';
import Icon from '../icons/Icon';

/* Keep this trail the same as the page's BreadcrumbList: search results show that
   list in place of the URL. */
function Breadcrumbs({ trail }) {
  const crumbs = [{ name: 'Home', path: '/' }, ...trail];
  const last = crumbs.length - 1;

  return (
    <nav aria-label="Breadcrumb">
      <ol className="container-page flex flex-wrap items-center gap-1.5 text-caption text-ink-muted">
        {crumbs.map((crumb, index) => (
          <li key={crumb.path} className="flex items-center gap-1.5">
            {index > 0 && <Icon name="chevron-right" className="h-3.5 w-3.5 text-ink-subtle" />}
            {index === last ? (
              <span aria-current="page" className="py-3 text-ink-body">
                {crumb.name}
              </span>
            ) : (
              <Link
                to={crumb.path}
                className="pressable inline-flex min-h-control items-center pr-1 underline-offset-4 hover:underline"
              >
                {crumb.name}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export default Breadcrumbs;
