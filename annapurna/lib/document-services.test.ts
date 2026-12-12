import { describe, expect, it } from "vitest";
import {
  newShramDocuments,
  passportDocuments,
  policeDocuments,
} from "./document-services";

describe("document lists", () => {
  it("asks only married people for the marriage certificate for a police report", () => {
    expect(policeDocuments("married", "ne").join(" ")).toContain("विवाह दर्ता");
    expect(policeDocuments("unmarried", "ne").join(" ")).not.toContain(
      "विवाह दर्ता",
    );
  });

  it("asks first-timers for the company email proof, and country changers for the visa", () => {
    expect(newShramDocuments("firstTime", "en").join(" ")).toContain(
      "newleg@feo.gov.np",
    );
    expect(newShramDocuments("changedCountry", "en").join(" ")).toContain(
      "visa",
    );
  });

  it("asks for the old passport only for a renewal", () => {
    expect(passportDocuments("renewal", "en").join(" ")).toContain(
      "old passport",
    );
    expect(passportDocuments("new", "en").join(" ")).not.toContain(
      "old passport",
    );
  });
});
