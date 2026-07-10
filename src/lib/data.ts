import type { ExpertiseArea, Member } from "./types";

export const members: Member[] = [
  {
    slug: "alexandra-chen",
    name: "Alexandra Chen",
    nameZh: "陳雅琳",
    callYear: 2008,
    seniority: "Counsel",
    areas: ["commercial-law", "civil-fraud", "arbitration"],
    bio: "Alexandra practises commercial litigation, civil fraud, and international arbitration. She appears regularly in the High Court and in arbitrations seated in Hong Kong, and is frequently instructed in urgent interlocutory applications including freezing and proprietary injunctions.",
    bioZh:
      "陳雅琳大律師執業範疇為商業訴訟、民事欺詐及國際仲裁，經常於高等法院出庭，並參與以香港為仲裁地的仲裁；亦常獲委聘處理緊急非正審申請，包括凍結令及所有權禁制令。",
    bioLong:
      "Alexandra’s practice centres on high-value commercial disputes, civil fraud, and arbitration. She is instructed in contractual and joint-venture litigation, tracing and asset-recovery claims, and urgent injunctive relief in the Court of First Instance. In arbitration, she acts in Hong Kong–seated references and related court applications for interim measures, enforcement, and set-aside. She works closely with instructing solicitors on case strategy from the first urgent application through trial or final award.",
    bioLongZh:
      "陳雅琳大律師的執業重心為高額商業爭議、民事欺詐及仲裁。她獲委聘處理合約及合資訴訟、追蹤及資產追回申索，以及原訟法庭的緊急禁制濟助。仲裁方面，她參與以香港為仲裁地的案件，以及相關的臨時措施、執行及撤銷裁決的法院申請。她與延聘律師緊密合作，由首次緊急申請至審訊或最終裁決，共同制定策略。",
  },
  {
    slug: "marcus-wong",
    name: "Marcus Wong",
    nameZh: "黃文卓",
    callYear: 1999,
    seniority: "Senior Counsel",
    areas: ["white-collar-crime", "regulatory", "criminal-appeals"],
    bio: "Marcus specialises in white-collar crime, regulatory enforcement, and criminal appeals. He has appeared in a number of substantial fraud and money-laundering trials in the District Court and the High Court.",
    bioZh:
      "黃文卓資深大律師專長白領罪案、監管執法及刑事上訴，曾於區域法院及高等法院參與多宗重大欺詐及清洗黑錢審訊。",
    bioLong:
      "Marcus SC is instructed in complex financial crime, market misconduct, and regulatory prosecutions and defences. His work includes money-laundering and fraud trials, SFC and HKMA-related enforcement, and appeals to the Court of Appeal and the Court of Final Appeal. He is accustomed to document-heavy cases, expert evidence, and the interface between criminal process and parallel civil or regulatory proceedings. Solicitors instruct him both as leading counsel and for early strategic advice.",
    bioLongZh:
      "黃文卓資深大律師獲委聘處理複雜金融罪案、市場失當行為，以及監管檢控與辯護。工作包括清洗黑錢及欺詐審訊、與證監會及金管局相關的執法，以及向上訴法庭及終審法院提出的上訴。他熟悉文件量大的案件、專家證據，以及刑事程序與平行民事或監管程序的交界。延聘律師委聘他出任首席大律師，或於早期提供策略意見。",
  },
  {
    slug: "helena-lau",
    name: "Helena Lau",
    nameZh: "劉凱寧",
    callYear: 2015,
    seniority: "Counsel",
    areas: ["company-insolvency", "banking", "land-law"],
    bio: "Helena’s practice covers company and insolvency, banking disputes, and land-related litigation. She is frequently instructed in interlocutory injunction applications and winding-up petitions.",
    bioZh:
      "劉凱寧大律師執業涵蓋公司及破產、銀行糾紛及土地訴訟，經常獲委聘處理非正審禁制令申請及清盤呈請。",
    bioLong:
      "Helena advises and appears in company and insolvency matters, including winding-up petitions, schemes of arrangement, and directors’ duties claims. Her banking work covers guarantees, recovery actions, and disputes arising from financial products. In land law, she is instructed in deed of mutual covenant disputes, adverse possession, and conveyancing litigation. She is regularly briefed for urgent interlocutory hearings where timing and full and frank disclosure are critical.",
    bioLongZh:
      "劉凱寧大律師就公司及破產事宜提供意見並出庭，包括清盤呈請、協議安排及董事責任申索。銀行工作涵蓋擔保、追討訴訟及金融產品糾紛。土地法方面，她獲委聘處理大廈公契糾紛、逆權管有及物業轉易訴訟。她經常獲委聘處理緊急非正審聆訊，尤其重視時限及全面坦誠披露。",
  },
  {
    slug: "james-ip",
    name: "James Ip",
    nameZh: "葉俊希",
    callYear: 2012,
    seniority: "Counsel",
    areas: ["family", "probate", "equity-trusts"],
    bio: "James advises on family and private client matters, probate disputes, and equity and trusts. He appears in the Family Court and the Court of First Instance.",
    bioZh:
      "葉俊希大律師處理家事及私人客戶事務、遺產糾紛，以及衡平法與信託，於家事法庭及原訟法庭出庭。",
    bioLong:
      "James’s practice focuses on matrimonial finance, children matters, probate and estate disputes, and claims in equity and trusts. He appears in the Family Court and the Court of First Instance, and advises on interlocutory applications, settlement strategy, and the interaction between family proceedings and trust or company structures. Instructing solicitors brief him for both advisory work and contested hearings.",
    bioLongZh:
      "葉俊希大律師的執業重心為婚姻財務、子女事宜、遺產及遺產糾紛，以及衡平法與信託申索。他於家事法庭及原訟法庭出庭，並就非正審申請、和解策略，以及家事程序與信託或公司架構的交界提供意見。延聘律師委聘他處理諮詢工作及爭議性聆訊。",
  },
];

