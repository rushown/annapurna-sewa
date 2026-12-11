import { FlightCard } from "@/components/booking/FlightCard";
import { Reveal } from "@/components/ui/Reveal";
import { PermitCard } from "./PermitCard";

export function Services() {
  return (
    <section id="services" className="mx-auto max-w-5xl scroll-mt-40 px-4 py-16 sm:px-6">
      <div className="grid gap-6 md:grid-cols-2">
        <Reveal variant="left">
          <PermitCard />
        </Reveal>
        <Reveal variant="right">
          <FlightCard />
        </Reveal>
      </div>
    </section>
  );
}
