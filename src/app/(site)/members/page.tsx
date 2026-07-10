import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { MembersDirectory } from "@/components/MembersDirectory";
import { members } from "@/lib/data";
import { pageCopy } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo";
import { t } from "@/lib/i18n";

export const metadata: Metadata = buildPageMetadata({
  locale: "en",
  path: "/members",
  title: "Members",
  description:
    "Senior Counsel, Counsel, and Door Tenants of Kensington Chambers in Hong Kong. Search by name, seniority, and practice area. Instruct via the Chambers Clerk.",
});

export default function MembersPage() {
  const copy = t("en").members;
  return (
    <>
      <PageIntro title={copy.title} lead={pageCopy.en.membersLeadLong} locale="en" />
      <div className="container-site py-14 md:py-20">
        <MembersDirectory members={members} locale="en" />
      </div>
    </>
  );
}
