import type { Metadata } from "next";
import AboutPage from "../../src/screens/AboutPage";
import { meta } from "../../src/data/site";

export const metadata: Metadata = {
  title: meta["/about"].title,
  description: meta["/about"].description,
};

export default function Page() {
  return <AboutPage />;
}
