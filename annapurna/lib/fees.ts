// Work permit renewal fees, read from content/fees.json. The amounts are the
// total a customer pays in NPR, service charge included, as given by the owner.

import { z } from "zod";
import feesJson from "@/content/fees.json";

const amount = z.number().int().positive();
const age = z.object({ years: z.number().int().min(0), months: z.number().int().min(0).max(11) });

const FeesSchema = z.object({
  serviceCharge: z.object({ from: amount, to: amount }),
  groups: z
    .array(
      z.object({
        id: z.string().min(1),
        label: z.object({ ne: z.string().min(1), en: z.string().min(1) }),
        from: age,
        under: age,
        sameCompany: amount,
        changedCompany: amount,
      }),
    )
    .min(1),
});

const FEES = FeesSchema.parse(feesJson);

export type FeeGroup = (typeof FEES.groups)[number];
export const FEE_GROUPS: FeeGroup[] = FEES.groups;
export const SERVICE_CHARGE = FEES.serviceCharge;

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
