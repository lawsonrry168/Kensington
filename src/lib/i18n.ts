export type Locale = "en" | "zh";

export const locales: Locale[] = ["en", "zh"];

export function isLocale(value: string): value is Locale {
  return value === "en" || value === "zh";
}

export function stripLocale(pathname: string): string {
  if (pathname === "/zh" || pathname.startsWith("/zh/")) {
    const rest = pathname.slice(3) || "/";
    return rest.startsWith("/") ? rest : `/${rest}`;
  }
  return pathname || "/";
}

export function getLocaleFromPath(pathname: string): Locale {
  return pathname === "/zh" || pathname.startsWith("/zh/") ? "zh" : "en";
}

export function localizePath(path: string, locale: Locale): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  if (locale === "en") return clean === "" ? "/" : clean;
  if (clean === "/") return "/zh";
  return `/zh${clean}`;
}

export function switchLocalePath(pathname: string, target: Locale): string {
  return localizePath(stripLocale(pathname), target);
}

export const ui = {
  en: {
    nav: {
      about: "About",
      members: "Members",
      expertise: "Expertise",
      updates: "Updates",
      join: "Join Us",
      contact: "Contact",
      instruct: "Instruct",
      menu: "Menu",
      close: "Close",
      cases: "Cases",
      news: "News",
      publications: "Publications",
    },
    home: {
      brand: "Kensington Chambers",
      tagline: "Diligent advocacy. Distinguished counsel.",
      ctaUpdates: "Case Updates",
      ctaInstruct: "Instruct",
      scroll: "Scroll",
      evidence: "Evidence",
      caseOutcomes: "Case Outcomes",
      featuredCase: "Featured",
      viewAllCases: "View all case updates",
      viewAll: "View all",
      membersEyebrow: "Counsel",
      membersTitle: "Members",
      viewMembers: "View all members",
      practice: "Practice",
      expertiseTitle: "Expertise",
      allAreas: "All practice areas",
      instructTitle: "Instruct counsel",
      instructLead:
        "Instructing solicitors and Direct Access enquiries should contact the Chambers Clerk.",
      instructCta: "Contact the Clerk",
    },
    footer: {
      clerk: "Chambers Clerk",
      address: "Central, Hong Kong",
      addressNote: "(Demo address — replace with chambers particulars)",
      phone: "+852 0000 0000",
      faxLabel: "Fax",
      fax: "+852 0000 0001",
      email: "clerk@kensingtonchambers.hk",
      navigate: "Navigate",
      tagline: "Diligent advocacy. Distinguished counsel.",
      disclaimer: "Disclaimer",
      privacy: "Privacy",
      copyright: "© 2026 Kensington Chambers. All rights reserved.",
    },
    members: {
      title: "Members",
      lead: "Senior Counsel, Counsel, and Door Tenants of Kensington Chambers.",
      search: "Search by name",
      allSeniority: "All seniority",
      allAreas: "All areas",
      name: "Name",
      call: "Call",
      seniority: "Seniority",
      areas: "Primary areas",
      empty: "No members match your filters.",
      back: "All members",
      called: "Called",
      related: "Related updates",
      instruct: "Instruct via Clerk",
      instructBody: "To instruct a member, please contact the Chambers Clerk.",
    },
    updates: {
      title: "Case Updates",
      lead: "Outcomes, chambers news, and publications — published as matters progress.",
      all: "All",
      cases: "Cases",
      news: "News",
      publications: "Publications",
      details: "Details",
      empty: "No updates published yet.",
      back: "All updates",
      expertise: "Expertise",
      counsel: "Counsel",
      typeCase: "Case Update",
      typeNews: "News",
      typePublication: "Publication",
    },
    expertise: {
      title: "Expertise",
      lead: "Members accept instructions across civil, commercial, and criminal work.",
      civil: "General Civil & Commercial",
      criminal: "Criminal",
      back: "All expertise",
      members: "Members",
      related: "Related updates",
    },
    about: {
      title: "About Us",
      lead: "Kensington Chambers is a barristers’ chambers in Hong Kong. Our members practise across civil, commercial, and criminal work.",
      nameTitle: "Our name",
      nameBody1:
        "「勤」speaks to sustained preparation and the discipline of advocacy. 「盛」speaks to standing earned through results — not ornament. Together they form 勤盛.",
      nameBody2:
        "Kensington Chambers is our English name, used with instructing solicitors and clients in Hong Kong and beyond.",
      particulars: "Particulars",
      chambers: "Chambers",
      chambersName: "Kensington Chambers",
      location: "Location",
      locationValue: "Central, Hong Kong",
      clerk: "Clerk",
      directAccess: "Direct Access",
      directAccessBody:
        "Where permitted under the Bar Code, members may accept instructions on a Direct Access basis. Please contact the Clerk for eligibility and procedure.",
      measured: "Measured",
      measuredBody: "Precision and calm over noise. Trust is built in the detail.",
      authoritative: "Authoritative",
      authoritativeBody: "Courtroom language, precedent thinking, professional distance.",
      resolute: "Resolute",
      resoluteBody: "Sustained effort and earned standing.",
    },
    contact: {
      title: "Contact",
      lead: "Instructing solicitors and Direct Access enquiries should contact the Chambers Clerk.",
      particulars: "Chambers particulars",
      address: "Address",
      addressValue: "Central, Hong Kong\n(Demo address)",
      telephone: "Telephone",
      fax: "Fax",
      email: "Email",
      map: "Map (demo)",
      enquiry: "Enquiry",
      enquiryNote: "Messages are routed to the Chambers Clerk.",
      name: "Name",
      message: "Message",
      send: "Send to Clerk",
    },
    join: {
      title: "Join Us",
      lead: "Pupillage, tenancy, and mini-pupillage at Kensington Chambers.",
      details: "Details",
      enquiries: "Enquiries",
      back: "Join Us",
      requirements: "Requirements",
      timeline: "Timeline",
      apply: "Apply",
      checklist: "Application checklist",
    },
    disclaimer: {
      title: "Disclaimer",
      lead: "Important information about the use of this website.",
      body: [
        "This website is provided for general information only. It does not constitute legal advice and should not be relied upon as such.",
        "Case updates and publications describe matters in summary form. They may omit procedural detail and do not create a solicitor–client or counsel–client relationship.",
        "Past results do not guarantee similar outcomes. Each matter turns on its own facts and the applicable law.",
        "Kensington Chambers and its members accept no liability for loss arising from use of, or reliance on, material on this site.",
      ],
    },
    privacy: {
      title: "Privacy",
      lead: "How we handle enquiries submitted through this site.",
      body: [
        "Contact details you submit via the enquiry form are used only to respond to your message and to administer chambers business.",
        "We do not sell personal data. This is a demonstration site: replace this notice with the chambers’ full privacy policy before production launch.",
      ],
    },
  },
  zh: {
    nav: {
      about: "關於我們",
      members: "成員",
      expertise: "執業範疇",
      updates: "案例動態",
      join: "加入我們",
      contact: "聯絡",
      instruct: "委聘",
      menu: "選單",
      close: "關閉",
      cases: "案例",
      news: "新聞",
      publications: "刊物",
    },
    home: {
      brand: "勤盛",
      tagline: "以勤勉立信，以盛名護權。",
      ctaUpdates: "案例動態",
      ctaInstruct: "委聘",
      scroll: "向下瀏覽",
      evidence: "實證",
      caseOutcomes: "庭審結果",
      featuredCase: "主打",
      viewAllCases: "查看全部案例",
      viewAll: "查看全部",
      membersEyebrow: "大律師",
      membersTitle: "成員",
      viewMembers: "查看全部成員",
      practice: "執業",
      expertiseTitle: "執業範疇",
      allAreas: "全部範疇",
      instructTitle: "委聘大律師",
      instructLead: "延聘律師及直接委聘查詢，請聯絡書記。",
      instructCta: "聯絡書記",
    },
    footer: {
      clerk: "書記",
      address: "香港中環",
      addressNote: "（示範地址 — 請替換為實際資料）",
      phone: "+852 0000 0000",
      faxLabel: "傳真",
      fax: "+852 0000 0001",
      email: "clerk@kensingtonchambers.hk",
      navigate: "導覽",
      tagline: "以勤勉立信，以盛名護權。",
      disclaimer: "免責聲明",
      privacy: "私隱",
      copyright: "© 2026 勤盛大律師事務所。保留所有權利。",
    },
    members: {
      title: "成員",
      lead: "勤盛大律師事務所之資深大律師、大律師及外間租戶。",
      search: "以姓名搜尋",
      allSeniority: "全部資歷",
      allAreas: "全部範疇",
      name: "姓名",
      call: "獲認許年份",
      seniority: "資歷",
      areas: "主要範疇",
      empty: "沒有符合條件的成員。",
      back: "全部成員",
      called: "獲認許於",
      related: "相關動態",
      instruct: "經書記委聘",
      instructBody: "如欲委聘成員，請聯絡書記。",
    },
    updates: {
      title: "案例動態",
      lead: "庭審結果、事務所新聞與刊物，隨案件進度更新。",
      all: "全部",
      cases: "案例",
      news: "新聞",
      publications: "刊物",
      details: "詳情",
      empty: "暫無已發佈動態。",
      back: "全部動態",
      expertise: "執業範疇",
      counsel: "大律師",
      typeCase: "案例更新",
      typeNews: "新聞",
      typePublication: "刊物",
    },
    expertise: {
      title: "執業範疇",
      lead: "成員承接民事、商業及刑事範疇的委聘。",
      civil: "一般民事及商業",
      criminal: "刑事",
      back: "全部範疇",
      members: "成員",
      related: "相關動態",
    },
    about: {
      title: "關於我們",
      lead: "勤盛大律師事務所為香港大律師事務所。成員執業涵蓋民事、商業及刑事。",
      nameTitle: "名稱由來",
      nameBody1:
        "「勤」指持續準備與訟辯紀律；「盛」指憑成果累積的地位，而非華麗裝飾。合而為勤盛。",
      nameBody2: "英文名稱 Kensington Chambers 與「勤盛」對應，供延聘律師及客戶使用。",
      particulars: "資料",
      chambers: "事務所",
      chambersName: "勤盛大律師事務所",
      location: "地址",
      locationValue: "香港中環",
      clerk: "書記",
      directAccess: "直接委聘",
      directAccessBody:
        "在大律師公會專業守則許可下，成員可接受直接委聘。資格及程序請向書記查詢。",
      measured: "克制",
      measuredBody: "以精準與沉穩建立信任，而非喧鬧。",
      authoritative: "權威",
      authoritativeBody: "法庭語言、判例思維、專業距離。",
      resolute: "堅毅",
      resoluteBody: "持續投入，聲望由成果累積。",
    },
    contact: {
      title: "聯絡我們",
      lead: "延聘律師及直接委聘查詢，請聯絡書記。",
      particulars: "事務所資料",
      address: "地址",
      addressValue: "香港中環\n（示範地址）",
      telephone: "電話",
      fax: "傳真",
      email: "電郵",
      map: "地圖（示範）",
      enquiry: "查詢",
      enquiryNote: "訊息將轉交書記處理。",
      name: "姓名",
      message: "訊息",
      send: "傳送予書記",
    },
    join: {
      title: "加入我們",
      lead: "實習大律師、租用席位及微型實習。",
      details: "詳情",
      enquiries: "查詢",
      back: "加入我們",
      requirements: "要求",
      timeline: "時程",
      apply: "申請",
      checklist: "申請清單",
    },
    disclaimer: {
      title: "免責聲明",
      lead: "有關使用本網站的重要說明。",
      body: [
        "本網站僅供一般參考，不構成法律意見，亦不應被依賴為法律意見。",
        "案例更新及刊物以摘要形式記述，或省略程序細節，亦不因此建立律師與客戶關係。",
        "過往結果並不保證相若結果。每宗案件取決於其事實及適用法律。",
        "勤盛大律師事務所及其成員對因使用或依賴本網站資料而引致的損失概不負責。",
      ],
    },
    privacy: {
      title: "私隱",
      lead: "我們如何處理經本網站提交的查詢。",
      body: [
        "您經查詢表格提交的聯絡資料，僅用於回覆查詢及處理事務所事務。",
        "我們不會出售個人資料。此為示範網站：上線前請替換為完整私隱政策。",
      ],
    },
  },
} as const;

