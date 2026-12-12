import { PolicePage } from "@/components/pages/PolicePage";
import { servicePageMetadata } from "@/lib/seo";

export const metadata = servicePageMetadata("en", "police");

export default function Page() {
  return <PolicePage lang="en" />;
}
