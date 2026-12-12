import { SsfPage } from "@/components/pages/SsfPage";
import { servicePageMetadata } from "@/lib/seo";

export const metadata = servicePageMetadata("ne", "ssf");

export default function Page() {
  return <SsfPage lang="ne" />;
}
