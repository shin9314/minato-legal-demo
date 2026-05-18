import type { Metadata } from "next";
import PricingPage from "../../src/screens/PricingPage";
import { meta } from "../../src/data/site";

export const metadata: Metadata = {
  title: meta["/pricing"].title,
  description: meta["/pricing"].description,
};

export default function Page() {
  return <PricingPage />;
}
