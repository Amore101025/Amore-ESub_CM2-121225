// Type definitions for our data structures
export type Language = 'zh' | 'en';
export type Theme = 'light' | 'dark';

export interface PainterPalette {
  accent: string;
  accentStrong: string;
  soft: string;
}

export const painterPalettes: Record<string, PainterPalette> = {
  monet:     { accent: "#5ab3e8", accentStrong: "#1c7bbf", soft: "rgba(90,179,232,0.16)" },
  vangogh:   { accent: "#ffb400", accentStrong: "#e09100", soft: "rgba(255,180,0,0.18)" },
  picasso:   { accent: "#ff6f61", accentStrong: "#e04a3b", soft: "rgba(255,111,97,0.18)" },
  kandinsky: { accent: "#d6458c", accentStrong: "#b12b70", soft: "rgba(214,69,140,0.18)" },
  mondrian:  { accent: "#e13232", accentStrong: "#bd1818", soft: "rgba(225,50,50,0.18)" },
  hokusai:   { accent: "#0077b6", accentStrong: "#005082", soft: "rgba(0,119,182,0.2)" },
  michelangelo:{ accent: "#c19a6b", accentStrong: "#a6763f", soft: "rgba(193,154,107,0.22)" },
  davinci:   { accent: "#a57c52", accentStrong: "#875b30", soft: "rgba(165,124,82,0.2)" },
  rembrandt: { accent: "#8c5b2f", accentStrong: "#6b411b", soft: "rgba(140,91,47,0.22)" },
  klimt:     { accent: "#f1c40f", accentStrong: "#d4ac0d", soft: "rgba(241,196,15,0.2)" },
  matisse:   { accent: "#16a085", accentStrong: "#0e7860", soft: "rgba(22,160,133,0.2)" },
  rothko:    { accent: "#c0392b", accentStrong: "#992d22", soft: "rgba(192,57,43,0.22)" },
  pollock:   { accent: "#2ecc71", accentStrong: "#27ae60", soft: "rgba(46,204,113,0.2)" },
  dali:      { accent: "#9b59b6", accentStrong: "#7d3c98", soft: "rgba(155,89,182,0.2)" },
  warhol:    { accent: "#ff4fa3", accentStrong: "#e0257e", soft: "rgba(255,79,163,0.22)" },
  chagall:   { accent: "#3498db", accentStrong: "#217dbb", soft: "rgba(52,152,219,0.2)" },
  hopper:    { accent: "#1abc9c", accentStrong: "#16a085", soft: "rgba(26,188,156,0.2)" },
  turner:    { accent: "#f39c12", accentStrong: "#d68910", soft: "rgba(243,156,18,0.2)" },
  seurat:    { accent: "#2980b9", accentStrong: "#1f618d", soft: "rgba(41,128,185,0.2)" },
  frida:     { accent: "#e91e63", accentStrong: "#ad1457", soft: "rgba(233,30,99,0.22)" }
};

