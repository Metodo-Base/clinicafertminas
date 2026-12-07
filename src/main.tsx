import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import LinksPage from './LinksPage.tsx';
import './index.css';

// /links é a página da bio do Instagram; o resto do site continua no App.
const isLinksPage = window.location.pathname.replace(/\/+$/, '') === '/links';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {isLinksPage ? <LinksPage /> : <App />}
  </StrictMode>,
);
