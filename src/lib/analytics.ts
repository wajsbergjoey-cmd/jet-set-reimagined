import { useEffect } from "react";
// Google Analytics (GA4) browser tracking, initialized from the Measurement ID
// synced by the Google Analytics connector. Safe to call more than once.

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const MEASUREMENT_ID = import.meta.env["VITE_LOVABLE_CONNECTOR_GOOGLE_ANALYTICS_API_KEY"] as
  | string
  | undefined;

let initialized = false;

export function initAnalytics() {
  if (initialized || typeof window === "undefined") return;
  initialized = true;

  if (!MEASUREMENT_ID) {
    if (import.meta.env.DEV) {
      console.warn("[analytics] Google Analytics measurement ID is not configured");
    }
    return;
  }

  // Load gtag.js once.
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT_ID}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  // gtag.js only processes the real Arguments object; pushing a plain array
  // (e.g. from rest params) is silently ignored and no hits are sent.
  function gtag(..._args: unknown[]) {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  }
  window.gtag = gtag;

  gtag("set", "developer_id.dZjgwMW", true);
  gtag("js", new Date());
  gtag("config", MEASUREMENT_ID);
}

export function trackPageView(path: string) {
  if (typeof window === "undefined" || !window.gtag) return;
  window.gtag("event", "page_view", { page_path: path });
}

export function trackEvent(name: string, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined" || !window.gtag) return;
  window.gtag("event", name, params);
}

/** Counts booking-panel opens and completed Calendly bookings while the panel is open. */
export function useConsultTracking(open: boolean) {
  useEffect(() => {
    if (!open) return;
    trackEvent("consult_panel_open", { page: window.location.pathname });
    const onMessage = (e: MessageEvent) => {
      if (e.origin.includes("calendly.com") && e.data?.event === "calendly.event_scheduled") {
        trackEvent("consult_booked", { page: window.location.pathname });
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [open]);
}
