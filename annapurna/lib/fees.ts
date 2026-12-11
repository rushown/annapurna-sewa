// Work permit renewal fees, read from content/fees.json, in NPR. Each total is
// what the government system takes (insurance by age, welfare fund, social
// security fund) plus our fee. The build fails if a total does not add up.

import { z } from "zod";
import feesJson from "@/content/fees.json";

const amount = z.number().int().positive();
const age = z.object({ years: z.number().int().min(0), months: z.number().int().min(0).max(11) });

const FeesSchema = z
  .object({
    government: z.object({ welfareFund: amount, socialSecurity: amount }),
    ourFee: z.object({ sameCompany: amount, changedCompany: amount }),
  groups: z
    .array(
      z.object({
        id: z.string().min(1),
        label: z.object({ ne: z.string().min(1), en: z.string().min(1) }),
        insurance: amount,
        from: age,
        under: age,
        sameCompany: amount,
        changedCompany: amount,
      }),
    )
    .min(1),
})
  .superRefine((fees, ctx) => {
    for (const group of fees.groups) {
      const government = group.insurance + fees.government.welfareFund + fees.government.socialSecurity;
      for (const kind of ["sameCompany", "changedCompany"] as const) {
        if (government + fees.ourFee[kind] !== group[kind]) {
          ctx.addIssue({ code: "custom", message: `${group.id}.${kind} is not government + our fee` });
        }
      }
    }
  });

const FEES = FeesSchema.parse(feesJson);

export type FeeGroup = (typeof FEES.groups)[number];
export const FEE_GROUPS: FeeGroup[] = FEES.groups;
export const GOVERNMENT = FEES.government;
export const OUR_FEE = FEES.ourFee;

/** What the government system takes for this age group, the same for any company. */
export function governmentTotal(group: FeeGroup): number {
  return group.insurance + GOVERNMENT.welfareFund + GOVERNMENT.socialSecurity;
}

/** Values for the `feeIncluded` sentence. */
export const OUR_FEE_VALUES = { from: OUR_FEE.sameCompany, to: OUR_FEE.changedCompany };

const toMonths = (value: { years: number; months: number }) => value.years * 12 + value.months;

/** Completed months between a `YYYY-MM-DD` birth date and `today`. */
export function ageInMonths(birthDate: string, today: Date): number {
  const [year, month, day] = birthDate.split("-").map(Number) as [number, number, number];
  const months = (today.getFullYear() - year) * 12 + (today.getMonth() + 1 - month);
  return today.getDate() < day ? months - 1 : months;
}

/** The fee group for an age in completed months, or undefined if out of range. */
export function findFeeGroup(months: number): FeeGroup | undefined {
  return FEE_GROUPS.find((group) => months >= toMonths(group.from) && months < toMonths(group.under));
}

export function formatNpr(value: number): string {
  return `रु ${value.toLocaleString("en-IN")}`;
}
