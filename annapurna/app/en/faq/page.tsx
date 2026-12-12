import { FaqPage } from "@/components/pages/FaqPage";
import { servicePageMetadata } from "@/lib/seo";

export const metadata = servicePageMetadata("en", "faq");

export default function Page() {
  return <FaqPage lang="en" />;
}