export type UIDictionary = (typeof ui)["en"];

export function t(locale: Locale): UIDictionary {
  return ui[locale] as UIDictionary;
}

export const seniorityLabel = {
  en: {
    "Senior Counsel": "Senior Counsel",
    Counsel: "Counsel",
    "Door Tenant": "Door Tenant",
  },
  zh: {
    "Senior Counsel": "資深大律師",
    Counsel: "大律師",
    "Door Tenant": "外間租戶",
  },
} as const;

/** Display name for a member in the active locale only */
export function memberDisplayName(
  member: { name: string; nameZh?: string },
  locale: Locale,
): string {
  if (locale === "zh") return member.nameZh || member.name;
  return member.name;
}

/** Display name for an expertise area in the active locale only */
export function expertiseDisplayName(
  area: { name: string; nameZh: string },
  locale: Locale,
): string {
  return locale === "zh" ? area.nameZh : area.name;
}

export function memberBio(
  member: { bio: string; bioZh?: string },
  locale: Locale,
): string {
  if (locale === "zh") return member.bioZh || member.bio;
  return member.bio;
}

export function expertiseSummary(
  area: { summary: string; summaryZh?: string },
  locale: Locale,
): string {
  if (locale === "zh") return area.summaryZh || area.summary;
  return area.summary;
}
