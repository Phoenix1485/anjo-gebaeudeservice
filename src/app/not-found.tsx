import { SimplePage } from "@/components/simple-page";
import { site } from "@/content/site";

export default function NotFound() {
  return <SimplePage {...site.notFound} />;
}
