import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './styles/index.css';
import App from './App.jsx';
import { loadPage } from './services/loading/PageLoadService';

// From here on the app decides whether a missing chunk reloads the page; index.html reads this.
document.documentElement.dataset.appStarted = '';

/* The page's HTML from the build stays up until the app can replace it whole. It is replaced, not
   hydrated, because the address can choose a harbor the built page doesn't show. */
loadPage(window.location.pathname).then(() =>
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </StrictMode>
  )
);
