import { NoticesPage } from "@/components/pages/NoticesPage";
import { noticesMetadata } from "@/lib/seo";

export const metadata = noticesMetadata("en");

export default function Page() {
  return <NoticesPage lang="en" />;
}
