import type { Metadata } from "next";
import { JoinSubLayout } from "@/components/JoinSubLayout";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  locale: "en",
  path: "/join/mini-pupillage",
  title: "Mini Pupillage",
  description:
    "Mini pupillage at Kensington Chambers, Hong Kong — short observational placements for those considering a career at the Bar.",
});

export default function MiniPupillagePage() {
  return (
    <JoinSubLayout locale="en" title="Mini Pupillage">
      <p>
        Mini pupillage offers a short observational placement for those considering a career at the Bar. Places at
        Kensington Chambers are limited and competitive. Successful applicants observe chambers life and selected
        hearings where appropriate.
      </p>
      <h2>Application checklist</h2>
      <ul>
        <li>CV</li>
        <li>Brief statement of interest</li>
        <li>Email with the subject “Mini Pupillage”</li>
      </ul>
      <h2>Apply</h2>
      <p>
        Send a CV and brief statement of interest to{" "}
        <a href="mailto:clerk@kensingtonchambers.hk">clerk@kensingtonchambers.hk</a>.
      </p>
    </JoinSubLayout>
  );
}
