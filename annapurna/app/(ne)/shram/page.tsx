import { ShramPage } from "@/components/pages/ShramPage";
import { servicePageMetadata } from "@/lib/seo";

export const metadata = servicePageMetadata("ne", "shram");

export default function Page() {
  return <ShramPage lang="ne" />;
}
