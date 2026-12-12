"use client";

import { FileText, Plane, ShieldCheck } from "lucide-react";
import { useLang } from "@/components/ui/LangProvider";
import { FaqAccordion, type AccordionEntry } from "@/components/ui/Disclosure";
import { Tab, TabList, TabPanel, Tabs } from "@/components/ui/Tabs";

const ICONS = { permit: FileText, flight: Plane, ssf: ShieldCheck } as const;

export interface FaqCategory {
  id: keyof typeof ICONS;
  label: string;
  items: AccordionEntry[];
}

/** The questions, in tabs by topic. The page passes them in. */
export function Faq({ categories }: { categories: FaqCategory[] }) {
  const { t } = useLang();

  return (
    <section className="mx-auto max-w-3xl px-4 pb-16 sm:px-6">
      <Tabs defaultSelectedKey={categories[0]?.id} className="mt-2">
        <TabList aria-label={t.faqCategory} className="flex-wrap justify-center">
          {categories.map(({ id, label }) => {
            const Icon = ICONS[id];
            return (
              <Tab key={id} id={id}>
                <Icon className="size-4" aria-hidden="true" />
                {label}
              </Tab>
            );
          })}
        </TabList>

        {categories.map((category) => (
          <TabPanel key={category.id} id={category.id}>
            <FaqAccordion items={category.items} groupId={`faq-${category.id}`} />
          </TabPanel>
        ))}
      </Tabs>
    </section>
  );
}
