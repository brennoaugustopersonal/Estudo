import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(<App />);

// PWA: registra o service worker para instalabilidade e suporte offline.
// Falhas de registro não impactam o app — é enhancement progressivo.
if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch((erro) => {
      console.warn('Service worker não registrado:', erro);
    });
  });
}
