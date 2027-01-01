import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from '../../App';
import { HeadContext } from '../../context/seo/HeadContext';
import { loadPage } from '../loading/PageLoadService';

/* The page at `pathname` as { head, body } HTML, for the build to write to a file. An address
   with no page gives the not found page. */
export async function renderPage(pathname) {
  await loadPage(pathname);
  let head = '';
  const body = renderToString(
    <HeadContext value={(markup) => (head = markup)}>
      <StaticRouter location={pathname}>
        <App />
      </StaticRouter>
    </HeadContext>
  );
  return { head, body };
}
