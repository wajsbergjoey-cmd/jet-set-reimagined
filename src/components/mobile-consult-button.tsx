import { CalendarDays } from "lucide-react";
import { Button } from "@/components/ui/button";

/** A quiet mobile shortcut that stays below the navigation and booking panel. */
export function MobileConsultButton({ onClick, hidden = false }: { onClick: () => void; hidden?: boolean }) {
  if (hidden) return null;

  return (
    <Button
      type="button"
      onClick={onClick}
      aria-label="Schedule a Consultation"
      className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-40 h-11 rounded-full px-4 text-xs shadow-lg sm:hidden"
    >
      <CalendarDays className="size-4" aria-hidden="true" />
      Schedule a call
    </Button>
  );
}
