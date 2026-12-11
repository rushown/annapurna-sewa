import { describe, expect, it } from "vitest";
import { AIRPORTS, airportLabel, getAirportById } from "./airports";

describe("airports", () => {
  it("gives every airport its own three-letter code", () => {
    const ids = AIRPORTS.map((airport) => airport.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(id).toMatch(/^[A-Z]{3}$/);
  });

  it("finds an airport by its code", () => {
    expect(getAirportById("KTM")?.city.en).toBe("Kathmandu");
    expect(getAirportById("ZZZ")).toBeUndefined();
  });

  it("always shows the code in the label", () => {
    const ktm = getAirportById("KTM")!;
    expect(airportLabel(ktm)).toBe("Kathmandu, Nepal (KTM)");
    expect(airportLabel(ktm, "ne")).toBe("काठमाडौँ, नेपाल (KTM)");
  });
});
