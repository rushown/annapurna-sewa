import { RefundPage } from "@/components/pages/RefundPage";
import { servicePageMetadata } from "@/lib/seo";

export const metadata = servicePageMetadata("en", "refund");

export default function Page() {
  return <RefundPage lang="en" />;
}
