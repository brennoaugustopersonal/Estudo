import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { ErrorBoundary } from './components/ErrorBoundary';
import { AuthProvider } from './context/AuthContext';
import { CHAVE_CONTEUDO_LIBERADO } from './config/sessaoConteudo';
import './index.css';

// Depois de uma atualização, a página aberta pode pedir um arquivo que saiu do ar: recarrega uma vez.
window.addEventListener('vite:preloadError', (evento) => {
  const chave = 'metaconcursos_recarregou_em';
  const ultima = Number(sessionStorage.getItem(chave) ?? 0);
  if (!navigator.onLine || Date.now() - ultima < 60_000) return;
  evento.preventDefault();
  // Se foi o servidor que recusou o arquivo, a abertura pede uma liberação nova.
  localStorage.removeItem(CHAVE_CONTEUDO_LIBERADO);
  sessionStorage.setItem(chave, String(Date.now()));
  window.location.reload();
});

createRoot(document.getElementById('root')!).render(
  <ErrorBoundary>
    <AuthProvider>
      <App />
    </AuthProvider>
  </ErrorBoundary>
);
