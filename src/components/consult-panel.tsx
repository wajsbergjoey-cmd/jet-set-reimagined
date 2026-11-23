import { useEffect, useRef, type KeyboardEvent } from "react";
import { X } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

/**
 * Accessible Calendly booking side panel. Full-screen on phones,
 * right-side panel on larger screens. Escape closes, focus is trapped.
 */
export function ConsultPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    trackEvent("consult_panel_open", { page: window.location.pathname });
    const onMessage = (e: MessageEvent) => {
      if (e.origin.includes("calendly.com") && e.data?.event === "calendly.event_scheduled") {
        trackEvent("consult_booked", { page: window.location.pathname });
      }
    };
    window.addEventListener("message", onMessage);
    const trigger = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("message", onMessage);
      trigger?.focus();
    };
  }, [open]);

  if (!open) return null;

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      onClose();
      return;
    }
    if (event.key !== "Tab" || !panelRef.current) return;
    const focusables = Array.from(
      panelRef.current.querySelectorAll<HTMLElement>("button, a[href], iframe, [tabindex]:not([tabindex='-1'])"),
    ).filter((el) => !el.hasAttribute("disabled"));
    if (focusables.length === 0) return;
    const first = focusables[0]!;
    const last = focusables[focusables.length - 1]!;
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  return (
    <div
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-label="Book your consult"
      onKeyDown={handleKeyDown}
      className="fixed inset-0 z-50 sm:bg-primary/50"
    >
      <button
        aria-label="Close booking panel"
        tabIndex={-1}
        className="absolute inset-0 hidden h-full w-full cursor-default sm:block"
        onClick={onClose}
      />
      <div className="absolute inset-0 flex flex-col bg-background shadow-2xl sm:inset-y-0 sm:left-auto sm:right-0 sm:w-[520px]">
        <div className="flex items-center justify-between gap-4 border-b border-border px-5 pb-4 pt-[max(1rem,env(safe-area-inset-top))] sm:px-6">
          <p className="font-serif text-lg">Book your consult</p>
          <button
            ref={closeButtonRef}
            aria-label="Close booking panel"
            onClick={onClose}
            className="inline-flex min-h-11 items-center gap-2 rounded-sm px-3 text-sm font-medium transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            Close
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>
        
<div className="relative flex-1"><p className="absolute inset-x-0 top-10 px-6 text-center text-sm text-muted-foreground">Loading Joey's calendar…</p><iframe
          src="https://calendly.com/jetsettravelco/honeymoon-review"
          title="Book a consultation with Jet Set Travel Co."
          className="relative size-full border-0"
        /></div>
<a href="https://calendly.com/jetsettravelco/honeymoon-review" target="_blank" rel="noopener noreferrer" className="block border-t border-border bg-secondary px-5 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] text-center text-sm font-semibold underline-offset-4 hover:underline">Calendar not showing? Open it in a new tab</a>
      </div>
    </div>
  );
}
