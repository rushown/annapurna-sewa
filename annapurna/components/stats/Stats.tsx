"use client";

import { Award, Download, Globe, Users } from "lucide-react";
import { STATS } from "@/lib/content";
import { useLang } from "@/components/ui/LangProvider";
import { useCountUp } from "./useCountUp";

const ICONS = {
  "globe-americas": Globe,
  users: Users,
  award: Award,
  download: Download,
} as const;

function StatItem({ stat }: { stat: (typeof STATS)[number] }) {
  const { t, lang } = useLang();
  const { ref, display } = useCountUp<HTMLDivElement>(stat.value, {
    suffix: stat.suffix,
    // Nepali readers count in lakhs: 10,00,000.
    locale: lang === "ne" ? "en-IN" : "en-US",
  });
  const Icon = ICONS[stat.icon];

  return (
    <div ref={ref} className="flex flex-col items-center gap-2 text-center">
      <Icon className="size-6 text-white/50" aria-hidden="true" />
      <span className="text-3xl font-bold text-white">{display}</span>
      <span className="text-sm text-white/60">{t[stat.label]}</span>
    </div>
  );
}

export function Stats() {
  return (
    <section className="bg-dark py-12">
      <div className="mx-auto grid max-w-5xl grid-cols-2 gap-8 px-4 sm:grid-cols-4 sm:px-6">
        {STATS.map((stat) => (
          <StatItem key={stat.label} stat={stat} />
        ))}
      </div>
    </section>
  );
}
