import { describe, expect, it } from "vitest";
import { isCompletedCalendlyBooking } from "./analytics";

describe("isCompletedCalendlyBooking", () => {
  it("accepts Calendly's completed appointment event", () => {
    expect(isCompletedCalendlyBooking({
      origin: "https://calendly.com",
      data: { event: "calendly.event_scheduled" },
    })).toBe(true);
  });

  it("does not count a consultation button event as a booking", () => {
    expect(isCompletedCalendlyBooking({
      origin: "https://calendly.com",
      data: { event: "consult_panel_open" },
    })).toBe(false);
  });

  it("rejects a lookalike third-party origin", () => {
    expect(isCompletedCalendlyBooking({
      origin: "https://calendly.com.example.com",
      data: { event: "calendly.event_scheduled" },
    })).toBe(false);
  });

  it("rejects malformed event data", () => {
    expect(isCompletedCalendlyBooking({ origin: "https://calendly.com", data: null })).toBe(false);
  });
});
