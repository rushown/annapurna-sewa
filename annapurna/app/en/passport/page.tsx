import { PassportPage } from "@/components/pages/PassportPage";
import { servicePageMetadata } from "@/lib/seo";

export const metadata = servicePageMetadata("en", "passport");

export default function Page() {
  return <PassportPage lang="en" />;
}
