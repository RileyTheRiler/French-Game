import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './index.css';
import './i18n';
import LibraryPreferencesProvider from './context/LibraryPreferencesProvider.jsx';
import App from './learning/LingoLift.jsx';
import { registerSW } from 'virtual:pwa-register';

// Allow downloads during play. Never force a new worker over an active turn.
registerSW({ immediate: true });

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <LibraryPreferencesProvider><App /></LibraryPreferencesProvider>
    </BrowserRouter>
  </StrictMode>,
);
