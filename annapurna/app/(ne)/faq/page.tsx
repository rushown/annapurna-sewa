import { FaqPage } from "@/components/pages/FaqPage";
import { servicePageMetadata } from "@/lib/seo";

export const metadata = servicePageMetadata("ne", "faq");

export default function Page() {
  return <FaqPage lang="ne" />;
}
