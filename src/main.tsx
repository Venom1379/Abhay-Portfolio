import { lazy, StrictMode, Suspense } from 'react';
import { createRoot } from 'react-dom/client';

const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
const isPro2 = pathname === '/pro-2';

const PrimaryApp = lazy(async () => {
  await import('./styles/index.css');
  return import('./App');
});

const Pro2App = lazy(() => import('./pro2/Pro2App'));

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Suspense fallback={null}>
      {isPro2 ? <Pro2App /> : <PrimaryApp />}
    </Suspense>
  </StrictMode>
);
