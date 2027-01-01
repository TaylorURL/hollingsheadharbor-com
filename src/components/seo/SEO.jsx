import { useContext, useEffect } from 'react';
import { HeadContext } from '../../context/seo/HeadContext';
import { PAGE_TAG, headMarkup } from '../../utils/seo/HeadMarkupUtility';

/* Each page sets its own head: the router never reloads the document, so the head the first
   page arrived with would describe every page after it. */
function SEO({ meta }) {
  const markup = headMarkup(meta);
  useContext(HeadContext)?.(markup);

  useEffect(() => {
    document.head.querySelectorAll(`[${PAGE_TAG}]`).forEach((tag) => tag.remove());
    document.head.insertAdjacentHTML('beforeend', markup);
  }, [markup]);

  return null;
}

export default SEO;
