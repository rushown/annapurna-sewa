import { PassportPage } from "@/components/pages/PassportPage";
import { servicePageMetadata } from "@/lib/seo";

export const metadata = servicePageMetadata("ne", "passport");

export default function Page() {
  return <PassportPage lang="ne" />;
}
