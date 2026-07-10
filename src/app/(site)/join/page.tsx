import type { Metadata } from "next";
import { JoinIndex } from "@/components/JoinIndex";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  locale: "en",
  path: "/join",
  title: "Join Us",
  description:
    "Pupillage, tenancy, and mini-pupillage at Kensington Chambers, Hong Kong. Application requirements and how to apply via the Chambers Clerk.",
});

export default function JoinPage() {
  return <JoinIndex locale="en" />;
}
