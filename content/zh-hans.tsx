import { Heidi } from "@/components/heidi"
import type { Content } from "./types"

const content: Content = {
  role: <><Heidi /><br />AI 前线部署负责人</>,
  description: "Jason Siu，Heidi Health 亚太区 AI 前线部署负责人。",
  readOnSubstack: "在 Substack 上阅读",
  allPosts: "Substack 上的全部文章",
  email: "电子邮件",
  sections: { writing: "文章", now: "近况", more: "其他" },
  now: [
    ["工作", "我负责亚太区的 AI 部署工作。"],
    ["工作之外", "我读历史、哲学和心理学。我正在学德语和网球。最喜欢的运动是乒乓球。"],
  ],
  about: {
    title: "关于我",
    description: "关于 Jason Siu，Heidi Health 亚太区 AI 前线部署负责人。",
    name: "Jason Siu（萧正源）",
    headline: "我帮助亚太区的医疗系统运用 AI，让医护人员有余力照顾更多病人。",
    sub: "Heidi Health 亚太区 AI 前线部署负责人",
    story: [
      "大多数医院都做过 AI 试点，但真正让 AI 成为日常医疗一部分的少得多。项目往往卡在临床、IT、采购和治理团队之间，没有人负责通往日常使用的那段路。",
      "我与医护人员、医院 IT 和高管合作，在澳大利亚和亚太区主导 Heidi 临床 AI 的企业级落地。",
      "我在 2024 年 [A 轮](seriesA)阶段加入 Heidi Health，当时公司有 50 至 60 人，如今超过 600 人。",
      [
        "C 轮，估值 [9 亿美元](seriesC)",
        "年度经常性收入两年内从 100 万美元增长到 5000 万美元",
        "每周支持 190 个国家的 280 万次患者就诊",
      ],
      "我在{hk}[香港]长大，那里的一切节奏很快，彼此挨得很近。2016 至 2017 年，我在意大利威尼斯附近的{it}[巴萨诺-德尔格拉帕](bassanoHans)度过间隔年，世界一下子变大了许多。它让我看到，同一个想法在每个地方的运作方式都不一样。",
      "我在{monash}[莫纳什大学]读计算机科学，主修数据科学与商业信息系统，辅修经济学。现居{au}[墨尔本]。"
    ],
    notes: ["我在 ", "Substack", " 上写实地笔记，内容包括说明理由、安全与审批、融入医院、工作流程中的采用、走出试点，以及与领导者合作。"],
    languages: { title: "语言", text: "英语、中文（粤语、普通话）、意大利语（B1）" },
    experience: "工作经历",
    jobs: [
      { companies: ["heidi"], role: "亚太区 AI 前线部署负责人", years: "2024 年至今", text: "负责亚太区的 AI 部署工作。我在 A 轮阶段加入，是企业团队的早期成员之一。" },
      { companies: ["lvmh", "infineon"], role: "解决方案顾问", years: "2024 年 2 月至 10 月", text: "以合约形式负责数据分析和企业系统（ERP）的实施，从售前到交付。我就 SaaS 方案为两家公司提供建议，支持它们在亚洲的战略扩张。" },
      { companies: ["monash"], role: "技术业务分析师", years: "2024 年以前", text: "负责企业系统（SAP ERP）的流程改进，以及使用 Power BI 进行数据分析。" },
      { companies: ["monash"], role: "AI 研究员", years: "2024 年以前", text: "获假期研究奖学金，研究用户与智能手机应用中端侧 AI 的交互。", paper: "阅读论文" },
    ],
  },
  photos: { title: "照片", description: "Jason Siu 的照片。" },
}

export default content
