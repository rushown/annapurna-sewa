import { NewShramPage } from "@/components/pages/NewShramPage";
import { servicePageMetadata } from "@/lib/seo";

export const metadata = servicePageMetadata("en", "newShram");

export default function Page() {
  return <NewShramPage lang="en" />;
}
