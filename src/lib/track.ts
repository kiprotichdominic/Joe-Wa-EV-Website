// Analytics events from the PRD. Sends to Plausible when its script is on the
// page; otherwise does nothing, so the site works without analytics.
type Props = Record<string, string | number | boolean>;

declare global {
  interface Window {
    plausible?: (event: string, options?: { props?: Props }) => void;
  }
}

export function track(event: string, props?: Props) {
  if (typeof window !== "undefined") window.plausible?.(event, props ? { props } : undefined);
}
