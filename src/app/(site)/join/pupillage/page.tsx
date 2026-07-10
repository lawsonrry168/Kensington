import type { Metadata } from "next";
import { JoinSubLayout } from "@/components/JoinSubLayout";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  locale: "en",
  path: "/join/pupillage",
  title: "Pupillage",
  description:
    "Apply for pupillage at Kensington Chambers, Hong Kong. Twelve-month pupillage across civil, commercial, and criminal work. Requirements, timeline, and how to apply.",
});

export default function PupillagePage() {
  return (
    <JoinSubLayout locale="en" title="Pupillage">
      <p>
        Kensington Chambers offers a twelve-month pupillage to candidates of strong academic and practical promise.
        Pupils work across civil, commercial, and criminal matters under the supervision of pupil masters, with exposure
        to advisory work, interlocutory applications, and trials where diaries allow.
      </p>
      <h2>What you will experience</h2>
      <ul>
        <li>Supervision by experienced pupil masters across chambers’ practice areas</li>
        <li>Drafting, research, and court attendance as appropriate to the stage of pupillage</li>
        <li>Collegiate chambers life in Central, Hong Kong</li>
      </ul>
      <h2>Requirements</h2>
      <ul>
        <li>Eligibility for admission as a barrister in Hong Kong, or a clear pathway to admission</li>
        <li>A strong academic record and advocacy potential</li>
        <li>A written application with CV, academic transcripts, and a short covering letter</li>
      </ul>
      <h2>Timeline</h2>
      <p>
        Applications are considered on a rolling basis for the following pupillage year. Shortlisted candidates will be
        invited to interview. Early applications are encouraged where hearing diaries and pupil-master availability are
        constrained.
      </p>
      <h2>Application checklist</h2>
      <ul>
        <li>CV and academic transcripts</li>
        <li>Covering letter</li>
        <li>Email to clerk@kensingtonchambers.hk with the subject “Pupillage Application”</li>
      </ul>
      <h2>Apply</h2>
      <p>
        Email materials to{" "}
        <a href="mailto:clerk@kensingtonchambers.hk">clerk@kensingtonchambers.hk</a>. Enquiries about mini-pupillage and
        tenancy are handled separately — see the Join Us index.
      </p>
    </JoinSubLayout>
  );
}
