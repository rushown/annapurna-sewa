import { RefundPage } from "@/components/pages/RefundPage";
import { servicePageMetadata } from "@/lib/seo";

export const metadata = servicePageMetadata("ne", "refund");

export default function Page() {
  return <RefundPage lang="ne" />;
}
