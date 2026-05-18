import type { Metadata } from "next";
import CasesPage from "../../src/screens/CasesPage";
import { meta } from "../../src/data/site";

export const metadata: Metadata = {
  title: meta["/cases"].title,
  description: meta["/cases"].description,
};

export default function Page() {
  return <CasesPage />;
}