export const i18n = {
  zh: {
    title: "醫療器材查驗登記電子化送件系統 案件申辦工作坊",
    subtitle: "114年度食品藥物管理署醫療器材查驗登記電子化送件操作與QA說明",
    versionLabel: "版本",
    version: "Ver.3（2025-05-19）",
    date: "課程日期：2025-12-12",
    scopeTag: "第二、三等級醫療器材",
    themeLabel: "佈景主題",
    langLabel: "語言",
    styleLabel: "畫家風格",

    overviewTitle: "活動大綱",
    badgeWorkshop: "Workshop",
    overviewLead: "本工作坊說明如何運用電子化送件系統辦理醫療器材查驗登記、變更與展延申請。",
    agenda1: "醫療器材查驗登記電子化送件流程與相關規定",
    agenda2: "「醫療器材查驗登記電子化送件系統」案件申辦操作示範",
    agenda3: "案件申辦常見 QA 與近期規定更新",

    timelineTitle: "系統功能精進與優化年表",
    timelineHint: "點選年份節點可查看當年系統功能變革重點。",
    timeline111Label: "初始電子化送件",
    timeline112Label: "離線版服務",
    timeline113Label: "流程與介面優化",
    timeline114Label: "智慧申請 & 補件免附公文",
    timeline11XLabel: "預定開放第一等級",
    timeline111Desc: "111 年起，提供第二、三等級醫療器材查驗登記電子化送件服務，奠定線上申辦基礎。",
    timeline112Desc: "112 年起新增「離線版」申請模式，申請人可燒錄光碟送件，提升多元送件彈性。",
    timeline113Desc: "113 年全面升級及優化申辦流程與操作介面（含補件作業），降低填寫錯誤與重工。",
    timeline114Desc: "114 年 7 月 1 日起：提供「智慧申請模式」輔助填寫，且補件如無其他紙本應檢附者，免另外檢附補件公文。",
    timeline11XDesc: "未來 11X 年預定提供第一等級醫療器材查驗登記電子化送件服務，實現全等級線上化。",

    flowTitle: "案件申辦整體流程",
    flowHint: "點選每個步驟節點，查看需要完成的重點工作與提醒。",
    flow1Title: "登入",
    flow2Title: "類別",
    flow3Title: "填寫",
    flow4Title: "用印",
    flow5Title: "送出",
    flow1Desc: "以「工商憑證 IC 卡」登入系統（學校可用組織及團體憑證 XCA），首次登入會自動進入帳號設定頁面。必要時可另外設定自然人/健保 IC 卡登入權限。",
    flow2Desc: "依案件屬性選擇：查驗登記新案、許可證變更或許可證展延。系統將建立對應案件資料夾與欄位。",
    flow3Desc: "選擇「網頁版」或「離線版」申請模式：網頁版直接上傳申請資料；離線版則依範本建立光碟檔案結構並匯入資料。",
    flow4Desc: "由系統產生送審表及申請書，列印後加蓋公司大小章與負責人章，再上傳彩色掃描 PDF 檔（離線版則將正本放入光碟一併寄送）。",
    flow5Desc: "於系統「送出」頁籤按下送出鍵完成申請，並於次日起 3 個工作天內，將正本文件（及離線版光碟，如適用）郵寄至食品藥物管理署。",

    modeTitle: "送件模式比較",
    modeHint: "點選左/右卡片切換，快速了解兩種送件模式之操作與適用情境。",
    modeWebTitle: "網頁版申請模式",
    modeWebTag1: "全線上作業",
    modeWebTag2: "適合頻繁送件",
    modeOfflineTitle: "離線版申請模式",
    modeOfflineTag1: "光碟送件",
    modeOfflineTag2: "適用檔案量大",
    modeWebDesc: "「網頁版」於瀏覽器中直接填寫所有欄位並上傳檔案：\n• 建議完成後下載壓縮備份檔保存。\n• 單一檔案上限 50 MB，超過請分拆。\n• 送出後須於 3 個工作天內郵寄正本文件。\n適合網路穩定且案件量較頻繁之業者。",
    modeOfflineDesc: "「離線版」先自系統下載離線版光碟資料夾格式，再離線整理與匯入檔案：\n• 將完整申請資料燒錄成光碟。\n• 與紙本正本文件一起郵寄至 TFDA。\n• 適合檔案數量多或內部作業偏好局域網整理者。",

    paymentTitle: "繳費方式與送出順序",
    paymentOnlineTab: "線上繳費",
    paymentCounterTab: "臨櫃繳費",
    paymentOnlineSteps: [
      "於電子化送件系統選擇「線上繳費」，連結至「我的 e 政府繳費系統」完成繳費。",
      "約 3～5 個工作天入帳後，回到電子化送件系統。",
      "在系統中按下「送出申請」。",
      "下載「送審文件封面」，連同申請光碟（如為離線版）及正本資料寄送 TFDA 聯合服務中心。"
    ],
    paymentOnlineHint: "提醒：線上繳費時，需先完成繳費與入帳，再於系統按「送出申請」。",
    paymentCounterSteps: [
      "於系統選擇「臨櫃繳費」，先完成案件建檔。",
      "下載「送審文件封面」，列印並準備申請書正本與相關資料。",
      "親赴 TFDA 櫃檯以支票／匯票／現金繳費，或以郵寄方式送達支票與資料。",
      "完成臨櫃繳費後，在電子化送件系統按「送出申請」。"
    ],
    paymentCounterHint: "提醒：臨櫃繳費模式中，「送出申請」通常在繳費後執行，請注意順序避免延誤受理。",

    qaTitle: "常見 QA 與實務提醒",
    qa1Q: "Q1. 未貼上「送審文件封面」會怎樣？",
    qa1A: "A：送審文件封面是 TFDA 受理電子化案件的必要識別頁面，請務必下載並置於郵寄資料首頁；若未附封面，案件將不予受理。",
    qa2Q: "Q2. 上傳檔案的「資料說明」欄需要填嗎？",
    qa2A: "A：建議務必於「資料說明」欄簡述各檔案內容（例如：臨床前測試報告、IFU 中文稿等），可協助審查人員快速理解資料結構，加速審查流程。相同檔案請勿重複上傳。",
    qa3Q: "Q3. 補件或申復時如何送資料與繳費？",
    qa3A: "A：請於系統上傳補件/申復資料並下載備份檔，視情況寄送紙本正本與補件/申復封面，需補繳費用時另行檢附加蓋公司大小章之「補繳費用說明文件」正本。",
    qa4Q: "Q4. 想撤案時，需要在系統或紙本做什麼？",
    qa4A: "A：撤案需「雙軌作業」：先於系統提交撤案申請，並以書面行文至 TFDA，註明系統流水號與撤案理由，始完成程序。",

    scopeTitle: "適用對象與範圍",
    scopeChip1: "第二、三等級",
    scopeChip2: "查驗登記 / 變更 / 展延",
    scopeChip3: "線上環保減碳",
    scopeItem1: "適用對象：申請第二、三等級醫療器材查驗登記、許可證變更或展延之醫療器材業者。",
    scopeItem2: "適用範圍：第二、三等級醫療器材可透過電子化送件系統辦理查驗登記、許可證變更與展延。",
    scopeItem3: "第一等級醫療器材案件原則上不適用本系統，除非與第二、三等級案合併申請。",
    scopeItem4: "未來規劃（FY116）進一步開放第一等級醫療器材電子化送件，以提升效率並達成節能減碳。",

    fileTitle: "送件格式與檔案要求",
    fileItem1: "申請書：需使用系統自動產生之表單列印，加蓋公司大小章後，上傳彩色掃描 PDF 檔。",
    fileItem2: "電子檔格式：應為可搜尋文字之 PDF（掃描檔須為彩色）；單一檔案大小上限 50 MB，超過請分拆上傳。",
    fileItem3: "中文說明書稿（IFU）：需提供可編輯之 Word 檔，以利審查及後續修訂。",

    updateTitle: "近期規定更新重點",
    updateItem1: "查驗登記新案可先於系統檢附標籤、說明書或包裝擬稿之掃描檔，無須立即寄送紙本正本（待領證時再補）。",
    updateItem2: "變更案須連同原許可證正本、原核准並蓋章之標籤／說明書／包裝正本（如適用）、以及擬稿二份一併寄出。",
    updateItem3: "自 114 年 7 月 1 日起，下列類別（第二、三等級）全面採電子化送件，不再接受紙本：臨床前測試資料替代之查登／變更案、專供外銷案、同一產品不同品名案。未依規定電子送件且未檢附 TFDA 同意函者，新案不得通過形式審查、變更案則退件退費。",

    contactTitle: "諮詢與支援服務",
    contactPortal: "電子化送件專區",
    contactLaw: "法規諮詢（工研院）",
    contactSystem: "系統諮詢（資訊廠商）"
  },
  en: {
    title: "Medical Device E-Submission Workshop",
    subtitle: "TFDA 2025 Workshop on Electronic Submission for Medical Device Registration",
    versionLabel: "Version",
    version: "Ver.3 (2025-05-19)",
    date: "Date: 2025-12-12",
    scopeTag: "Class II & III",
    themeLabel: "Theme",
    langLabel: "Language",
    styleLabel: "Painter",

    overviewTitle: "Agenda",
    badgeWorkshop: "Workshop",
    overviewLead: "This workshop explains how to use TFDA’s e-Submission system for medical device registration, license changes and renewals.",
    agenda1: "Electronic submission workflow and key regulations",
    agenda2: "Live demonstration of the e-Submission platform",
    agenda3: "Frequently asked questions and recent rule updates",

    timelineTitle: "System Evolution",
    timelineHint: "Click a year node to see what changed in that year.",
    timeline111Label: "Initial",
    timeline112Label: "Offline Mode",
    timeline113Label: "Upgrade",
    timeline114Label: "Smart Mode",
    timeline11XLabel: "Class I Plan",
    timeline111Desc: "From 2022 (Year 111), TFDA introduced electronic submission for Class II & III medical device registration, forming the foundation for online applications.",
    timeline112Desc: "From 2023 (Year 112), an “offline mode” was added, allowing applicants to build a structured folder and submit a CD with application data.",
    timeline113Desc: "In 2024 (Year 113), the whole process, including deficiency handling, was streamlined and the user interface was optimized to reduce errors and rework.",
    timeline114Desc: "From July 1, 2025 (Year 114): smart application mode assists with data entry, and if no other paper originals are required, deficiency replies no longer need an additional official cover letter.",
    timeline11XDesc: "In a future year (11X), TFDA plans to open e-Submission for Class I devices, moving towards full electronic handling for all risk classes.",

    flowTitle: "Application Flow",
    flowHint: "Click each step to see what you must complete.",
    flow1Title: "Log in",
    flow2Title: "Type",
    flow3Title: "Prepare",
    flow4Title: "Print/Stamp",
    flow5Title: "Submit",
    flow1Desc: "Log in to the system using a business certificate IC card (schools may use XCA). On first login, guided setup. Optionally, enable citizen/NHI IC cards.",
    flow2Desc: "Choose the appropriate type: new registration, license change, or license renewal. The system creates a case folder and required fields.",
    flow3Desc: "Select “Web mode” or “Offline mode”: in web mode upload documents directly; in offline mode follow the template folder structure and later burn to CD.",
    flow4Desc: "Generate cover sheet and form, print, affix company/responsible person seals, then upload color PDF scan (or include originals in CD for offline mode).",
    flow5Desc: "Click submit to finalize the case, then mail required paper originals (and offline CD, if used) to TFDA within 3 working days.",

    modeTitle: "Modes: Web vs. Offline",
    modeHint: "Click to compare when to use each submission mode.",
    modeWebTitle: "Web Mode",
    modeWebTag1: "Fully online",
    modeWebTag2: "Frequent filings",
    modeOfflineTitle: "Offline Mode",
    modeOfflineTag1: "CD-based",
    modeOfflineTag2: "Large file sets",
    modeWebDesc: "In Web mode you complete all fields and upload documents directly:\n• Download compressed backup after completion.\n• File size limit 50 MB; split larger files.\n• Mail paper originals within 3 working days.\nBest for stable internet and frequent filers.",
    modeOfflineDesc: "In Offline mode download the folder structure first:\n• Organize and import files locally.\n• Burn to CD.\n• Mail CD with paper originals to TFDA.\n• Useful for many documents or internal local file handling.",

    paymentTitle: "Fee Payment & Order",
    paymentOnlineTab: "Online Payment",
    paymentCounterTab: "Counter Payment",
    paymentOnlineSteps: [
      "Select “Online payment” to connect to My e-Government platform.",
      "Wait 3–5 working days for posting.",
      "Return to system and click “Submit application”.",
      "Download “submission cover sheet” and mail with dossier to TFDA."
    ],
    paymentOnlineHint: "Note: Wait for payment posting before clicking “Submit application”.",
    paymentCounterSteps: [
      "Select “Counter payment” and complete setup.",
      "Download cover sheet, print form and prepare documents.",
      "Visit TFDA with check/draft/cash or mail them.",
      "After payment, click “Submit application” in the system."
    ],
    paymentCounterHint: "Note: Pay first, then submit in system.",

    qaTitle: "Common QA & Tips",
    qa1Q: "Q1. Forgot submission cover sheet?",
    qa1A: "A: The cover sheet is mandatory. Without it, your case will not be accepted.",
    qa2Q: "Q2. Must I fill “Document description”?",
    qa2A: "A: Yes. Briefly explain each file (e.g. pre-clinical report). It speeds up review.",
    qa3Q: "Q3. Deficiencies/Appeals process?",
    qa3A: "A: Upload documents via system. Mail paper originals and cover sheet. If fees apply, mail stamped explanation document.",
    qa4Q: "Q4. How to withdraw a case?",
    qa4A: "A: Dual track: submit withdrawal in system AND send official letter to TFDA quoting serial number.",

    scopeTitle: "Eligibility & Scope",
    scopeChip1: "Class II & III",
    scopeChip2: "Registration/Var/Ren",
    scopeChip3: "Eco-friendly",
    scopeItem1: "Eligible: firms submitting Class II/III registration, variation, or renewal.",
    scopeItem2: "Scope: Class II & III devices handled via e-Submission.",
    scopeItem3: "Class I not handled unless combined with Class II/III.",
    scopeItem4: "Future plan (FY116): open for Class I.",

    fileTitle: "Document Requirements",
    fileItem1: "Application form: system-generated, printed, stamped, color scanned PDF.",
    fileItem2: "Electronic files: searchable PDFs (color scans). Max 50 MB per file.",
    fileItem3: "Chinese IFU: editable Word format required.",

    updateTitle: "Regulatory Updates",
    updateItem1: "New reg: upload drafts first; paper originals needed only at license issuance.",
    updateItem2: "Variation: mail original license, stamped approved docs, and 2 sets of drafts.",
    updateItem3: "From July 1, 2025: mandatory e-Submission for pre-clinical data cases, export-only, and same-product-different-name. Paper-only rejected.",

    contactTitle: "Help & Support",
    contactPortal: "E-Submission portal",
    contactLaw: "Reg. consultation (ITRI)",
    contactSystem: "System support (Vendor)"
  }
};