import { describe, expect, it } from "vitest";
import { buildFlightMessage } from "./flightMessage";

const request = {
  from: "Kathmandu, Nepal (KTM)",
  to: "Doha, Qatar (DOH)",
  travelDate: "2026-12-20",
  passengers: "2",
};

describe("buildFlightMessage", () => {
  it("includes both airports with codes, the date and the passengers", () => {
    const message = buildFlightMessage(request, "ne");
    expect(message).toContain("कहाँबाट: Kathmandu, Nepal (KTM)");
    expect(message).toContain("कहाँसम्म: Doha, Qatar (DOH)");
    expect(message).toContain("Sunday, 20 December 2026");
    expect(message).toContain("यात्रु संख्या: 2");
    expect(message).toContain("एकतर्फी");
    expect(message).not.toContain("फर्कने मिति");
  });

  it("adds the return date for a round trip", () => {
    const message = buildFlightMessage({ ...request, returnDate: "2027-01-05" }, "en");
    expect(message).toContain("Round trip");
    expect(message).toContain("Return date: Tuesday, 5 January 2027");
  });
});
