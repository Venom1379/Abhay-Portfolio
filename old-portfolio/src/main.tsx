import { lazy, StrictMode, Suspense, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { resolveRoute, type AppRoute } from './utils/navigation';

const PrimaryApp = lazy(async () => {
  await import('./styles/index.css');
  return import('./App');
});

const AllProjectsPage = lazy(async () => {
  await import('./styles/index.css');
  return import('./components/AllProjectsPage');
});

const Pro2App = lazy(() => import('./pro2/Pro2App'));
const Pro2AllProjects = lazy(() => import('./pro2/Pro2AllProjects'));

function RouterRoot() {
  const [route, setRoute] = useState<AppRoute>(() => resolveRoute());

  useEffect(() => {
    const handleRouteChange = () => setRoute(resolveRoute());
    window.addEventListener('popstate', handleRouteChange);
    window.addEventListener('app:navigate', handleRouteChange);
    return () => {
      window.removeEventListener('popstate', handleRouteChange);
      window.removeEventListener('app:navigate', handleRouteChange);
    };
  }, []);

  let content = <PrimaryApp />;
  if (route === 'projects') content = <AllProjectsPage />;
  else if (route === 'pro2') content = <Pro2App />;
  else if (route === 'pro2-projects') content = <Pro2AllProjects />;

  return <Suspense fallback={null}>{content}</Suspense>;
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterRoot />
  </StrictMode>
);
