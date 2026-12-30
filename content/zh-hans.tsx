import { Heidi } from "@/components/heidi"
import type { Content } from "./types"

const content: Content = {
  role: <><Heidi /><br />AI 前线部署负责人</>,
  description: "Jason Siu，Heidi Health 亚太区 AI 前线部署负责人。",
  readOnSubstack: "在 Substack 上阅读",
  allPosts: "Substack 上的全部文章",
  email: "电子邮件",
  sections: { writing: "文章", now: "近况", more: "其他" },
  now: ["负责亚太区的 AI 部署工作", "正在学习 [one thing]"],
  about: {
    title: "关于我",
    description: "关于 Jason Siu，Heidi Health 亚太区 AI 前线部署负责人。",
    intro: [
      "我是 Heidi Health 亚太区 AI 前线部署负责人。 [One sentence on how you got into this work.]",
      "[One or two sentences on where you live and what you do outside work.]",
    ],
    experience: "工作经历",
    jobs: [
      { companies: ["heidi"], role: "亚太区 AI 前线部署负责人", years: "[Year] 至今", text: "负责亚太区的 AI 部署工作。 [One sentence on what you do in a normal week.]" },
      { companies: ["lvmh", "infineon"], role: "解决方案顾问", years: "2024 年 2 月至 10 月", text: "合约制。 [One sentence on what you did there.]" },
      { companies: ["monash"], role: "技术业务分析师", years: "[Year] 至 [year]", text: "[One sentence on what you did there.]" },
    ],
  },
  photos: { title: "照片", description: "Jason Siu 的照片。" },
}

export default content
