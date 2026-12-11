"use client";

import { FileText, Plane } from "lucide-react";
import { getFaq } from "@/lib/site-content";
import { useLang } from "@/components/ui/LangProvider";
import { FaqAccordion } from "@/components/ui/Disclosure";
import { Tab, TabList, TabPanel, Tabs } from "@/components/ui/Tabs";

export function Faq() {
  const { lang, t } = useLang();
  const categories = [
    { id: "permit", label: t.faqPermit, Icon: FileText, items: [...getFaq("documents", lang), ...getFaq("permit", lang)] },
    { id: "flight", label: t.faqFlight, Icon: Plane, items: getFaq("flight", lang) },
  ];

  return (
    <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <h2 className="text-center text-2xl font-bold text-dark sm:text-3xl">
        {t.faqTitle}
      </h2>

      <Tabs defaultSelectedKey="permit" className="mt-8">
        <TabList aria-label={t.faqCategory} className="justify-center">
          {categories.map(({ id, label, Icon }) => (
            <Tab key={id} id={id}>
              <Icon className="size-4" aria-hidden="true" />
              {label}
            </Tab>
          ))}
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
