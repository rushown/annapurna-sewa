import { SsfPage } from "@/components/pages/SsfPage";
import { servicePageMetadata } from "@/lib/seo";

export const metadata = servicePageMetadata("en", "ssf");

export default function Page() {
  return <SsfPage lang="en" />;
}
