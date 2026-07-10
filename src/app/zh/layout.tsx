import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: {
    default: "勤盛大律師事務所 | 香港中環大律師樓",
    template: "%s | 勤盛",
  },
  description:
    "勤盛大律師事務所位於香港中環，成員承接民事、商業及刑事委聘。以勤勉立信，以盛名護權。",
  keywords: [
    "勤盛大律師事務所",
    "香港大律師",
    "中環大律師樓",
    "委聘大律師",
    "商業訴訟",
    "白領罪案",
  ],
};

export default function ZhLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </>
  );
}
