import { createContext } from 'react';

/* Set only while a page is rendered to a file: a function that takes the page's head markup,
   because effects, which write it in the browser, do not run there. */
export const HeadContext = createContext(null);
