import type { Metadata } from "next";
import Home from "../src/screens/Home";
import { meta } from "../src/data/site";

export const metadata: Metadata = {
  title: meta["/"].title,
  description: meta["/"].description,
};

export default function Page() {
  return <Home />;
}
