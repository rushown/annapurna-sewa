import { TicketPage } from "@/components/pages/TicketPage";
import { servicePageMetadata } from "@/lib/seo";

export const metadata = servicePageMetadata("en", "ticket");

export default function Page() {
  return <TicketPage lang="en" />;
}
