import type { Metadata } from "next";
import ContactPage from "../../src/screens/ContactPage";
import { meta } from "../../src/data/site";

export const metadata: Metadata = {
  title: meta["/contact"].title,
  description: meta["/contact"].description,
};

export default function Page() {
  return <ContactPage />;
}
