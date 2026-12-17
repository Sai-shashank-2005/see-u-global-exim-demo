/**
 * Page transition helper — ClientRouter swaps happen directly without a loading curtain,
 * keeping the loading animation strictly to the user's initial entry into the website.
 */

export function resetTransitionOverlay(): void {
  // No persistent transition curtain active on subsequent page visits
}

export function markNavigationDomSwapped(): void {
  // No-op: subsequent page visits reveal directly without a loading overlay
}

export function revealDestinationFromOverlay(onContentReveal?: () => void): void {
  onContentReveal?.();
}

export function shouldInterceptRoute(from: URL, to: URL): boolean {
  if (from.origin !== to.origin) return false;
  if (from.pathname === to.pathname && from.search === to.search && to.hash) return false;
  return from.pathname !== to.pathname || from.search !== to.search;
}

export function wrapClientRouterPreparation(_event: Event): void {
  // No-op: page-to-page navigation proceeds without a loading animation curtain
}
