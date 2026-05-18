import type { Metadata } from "next";
import FlowPage from "../../src/screens/FlowPage";
import { meta } from "../../src/data/site";

export const metadata: Metadata = {
  title: meta["/flow"].title,
  description: meta["/flow"].description,
};

export default function Page() {
  return <FlowPage />;
}
