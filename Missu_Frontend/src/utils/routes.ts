export const PUBLIC_ROUTES = ['/login', '/signup'] as const;
export const PROTECTED_ROUTES = ['/', '/requests', '/notifications'] as const;
export const DEFAULT_REDIRECT = '/login';
export const HOME_REDIRECT = '/';

export type PublicRoute = typeof PUBLIC_ROUTES[number];
export type ProtectedRoute = typeof PROTECTED_ROUTES[number];

export function isPublicRoute(path: string): path is PublicRoute {
  return PUBLIC_ROUTES.includes(path as PublicRoute);
}

export function isProtectedRoute(path: string): path is ProtectedRoute {
  return PROTECTED_ROUTES.includes(path as ProtectedRoute);
}