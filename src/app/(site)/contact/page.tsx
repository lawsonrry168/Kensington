import type { Metadata } from "next";
import { ContactContent } from "@/components/ContactContent";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  locale: "en",
  path: "/contact",
  title: "Contact",
  description:
    "Contact the Chambers Clerk at Kensington Chambers, Central, Hong Kong. Instructing solicitors and Direct Access enquiries: telephone, email, and enquiry form.",
});

export default function ContactPage() {
  return <ContactContent locale="en" />;
}
