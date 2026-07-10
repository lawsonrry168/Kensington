import type { Metadata } from "next";
import { JoinSubLayout } from "@/components/JoinSubLayout";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  locale: "en",
  path: "/join/tenancy",
  title: "Tenancy",
  description:
    "Enquire about tenancy at Kensington Chambers, Hong Kong. For established practitioners seeking a collegiate set in Central.",
});

export default function TenancyPage() {
  return (
    <JoinSubLayout locale="en" title="Tenancy">
      <p>
        Established practitioners seeking a collegiate chambers environment are invited to enquire about tenancy at
        Kensington Chambers in Central, Hong Kong. We look for complementary practices and a shared commitment to
        preparation and professional standards.
      </p>
      <h2>What we look for</h2>
      <ul>
        <li>A complementary practice profile</li>
        <li>Commitment to chambers’ standards of preparation and collegiality</li>
        <li>References from the profession where appropriate</li>
      </ul>
      <h2>Application checklist</h2>
      <ul>
        <li>Practice profile</li>
        <li>References where appropriate</li>
        <li>Confidential enquiry to the Clerk</li>
      </ul>
      <h2>Apply</h2>
      <p>
        Confidential enquiries:{" "}
        <a href="mailto:clerk@kensingtonchambers.hk">clerk@kensingtonchambers.hk</a>.
      </p>
    </JoinSubLayout>
  );
}
