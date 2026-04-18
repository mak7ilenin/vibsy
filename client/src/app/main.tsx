import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import '@/shared/styles/global.css';
import App from './App';
import { ThemeProvider } from '@/features/theme/ThemeProvider';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider defaultTheme="system" storageKey="vite-ui-theme">
      <App />
    </ThemeProvider>
  </StrictMode>
)
