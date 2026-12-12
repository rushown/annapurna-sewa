import { describe, expect, it } from "vitest";
import { getKycDocuments, getSsfFaq } from "./ssf";

describe("social security fund content", () => {
  it("has questions in both languages", () => {
    expect(getSsfFaq("ne").length).toBe(getSsfFaq("en").length);
    expect(getSsfFaq("ne")[1]?.answer).toContain("2,596");
  });

  it("asks married people for more documents than unmarried people", () => {
    const married = getKycDocuments("married", "ne");
    const unmarried = getKycDocuments("unmarried", "ne");
    expect(married.common).toEqual(unmarried.common);
    expect(married.extra.join(" ")).toContain("विवाह दर्ता");
    expect(unmarried.extra.join(" ")).not.toContain("विवाह दर्ता");
  });
});