type ExpertiseExtra = {
  body: string;
  bodyZh: string;
  bullets: string[];
  bulletsZh: string[];
  faqs: { question: string; answer: string }[];
  faqsZh: { question: string; answer: string }[];
};

const expertiseExtras: Record<string, ExpertiseExtra> = {
  "commercial-law": {
    body: "Members of Kensington Chambers are instructed in contractual disputes, joint-venture breakdowns, shareholder conflicts, and complex commercial trials in the High Court. Work often involves urgent interlocutory relief, disclosure battles, and coordination with arbitration or overseas proceedings.",
    bodyZh:
      "勤盛成員獲委聘處理合約糾紛、合資破裂、股東爭議，以及高等法院的複雜商業審訊。工作常涉及緊急非正審濟助、文件披露爭議，以及與仲裁或海外程序的協調。",
    bullets: [
      "Breach of contract and commercial torts",
      "Joint ventures and shareholder disputes",
      "Urgent injunctions and disclosure applications",
      "Trials and appeals in the High Court",
    ],
    bulletsZh: ["違約及商業侵權", "合資及股東爭議", "緊急禁制令及披露申請", "高等法院審訊及上訴"],
    faqs: [
      {
        question: "Can Kensington counsel act in urgent commercial injunctions?",
        answer:
          "Yes. Members are regularly instructed in urgent interlocutory applications, including freezing and proprietary injunctions, subject to diary and conflicts clearance through the Clerk.",
      },
    ],
    faqsZh: [
      {
        question: "勤盛大律師可否處理緊急商業禁制令？",
        answer: "可以。成員經常獲委聘處理緊急非正審申請，包括凍結令及所有權禁制令，惟須經書記確認檔期及利益衝突。",
      },
    ],
  },
  "civil-fraud": {
    body: "Civil fraud and asset-recovery work at Kensington Chambers includes freezing orders, tracing claims, proprietary injunctions, and related contempt and disclosure applications. Counsel are accustomed to tight timelines and the need for full and frank disclosure on without-notice applications.",
    bodyZh:
      "勤盛的民事欺詐及資產追回工作包括凍結令、追蹤申索、所有權禁制令，以及相關藐視法庭及披露申請。大律師熟悉緊絀時限，以及單方面申請中全面坦誠披露的要求。",
    bullets: [
      "Mareva / freezing injunctions",
      "Proprietary injunctions and tracing",
      "Norwich Pharmacal and disclosure orders",
      "Enforcement and contempt applications",
    ],
    bulletsZh: ["Mareva／凍結禁制令", "所有權禁制令及追蹤", "Norwich Pharmacal 及披露命令", "執行及藐視法庭申請"],
    faqs: [
      {
        question: "How quickly can counsel be instructed for a freezing order?",
        answer:
          "Contact the Chambers Clerk as early as possible with the draft papers and hearing window. Availability depends on diary and conflicts; urgent matters are prioritised where possible.",
      },
    ],
    faqsZh: [
      {
        question: "凍結令可多快委聘大律師？",
        answer: "請盡早聯絡書記，並提供草擬文件及聆訊時段。檔期視日記及利益衝突而定；緊急事項在可能情況下優先處理。",
      },
    ],
  },
  arbitration: {
    body: "Members act in domestic and international arbitrations seated in Hong Kong, and in court applications supporting arbitration — interim measures, enforcement of awards, and challenges. Instructions often come from solicitors coordinating multi-jurisdictional disputes.",
    bodyZh:
      "成員參與以香港為仲裁地的本地及國際仲裁，以及支援仲裁的法院申請——臨時措施、裁決執行及挑戰。委聘常來自協調跨法域爭議的律師。",
    bullets: [
      "Hong Kong–seated commercial arbitration",
      "Interim measures in aid of arbitration",
      "Enforcement and set-aside of awards",
      "Arbitration-related High Court applications",
    ],
    bulletsZh: ["以香港為仲裁地的商業仲裁", "支援仲裁的臨時措施", "裁決執行及撤銷", "與仲裁相關的高等法院申請"],
    faqs: [
      {
        question: "Do members appear both as counsel in arbitration and in related court proceedings?",
        answer:
          "Yes. The same counsel may be instructed in the reference and in supporting High Court applications, subject to the rules of the seat and any institutional constraints.",
      },
    ],
    faqsZh: [
      {
        question: "成員可否同時在仲裁及相關法院程序中出庭？",
        answer: "可以。同一大律師可獲委聘處理仲裁本身及支援性高等法院申請，惟須符合仲裁地規則及機構限制。",
      },
    ],
  },
  "company-insolvency": {
    body: "Company, restructuring, and insolvency instructions cover winding-up petitions, schemes of arrangement, directors’ duties, and disputes arising in liquidation or provisional liquidation. Counsel appear in the Companies Court and advise on strategy at the intersection of insolvency and commercial litigation.",
    bodyZh:
      "公司、重組及破產委聘涵蓋清盤呈請、協議安排、董事責任，以及清盤或臨時清盤中的爭議。大律師於公司法庭出庭，並就破產與商業訴訟交界的策略提供意見。",
    bullets: [
      "Compulsory and creditors’ voluntary winding-up",
      "Schemes of arrangement and restructuring",
      "Directors’ duties and misfeasance claims",
      "Provisional liquidation and validation orders",
    ],
    bulletsZh: ["強制及債權人自動清盤", "協議安排及重組", "董事責任及不當行為申索", "臨時清盤及確認命令"],
    faqs: [
      {
        question: "Can counsel act on both petitioning and opposing winding-up petitions?",
        answer:
          "Yes, subject to conflicts. Contact the Clerk with the petition timeline and any related commercial proceedings.",
      },
    ],
    faqsZh: [
      {
        question: "大律師可否同時處理提出或反對清盤呈請？",
        answer: "可以，惟須通過利益衝突查核。請向書記提供呈請時程及任何相關商業程序。",
      },
    ],
  },
  banking: {
    body: "Banking and financial services work includes recovery actions, guarantee disputes, and litigation arising from structured products and lending facilities. Members are instructed by banks, borrowers, and guarantors in the High Court and in related interlocutory applications.",
    bodyZh:
      "銀行及金融服務工作包括追討訴訟、擔保爭議，以及結構性產品及貸款融資引起的訴訟。成員獲銀行、借款人及擔保人委聘，於高等法院及相關非正審申請中出庭。",
    bullets: [
      "Debt recovery and enforcement",
      "Guarantee and security disputes",
      "Financial products litigation",
      "Interlocutory injunctions in banking claims",
    ],
    bulletsZh: ["債務追討及執行", "擔保及抵押爭議", "金融產品訴訟", "銀行申索中的非正審禁制令"],
    faqs: [
      {
        question: "Do members act for both lenders and borrowers?",
        answer: "Yes. Instructions are accepted for lenders, borrowers, and guarantors, subject to conflicts clearance.",
      },
    ],
    faqsZh: [
      {
        question: "成員是否同時接受貸款人及借款人委聘？",
        answer: "是。在通過利益衝突查核後，可接受貸款人、借款人及擔保人的委聘。",
      },
    ],
  },
  construction: {
    body: "Construction and infrastructure disputes include delay and disruption claims, payment disputes, and related arbitration or litigation. Counsel are instructed on both advisory and advocacy briefs arising from major projects in Hong Kong.",
    bodyZh:
      "建築及基建爭議包括延誤及干擾申索、付款爭議，以及相關仲裁或訴訟。大律師獲委聘處理香港大型項目引起的諮詢及訟辯工作。",
    bullets: [
      "Delay, disruption, and prolongation claims",
      "Payment and final account disputes",
      "Construction arbitration and litigation",
      "Injunctive relief in project disputes",
    ],
    bulletsZh: ["延誤、干擾及延長工期申索", "付款及最終帳目爭議", "建築仲裁及訴訟", "項目爭議中的禁制濟助"],
    faqs: [
      {
        question: "Do members appear in construction arbitration as well as court?",
        answer: "Yes. Members are instructed in construction arbitration and in related High Court applications.",
      },
    ],
    faqsZh: [
      {
        question: "成員是否同時處理建築仲裁及法院程序？",
        answer: "是。成員獲委聘處理建築仲裁及相關高等法院申請。",
      },
    ],
  },
  "land-law": {
    body: "Land law instructions cover title disputes, adverse possession, deed of mutual covenant claims involving owners’ corporations, and conveyancing litigation. Appellate work includes clarification of waiver and acquiescence principles in DMC disputes.",
    bodyZh:
      "土地法委聘涵蓋業權爭議、逆權管有、涉及業主立案法團的大廈公契申索，以及物業轉易訴訟。上訴工作包括釐清大廈公契爭議中放棄與默許的原則。",
    bullets: [
      "Title and adverse possession",
      "Deed of mutual covenant disputes",
      "Owners’ corporation litigation",
      "Conveyancing and land-related injunctions",
    ],
    bulletsZh: ["業權及逆權管有", "大廈公契糾紛", "業主立案法團訴訟", "物業轉易及土地相關禁制令"],
    faqs: [
      {
        question: "Can counsel act for owners’ corporations and individual owners?",
        answer:
          "Yes, subject to conflicts. Many DMC disputes involve owners’ corporations; early conflict checks through the Clerk are essential.",
      },
    ],
    faqsZh: [
      {
        question: "大律師可否同時代表業主立案法團及個別業主？",
        answer: "可以，惟須通過利益衝突查核。大廈公契爭議常涉及業主立案法團；請及早經書記查核。",
      },
    ],
  },
  employment: {
    body: "Employment instructions include wrongful dismissal, restraint of trade, confidential information, and employment-related injunctions. Counsel appear in the Labour Tribunal appeals path and in the High Court where appropriate.",
    bodyZh:
      "僱傭委聘包括不當解僱、貿易限制、機密資料，以及僱傭相關禁制令。大律師於勞資審裁處上訴途徑及適當的高等法院程序中出庭。",
    bullets: [
      "Wrongful and constructive dismissal",
      "Restraint of trade and garden leave",
      "Confidential information and springboard relief",
      "Employment injunctions",
    ],
    bulletsZh: ["不當及構定解僱", "貿易限制及園藝假期", "機密資料及跳板濟助", "僱傭禁制令"],
    faqs: [
      {
        question: "Do members act for employers and employees?",
        answer: "Yes. Instructions are accepted for both sides, subject to conflicts.",
      },
    ],
    faqsZh: [
      {
        question: "成員是否同時接受僱主及僱員委聘？",
        answer: "是。在通過利益衝突查核後，可接受雙方委聘。",
      },
    ],
  },
  defamation: {
    body: "Defamation work covers libel and slander claims, interim injunctions, and related interlocutory applications. Counsel advise on strategy where reputation, media publication, and urgent relief intersect.",
    bodyZh:
      "誹謗工作涵蓋書面及口頭誹謗申索、臨時禁制令及相關非正審申請。大律師就聲譽、媒體發表與緊急濟助交界的策略提供意見。",
    bullets: [
      "Libel and slander claims",
      "Interim injunctions restraining publication",
      "Meaning and justification issues",
      "Related disclosure applications",
    ],
    bulletsZh: ["書面及口頭誹謗申索", "限制發表的臨時禁制令", "含義及免責辯護爭議", "相關披露申請"],
    faqs: [
      {
        question: "Can urgent injunctions be sought to restrain publication?",
        answer:
          "In appropriate cases, yes. Contact the Clerk immediately with draft papers; timing and the American Cyanamid principles are critical.",
      },
    ],
    faqsZh: [
      {
        question: "可否申請緊急禁制令限制發表？",
        answer: "在適當案件中可以。請立即向書記提供草擬文件；時限及 American Cyanamid 原則至關重要。",
      },
    ],
  },
  family: {
    body: "Family and private client work includes matrimonial finance, children matters, and related private client disputes. Counsel appear in the Family Court and advise on the interaction with trusts and company structures.",
    bodyZh:
      "家事及私人客戶工作包括婚姻財務、子女事宜及相關私人客戶糾紛。大律師於家事法庭出庭，並就與信託及公司架構的交界提供意見。",
    bullets: [
      "Matrimonial finance and ancillary relief",
      "Children and custody-related applications",
      "Private client disputes",
      "Interface with trusts and companies",
    ],
    bulletsZh: ["婚姻財務及附屬濟助", "子女及管養相關申請", "私人客戶糾紛", "與信託及公司的交界"],
    faqs: [
      {
        question: "Do members appear in both the Family Court and the Court of First Instance?",
        answer: "Yes, depending on the nature and value of the dispute.",
      },
    ],
    faqsZh: [
      {
        question: "成員是否同時於家事法庭及原訟法庭出庭？",
        answer: "是，視爭議性質及金額而定。",
      },
    ],
  },
  "equity-trusts": {
    body: "Equity and trusts instructions cover trust disputes, fiduciary claims, and equitable remedies including tracing and accounts. Work often overlaps with commercial fraud, company, and private client matters.",
    bodyZh:
      "衡平法及信託委聘涵蓋信託糾紛、受信申索，以及追蹤及帳目等衡平濟助。工作常與商業欺詐、公司及私人客戶事宜重疊。",
    bullets: [
      "Trust construction and breach claims",
      "Fiduciary duties and accounts",
      "Equitable tracing and proprietary claims",
      "Remedies including injunctions and receivership",
    ],
    bulletsZh: ["信託解釋及違約申索", "受信責任及帳目", "衡平追蹤及所有權申索", "禁制令及接管等濟助"],
    faqs: [
      {
        question: "Can trust disputes be heard together with related company claims?",
        answer:
          "Often yes, where the facts overlap. Case management and pleadings strategy should be discussed early with counsel via the Clerk.",
      },
    ],
    faqsZh: [
      {
        question: "信託爭議可否與相關公司申索一併審理？",
        answer: "事實重疊時通常可以。案件管理及狀書策略應及早經書記與大律師商討。",
      },
    ],
  },
  "intellectual-property": {
    body: "Intellectual property instructions include trade mark and copyright disputes, confidential information claims, and related interlocutory relief. Counsel advise on urgent applications to restrain misuse of IP and trade secrets.",
    bodyZh:
      "知識產權委聘包括商標及版權爭議、機密資料申索，以及相關非正審濟助。大律師就限制濫用知識產權及商業秘密的緊急申請提供意見。",
    bullets: [
      "Trade mark and passing-off claims",
      "Copyright infringement",
      "Confidential information and trade secrets",
      "Interim injunctions in IP disputes",
    ],
    bulletsZh: ["商標及假冒申索", "版權侵權", "機密資料及商業秘密", "知識產權爭議中的臨時禁制令"],
    faqs: [
      {
        question: "Do members handle both advisory and contested IP hearings?",
        answer: "Yes. Instructions cover advice, urgent injunctions, and substantive trials or appeals.",
      },
    ],
    faqsZh: [
      {
        question: "成員是否同時處理知識產權諮詢及爭議聆訊？",
        answer: "是。委聘涵蓋意見、緊急禁制令，以及實質審訊或上訴。",
      },
    ],
  },
  "professional-negligence": {
    body: "Professional liability and discipline work includes claims against professionals and representation in disciplinary proceedings. Counsel are instructed where professional standards, causation, and quantum are in issue.",
    bodyZh:
      "專業疏忽及紀律工作包括針對專業人士的申索，以及紀律程序中的代表。大律師在專業標準、因果關係及損害賠償有爭議時獲委聘。",
    bullets: [
      "Negligence claims against professionals",
      "Disciplinary tribunal advocacy",
      "Limitation and causation issues",
      "Settlement and quantum advice",
    ],
    bulletsZh: ["針對專業人士的疏忽申索", "紀律審裁處訟辯", "時效及因果關係爭議", "和解及損害賠償意見"],
    faqs: [
      {
        question: "Can the same counsel act in civil claims and related disciplinary proceedings?",
        answer:
          "Sometimes, subject to conflicts and the rules of the relevant profession. Discuss the full picture with the Clerk at the outset.",
      },
    ],
    faqsZh: [
      {
        question: "同一大律師可否同時處理民事申索及相關紀律程序？",
        answer: "視利益衝突及相關專業規則而定。請一開始即向書記說明全貌。",
      },
    ],
  },
  "criminal-appeals": {
    body: "Criminal prosecution, defence, and appeals cover trials and appeals in the Magistracy, District Court, and High Court. Members are instructed for both prosecution and defence briefs, and for appellate advocacy.",
    bodyZh:
      "刑事檢控、辯護及上訴涵蓋裁判法院、區域法院及高等法院的審訊與上訴。成員接受檢控及辯護委聘，以及上訴訟辯。",
    bullets: [
      "Trials in the Magistracy and District Court",
      "High Court criminal work",
      "Appeals against conviction and sentence",
      "Bail and interlocutory criminal applications",
    ],
    bulletsZh: ["裁判法院及區域法院審訊", "高等法院刑事工作", "定罪及判刑上訴", "保釋及刑事非正審申請"],
    faqs: [
      {
        question: "Do members accept both prosecution and defence instructions?",
        answer: "Yes, subject to conflicts and availability. Contact the Clerk with the charge sheet and hearing dates.",
      },
    ],
    faqsZh: [
      {
        question: "成員是否同時接受檢控及辯護委聘？",
        answer: "是，惟須通過利益衝突查核及檔期確認。請向書記提供控罪及聆訊日期。",
      },
    ],
  },
  "white-collar-crime": {
    body: "White-collar crime instructions include fraud, money laundering, and complex financial crime trials. Counsel are experienced in document-heavy prosecutions and defences, and in the interface with regulatory investigations.",
    bodyZh:
      "白領罪案委聘包括欺詐、清洗黑錢及複雜金融罪案審訊。大律師熟悉文件量大的檢控與辯護，以及與監管調查的交界。",
    bullets: [
      "Fraud and deception offences",
      "Money-laundering trials",
      "Complex financial crime",
      "Parallel regulatory investigations",
    ],
    bulletsZh: ["欺詐及欺騙罪行", "清洗黑錢審訊", "複雜金融罪案", "平行監管調查"],
    faqs: [
      {
        question: "Can counsel be instructed at the investigation stage?",
        answer:
          "Yes. Early advice on interviews, production orders, and strategy is often critical. Contact the Clerk before formal charges where possible.",
      },
    ],
    faqsZh: [
      {
        question: "調查階段可否委聘大律師？",
        answer: "可以。就會面、提交令及策略的早期意見往往關鍵。如可能，請在正式起訴前聯絡書記。",
      },
    ],
  },
  regulatory: {
    body: "Regulatory offences and market misconduct work includes SFC and HKMA enforcement, market misconduct proceedings, and related criminal or disciplinary interfaces. Counsel advise on strategy where regulatory and criminal exposure overlap.",
    bodyZh:
      "監管罪行及市場失當工作包括證監會及金管局執法、市場失當程序，以及相關刑事或紀律交界。大律師就監管與刑事風險重疊時的策略提供意見。",
    bullets: [
      "SFC enforcement and market misconduct",
      "HKMA-related regulatory matters",
      "Regulatory interviews and production",
      "Interface with criminal proceedings",
    ],
    bulletsZh: ["證監會執法及市場失當", "金管局相關監管事宜", "監管會面及提交文件", "與刑事程序的交界"],
    faqs: [
      {
        question: "Do members appear in both regulatory tribunals and the criminal courts?",
        answer: "Yes, where the matter spans both forums. Conflicts and privilege issues should be flagged early.",
      },
    ],
    faqsZh: [
      {
        question: "成員是否同時於監管審裁處及刑事法院出庭？",
        answer: "是，如案件橫跨兩個論壇。利益衝突及特權問題應及早提出。",
      },
    ],
  },
  extradition: {
    body: "Criminal ancillary matters include extradition, restraint and confiscation, forfeiture, and mutual legal assistance. Counsel are instructed in High Court applications and related advisory work.",
    bodyZh:
      "刑事附帶事宜包括引渡、限制及充公、沒收，以及刑事事宜相互法律協助。大律師獲委聘處理高等法院申請及相關諮詢工作。",
    bullets: [
      "Extradition proceedings",
      "Restraint and confiscation orders",
      "Forfeiture applications",
      "Mutual legal assistance",
    ],
    bulletsZh: ["引渡程序", "限制及充公命令", "沒收申請", "相互法律協助"],
    faqs: [
      {
        question: "How urgently should counsel be instructed in restraint applications?",
        answer:
          "Immediately. Restraint and related orders often move on short notice. Contact the Clerk with the papers and return date.",
      },
    ],
    faqsZh: [
      {
        question: "限制令申請應多快委聘大律師？",
        answer: "應立即委聘。限制及相關命令往往在短通知下進行。請向書記提供文件及覆核日期。",
      },
    ],
  },
};

