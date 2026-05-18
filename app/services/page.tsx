import type { Metadata } from "next";
import ServicesIndex from "../../src/screens/ServicesIndex";
import { meta } from "../../src/data/site";

export const metadata: Metadata = {
  title: meta["/services"].title,
  description: meta["/services"].description,
};

export default function Page() {
  return <ServicesIndex />;
}
