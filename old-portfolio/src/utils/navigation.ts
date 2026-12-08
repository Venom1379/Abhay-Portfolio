export type AppRoute = 'home' | 'projects' | 'pro2' | 'pro2-projects';

export function getNormalizedPath(): string {
  return window.location.pathname.replace(/\/+$/, '') || '/';
}

export function resolveRoute(pathname: string = getNormalizedPath()): AppRoute {
  if (pathname === '/projects') return 'projects';
  if (pathname === '/pro-2/projects') return 'pro2-projects';
  if (pathname === '/pro-2') return 'pro2';
  return 'home';
}

export function navigateToPath(path: string): void {
  const normalizedTarget = path.replace(/\/+$/, '') || '/';
  const current = getNormalizedPath();
  if (current === normalizedTarget) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  window.history.pushState({}, '', normalizedTarget);
  window.dispatchEvent(new Event('app:navigate'));
  window.scrollTo({ top: 0, behavior: 'auto' });
}