const defaultExtra: ExpertiseExtra = {
  body: "Members of Kensington Chambers accept instructions in this area. Contact the Chambers Clerk for counsel recommendations and availability.",
  bodyZh: "勤盛成員承接此範疇的委聘。請聯絡書記查詢大律師建議及檔期。",
  bullets: ["Advisory work", "Interlocutory applications", "Trials and appeals"],
  bulletsZh: ["諮詢工作", "非正審申請", "審訊及上訴"],
  faqs: [
    {
      question: "How do I instruct counsel in this area?",
      answer: "Contact the Chambers Clerk with a brief case summary and any hearing dates.",
    },
  ],
  faqsZh: [
    {
      question: "如何委聘此範疇的大律師？",
      answer: "請向書記提供簡潔案情摘要及任何聆訊日期。",
    },
  ],
};

const expertiseBase = [
  {
    slug: "commercial-law",
    name: "Commercial Law",
    nameZh: "商業法",
    group: "civil" as const,
    summary: "Contractual disputes, joint ventures, and complex commercial litigation in the High Court.",
    summaryZh: "高等法院的合約糾紛、合資企業及複雜商業訴訟。",
  },
  {
    slug: "civil-fraud",
    name: "Civil Fraud, Asset Recovery & Injunctions",
    nameZh: "民事欺詐、資產追回及禁制令",
    group: "civil" as const,
    summary: "Freezing orders, tracing claims, and urgent injunctive relief.",
    summaryZh: "凍結令、追蹤申索及緊急禁制濟助。",
  },
  {
    slug: "arbitration",
    name: "Arbitration",
    nameZh: "仲裁",
    group: "civil" as const,
    summary: "Domestic and international arbitration, enforcement and set-aside.",
    summaryZh: "本地及國際仲裁、執行及撤銷裁決。",
  },
  {
    slug: "company-insolvency",
    name: "Company, Restructuring & Insolvency",
    nameZh: "公司、重組及破產",
    group: "civil" as const,
    summary: "Winding-up, schemes of arrangement, directors’ duties, and restructuring.",
    summaryZh: "清盤、協議安排、董事責任及重組。",
  },
  {
    slug: "banking",
    name: "Banking & Financial Services",
    nameZh: "銀行及金融服務",
    group: "civil" as const,
    summary: "Banking disputes, guarantees, and financial products litigation.",
    summaryZh: "銀行糾紛、擔保及金融產品訴訟。",
  },
  {
    slug: "construction",
    name: "Construction & Infrastructure",
    nameZh: "建築及基建",
    group: "civil" as const,
    summary: "Construction claims, delay, and infrastructure disputes.",
    summaryZh: "建築申索、延誤及基建糾紛。",
  },
  {
    slug: "land-law",
    name: "Land Law",
    nameZh: "土地法",
    group: "civil" as const,
    summary: "Title, adverse possession, DMC disputes, and conveyancing litigation.",
    summaryZh: "業權、逆權管有、大廈公契糾紛及物業轉易訴訟。",
  },
  {
    slug: "employment",
    name: "Employment",
    nameZh: "僱傭",
    group: "civil" as const,
    summary: "Wrongful dismissal, restraint of trade, and employment injunctions.",
    summaryZh: "不當解僱、貿易限制及僱傭禁制令。",
  },
  {
    slug: "defamation",
    name: "Defamation",
    nameZh: "誹謗",
    group: "civil" as const,
    summary: "Libel, slander, and related interlocutory applications.",
    summaryZh: "書面及口頭誹謗，以及相關非正審申請。",
  },
  {
    slug: "family",
    name: "Family Law & Private Client",
    nameZh: "家事及私人客戶",
    group: "civil" as const,
    summary: "Matrimonial finance, children, and private client disputes.",
    summaryZh: "婚姻財務、子女事宜及私人客戶糾紛。",
  },
  {
    slug: "equity-trusts",
    name: "Equity & Trusts",
    nameZh: "衡平法及信託",
    group: "civil" as const,
    summary: "Trust disputes, fiduciary claims, and equitable remedies.",
    summaryZh: "信託糾紛、受信申索及衡平濟助。",
  },
  {
    slug: "intellectual-property",
    name: "Intellectual Property",
    nameZh: "知識產權",
    group: "civil" as const,
    summary: "Trade marks, copyright, and confidential information.",
    summaryZh: "商標、版權及機密資料。",
  },
  {
    slug: "professional-negligence",
    name: "Professional Liability & Discipline",
    nameZh: "專業疏忽及紀律",
    group: "civil" as const,
    summary: "Claims against professionals and disciplinary proceedings.",
    summaryZh: "針對專業人士的申索及紀律程序。",
  },
  {
    slug: "criminal-appeals",
    name: "Criminal Prosecution, Defence & Appeals",
    nameZh: "刑事檢控、辯護及上訴",
    group: "criminal" as const,
    summary: "Trials and appeals in the Magistracy, District Court, and High Court.",
    summaryZh: "於裁判法院、區域法院及高等法院的審訊與上訴。",
  },
  {
    slug: "white-collar-crime",
    name: "White-Collar Crime",
    nameZh: "白領罪案",
    group: "criminal" as const,
    summary: "Fraud, money laundering, and complex financial crime.",
    summaryZh: "欺詐、清洗黑錢及複雜金融罪案。",
  },
  {
    slug: "regulatory",
    name: "Regulatory Offences & Market Misconduct",
    nameZh: "監管罪行及市場失當",
    group: "criminal" as const,
    summary: "SFC, HKMA, and other regulatory enforcement.",
    summaryZh: "證監會、金管局及其他監管執法。",
  },
  {
    slug: "extradition",
    name: "Criminal Ancillary Matters",
    nameZh: "刑事附帶事宜",
    group: "criminal" as const,
    summary: "Extradition, restraint, confiscation, forfeiture, and mutual legal assistance.",
    summaryZh: "引渡、限制、充公、沒收及刑事事宜相互法律協助。",
  },
];

