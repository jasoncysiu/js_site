import { Heidi } from "@/components/heidi"
import type { Content } from "./types"

const content: Content = {
  role: <><Heidi /><br />AI 前線部署負責人</>,
  description: "Jason Siu，Heidi Health 亞太區 AI 前線部署負責人。",
  readOnSubstack: "在 Substack 上閱讀",
  allPosts: "Substack 上的所有文章",
  email: "電子郵件",
  sections: { writing: "文章", now: "近況", more: "其他" },
  now: [
    ["工作", "我負責亞太區的 AI 部署工作。"],
    ["工作以外", "我讀歷史、哲學和心理學。我正在學德語和網球。最喜歡的運動是乒乓球。"],
  ],
  about: {
    title: "關於我",
    description: "關於 Jason Siu，Heidi Health 亞太區 AI 前線部署負責人。",
    name: "Jason Siu（蕭正源）",
    headline: "我幫助亞太區的醫療系統運用 AI，讓醫護人員有餘力照顧更多病人。",
    sub: "Heidi Health 亞太區 AI 前線部署負責人",
    story: [
      "大多數醫院都做過 AI 試點，但真正讓 AI 成為日常醫療一部分的少得多。項目往往卡在臨床、IT、採購和管治團隊之間，沒有人負責通往日常使用的那段路。",
      "我與醫護人員、醫院 IT 和高層合作，在澳洲和亞太區主導 Heidi 臨床 AI 的企業級落地。",
      "我在 2024 年 [A 輪](seriesA)階段加入 Heidi Health，當時公司有 50 至 60 人，如今超過 600 人。",
      [
        "C 輪，估值 [9 億美元](seriesC)",
        "年度經常性收入兩年內從 100 萬美元增長到 5000 萬美元",
        "每週支援 190 個國家的 280 萬次病人就診",
      ],
      "我在{hk}[香港]長大，那裡的一切節奏很快，彼此靠得很近。2016 至 2017 年，我在意大利威尼斯附近的{it}[巴薩諾-德爾格拉帕](bassanoHant)度過空檔年，世界一下子變大了許多。它讓我看到，同一個想法在每個地方的運作方式都不一樣。",
      "我在{monash}[蒙納士大學]讀電腦科學，主修數據科學與商業資訊系統，副修經濟學。現居{au}[墨爾本]。"
    ],
    notes: ["我在 ", "Substack", " 上寫實地筆記，內容包括說明理由、安全與審批、融入醫院、工作流程中的採用、走出試點，以及與領導者合作。"],
    languages: { title: "語言", text: "英文、中文（粵語、普通話）、意大利文（B1）" },
    experience: "工作經歷",
    jobs: [
      { companies: ["heidi"], role: "亞太區 AI 前線部署負責人", years: "2024 年至今", text: "負責亞太區的 AI 部署工作。我在 A 輪階段加入，是企業團隊的早期成員之一。" },
      { companies: ["lvmh", "infineon"], role: "解決方案顧問", years: "2024 年 2 月至 10 月", text: "以合約形式負責數據分析和企業系統（ERP）的實施，從售前到交付。我就 SaaS 方案為兩家公司提供建議，支持它們在亞洲的策略擴張。" },
      { companies: ["monash"], role: "技術業務分析師", years: "2024 年以前", text: "負責企業系統（SAP ERP）的流程改善，以及使用 Power BI 進行數據分析。" },
      { companies: ["monash"], role: "AI 研究員", years: "2024 年以前", text: "獲假期研究獎學金，研究用戶與智能手機應用程式中裝置端 AI 的互動。", paper: "閱讀論文" },
    ],
  },
  photos: { title: "照片", description: "Jason Siu 的照片。" },
}

export default content
