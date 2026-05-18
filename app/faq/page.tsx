import type { Metadata } from "next";
import FaqPage from "../../src/screens/FaqPage";
import { meta } from "../../src/data/site";

export const metadata: Metadata = {
  title: meta["/faq"].title,
  description: meta["/faq"].description,
};

export default function Page() {
  return <FaqPage />;
}
