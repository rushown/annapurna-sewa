import { describe, expect, it } from "vitest";
import { LANGS } from "./i18n";
import { homeMetadata } from "./seo";
import { getFaq, PROCESSING_TIME } from "./site-content";

describe("site content", () => {
  it.each(LANGS)("shows the same processing times in the FAQ and search description (%s)", (lang) => {
    const faq = getFaq("permit", lang)
      .map((entry) => entry.answer)
      .join("\n");
    for (const text of [faq, homeMetadata(lang).description]) {
      expect(text).toContain(PROCESSING_TIME.sameCompany[lang]);
      expect(text).toContain(PROCESSING_TIME.changedCompanyOrNew[lang]);
    }
  });

  it.each(LANGS)("leaves no unfilled placeholder (%s)", (lang) => {
    for (const name of ["documents", "permit", "flight"] as const) {
      for (const { answer } of getFaq(name, lang)) expect(answer).not.toMatch(/\{\w+\}/);
    }
  });
});
