import { HomePage } from "@/components/pages/HomePage";
import { homeMetadata } from "@/lib/seo";

export const metadata = homeMetadata("ne");

export default function Page() {
  return <HomePage lang="ne" />;
}
