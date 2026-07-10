import type { Locale } from "./i18n";

/** Shared FAQs for GEO / AI-overview style answers */
export const chambersFaqs = {
  en: [
    {
      question: "How do I instruct a barrister at Kensington Chambers?",
      answer:
        "Instructing solicitors should contact the Chambers Clerk with the nature of the matter, urgency, preferred counsel where known, and any hearing dates. The Clerk will confirm availability, conflicts, and fee arrangements. Where Direct Access is permitted under the Bar Code, eligible clients may also enquire through the Clerk.",
    },
    {
      question: "Where is Kensington Chambers located?",
      answer:
        "Kensington Chambers is based in Central, Hong Kong. Contact details, telephone, fax, and email for the Chambers Clerk appear on the Contact page. Please replace the demonstration address with chambers’ particulars before production use.",
    },
    {
      question: "What practice areas do members cover?",
      answer:
        "Members accept instructions across civil, commercial, and criminal work, including commercial litigation, civil fraud and asset recovery, arbitration, company restructuring and insolvency, land, banking, family and private client, white-collar crime, regulatory enforcement, and criminal appeals.",
    },
    {
      question: "Do members accept Direct Access instructions?",
      answer:
        "Where permitted under the Hong Kong Bar Association Code of Conduct, members may accept instructions on a Direct Access basis. Eligibility and procedure vary by matter type. Please contact the Chambers Clerk before assuming Direct Access is available.",
    },
    {
      question: "Are case updates on this website legal advice?",
      answer:
        "No. Case updates, news, and publications are summaries for general information only. They do not constitute legal advice, may omit procedural detail, and do not create a solicitor–client or counsel–client relationship. Past results do not guarantee similar outcomes.",
    },
  ],
  zh: [
    {
      question: "如何委聘勤盛大律師事務所的大律師？",
      answer:
        "延聘律師請聯絡書記，說明案件性質、緊急程度、如已知的首選大律師，以及任何聆訊日期。書記會確認檔期、利益衝突及收費安排。在大律師公會專業守則許可下，合資格客戶亦可經書記查詢直接委聘。",
    },
    {
      question: "勤盛大律師事務所位於何處？",
      answer:
        "勤盛大律師事務所位於香港中環。書記的電話、傳真及電郵載於「聯絡我們」頁。示範地址請於正式上線前替換為實際資料。",
    },
    {
      question: "成員的執業範疇包括哪些？",
      answer:
        "成員承接民事、商業及刑事工作，包括商業訴訟、民事欺詐及資產追回、仲裁、公司重組及破產、土地、銀行、家事及私人客戶、白領罪案、監管執法及刑事上訴等。",
    },
    {
      question: "成員是否接受直接委聘？",
      answer:
        "在香港大律師公會專業守則許可下，成員可接受直接委聘。資格及程序視案件類型而定。請先向書記查詢，勿假定必然適用直接委聘。",
    },
    {
      question: "網站上的案例動態是否構成法律意見？",
      answer:
        "否。案例更新、新聞及刊物僅供一般參考，不構成法律意見，或省略程序細節，亦不建立律師與客戶關係。過往結果並不保證相若結果。",
    },
  ],
} as const;

