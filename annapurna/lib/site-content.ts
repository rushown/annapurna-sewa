// Services and FAQ, read from content/ and validated. A malformed file fails
// the build and the tests instead of reaching the live site.

import { z } from "zod";
import processingTimeJson from "@/content/processing-time.json";
import documentsJson from "@/content/faq/documents.json";
import flightJson from "@/content/faq/flight.json";
import permitJson from "@/content/faq/permit.json";
import flightTicketJson from "@/content/services/flight-ticket.json";
import workPermitJson from "@/content/services/work-permit.json";
import { FEE_GROUPS, formatNpr, SERVICE_CHARGE } from "./fees";
import { fill, getDictionary, type Lang } from "./i18n";

const text = z.object({ ne: z.string().min(1), en: z.string().min(1) });
const textList = z.object({ ne: z.array(z.string().min(1)), en: z.array(z.string().min(1)) });

const FaqFileSchema = z.array(z.object({ question: text, answer: text }));

const ServiceSchema = z.object({
  id: z.string().min(1),
  icon: z.enum(["file-contract", "plane"]),
  title: text,
  subtitle: text,
  features: textList,
  showDocuments: z.boolean(),
  showProcessingTime: z.boolean(),
  question: text,
  hint: text,
  action: z.enum(["whatsapp", "flight-form"]),
  button: text,
});

export type Service = z.infer<typeof ServiceSchema>;

export interface FaqEntry {
  question: string;
  answer: string;
}

export const PROCESSING_TIME = z
  .object({ sameCompany: text, changedCompanyOrNew: text })
  .parse(processingTimeJson);

export const SERVICES: Service[] = [workPermitJson, flightTicketJson].map((file) => ServiceSchema.parse(file));

const FAQ_FILES = {
  documents: FaqFileSchema.parse(documentsJson),
  permit: FaqFileSchema.parse(permitJson),
  flight: FaqFileSchema.parse(flightJson),
};

/** One line per age group, for the fee question in the FAQ. */
function feeLines(lang: Lang): string {
  const t = getDictionary(lang);
  return FEE_GROUPS.map(
    (group) =>
      `• ${group.label[lang]}: ${t.calcSame} ${formatNpr(group.sameCompany)}, ${t.calcChanged} ${formatNpr(group.changedCompany)}`,
  ).join("\n");
}

export function getFaq(name: keyof typeof FAQ_FILES, lang: Lang): FaqEntry[] {
  const values = {
    fees: feeLines(lang),
    feeIncluded: fill(getDictionary(lang).feeIncluded, SERVICE_CHARGE),
    sameCompany: PROCESSING_TIME.sameCompany[lang],
    changedCompanyOrNew: PROCESSING_TIME.changedCompanyOrNew[lang],
  };
  return FAQ_FILES[name].map((entry) => ({
    question: entry.question[lang],
    answer: fill(entry.answer[lang], values),
  }));
}