export const expertiseAreas: ExpertiseArea[] = expertiseBase.map((area) => {
  const extra = expertiseExtras[area.slug] || defaultExtra;
  return {
    ...area,
    body: extra.body,
    bodyZh: extra.bodyZh,
    bullets: extra.bullets,
    bulletsZh: extra.bulletsZh,
    faqs: extra.faqs,
    faqsZh: extra.faqsZh,
  };
});

export function getMember(slug: string) {
  return members.find((m) => m.slug === slug);
}

export function getExpertise(slug: string) {
  return expertiseAreas.find((e) => e.slug === slug);
}

export function expertiseBody(area: ExpertiseArea, locale: "en" | "zh") {
  if (locale === "zh") return area.bodyZh || area.body || area.summaryZh || area.summary;
  return area.body || area.summary;
}

export function expertiseBullets(area: ExpertiseArea, locale: "en" | "zh") {
  if (locale === "zh") return area.bulletsZh || area.bullets || [];
  return area.bullets || [];
}

export function expertiseFaqs(area: ExpertiseArea, locale: "en" | "zh") {
  if (locale === "zh") return area.faqsZh || area.faqs || [];
  return area.faqs || [];
}

export function memberBioLong(member: Member, locale: "en" | "zh") {
  if (locale === "zh") return member.bioLongZh || member.bioZh || member.bio;
  return member.bioLong || member.bio;
}
