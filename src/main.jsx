import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/index.css';
import App from './App.jsx';
import { loadPage } from './views/PageViews';

// The text in index.html stays up until the first page can replace it whole.
loadPage(window.location.pathname).then(() =>
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <App />
    </StrictMode>
  )
);