export const aboutContent = {
  en: {
    introExtra:
      "We are organised as a set of independent barristers sharing clerking, premises, and professional standards. Instructions are accepted through the Chambers Clerk. Our work spans High Court and appellate advocacy, urgent interlocutory applications, arbitration seated in Hong Kong, and complex criminal and regulatory trials.",
    howWeWorkTitle: "How we work",
    howWeWork: [
      "Instructions are received and conflicts checked by the Chambers Clerk.",
      "Counsel are selected for the matter’s subject-matter, seniority, and availability.",
      "Urgent applications — including freezing and proprietary injunctions — are prioritised where diaries allow.",
      "Written work and oral advocacy are prepared to the same standard of precision expected in court.",
    ],
    instructTitle: "Instructing Kensington",
    instructBody:
      "Solicitors instructing Kensington Chambers should write to the Clerk with a concise case summary, key documents where available, and any fixed hearing dates. Fee estimates and counsel recommendations can be provided promptly. For Direct Access eligibility, see the Bar Code and contact the Clerk before sending papers.",
    locationTitle: "Location",
    locationBody:
      "Chambers are situated in Central, Hong Kong — convenient for the High Court, District Court, and major instructing firms. Full postal particulars should replace the demonstration address on this site before launch.",
  },
  zh: {
    introExtra:
      "我們為獨立大律師組成的事務所，共用書記、處所及專業標準。委聘經書記處理。工作涵蓋高等法院及上訴訟辯、緊急非正審申請、以香港為仲裁地的仲裁，以及複雜刑事與監管審訊。",
    howWeWorkTitle: "工作方式",
    howWeWork: [
      "委聘由書記接收，並進行利益衝突查核。",
      "按案件範疇、資歷及檔期選派大律師。",
      "緊急申請（包括凍結令及所有權禁制令）在檔期許可下優先處理。",
      "書面工作與口頭訟辯均以法庭要求的精準標準準備。",
    ],
    instructTitle: "委聘勤盛",
    instructBody:
      "延聘律師請向書記提供簡潔案情摘要、如有的關鍵文件，以及任何已定聆訊日期。收費估算及大律師建議可盡快提供。直接委聘資格請參閱大律師公會專業守則，並於送交文件前先聯絡書記。",
    locationTitle: "位置",
    locationBody:
      "事務所位於香港中環，往來高等法院、區域法院及主要律師行便利。正式上線前，請以實際郵寄地址取代本站示範地址。",
  },
} as const;

export const homeSeo = {
  en: {
    aboutBlurbTitle: "A chambers in Central, Hong Kong",
    aboutBlurb:
      "Kensington Chambers is a barristers’ set practising across civil, commercial, and criminal work. Instructing solicitors contact the Chambers Clerk for availability, conflicts, and fees. Explore our members, expertise, and recent case updates.",
    faqTitle: "Frequently asked questions",
  },
  zh: {
    aboutBlurbTitle: "位於香港中環的大律師事務所",
    aboutBlurb:
      "勤盛大律師事務所執業涵蓋民事、商業及刑事。延聘律師請聯絡書記查詢檔期、利益衝突及收費。歡迎瀏覽成員、執業範疇及最新案例動態。",
    faqTitle: "常見問題",
  },
} as const;

export const pageCopy = {
  en: {
    expertiseBodyTitle: "Scope of work",
    expertiseRelatedTitle: "Related updates",
    expertiseFaqTitle: "Questions about this area",
    membersLeadLong:
      "Senior Counsel, Counsel, and Door Tenants of Kensington Chambers. Profiles summarise call year, seniority, and primary practice areas. To instruct, contact the Chambers Clerk.",
    updatesLeadLong:
      "Case outcomes, chambers news, and publications from Kensington Chambers. Notes are summaries for information only and do not constitute legal advice.",
    contactLeadLong:
      "Instructing solicitors and Direct Access enquiries should contact the Chambers Clerk in Central, Hong Kong. Use the form below or email clerk@kensingtonchambers.hk.",
    joinLeadLong:
      "Pupillage, tenancy, and mini-pupillage at Kensington Chambers. Applications are considered against academic record, advocacy potential, and fit with chambers’ practice.",
  },
  zh: {
    expertiseBodyTitle: "工作範圍",
    expertiseRelatedTitle: "相關動態",
    expertiseFaqTitle: "有關本範疇的問題",
    membersLeadLong:
      "勤盛大律師事務所之資深大律師、大律師及外間租戶。簡介載列獲認許年份、資歷及主要執業範疇。如欲委聘，請聯絡書記。",
    updatesLeadLong:
      "勤盛大律師事務所的庭審結果、新聞及刊物。內容為摘要，僅供參考，不構成法律意見。",
    contactLeadLong:
      "延聘律師及直接委聘查詢，請聯絡位於香港中環的書記。可使用下列表格，或電郵 clerk@kensingtonchambers.hk。",
    joinLeadLong:
      "勤盛提供實習大律師、租用席位及微型實習。申請將按學術成績、訟辯潛質及與事務所執業的配合程度審核。",
  },
} as const;

export function faqsForLocale(locale: Locale) {
  return [...chambersFaqs[locale]];
}
