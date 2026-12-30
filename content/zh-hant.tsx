import { Heidi } from "@/components/heidi"
import type { Content } from "./types"

const content: Content = {
  role: <><Heidi /><br />AI 前線部署負責人</>,
  description: "Jason Siu，Heidi Health 亞太區 AI 前線部署負責人。",
  readOnSubstack: "在 Substack 上閱讀",
  allPosts: "Substack 上的所有文章",
  email: "電子郵件",
  sections: { writing: "文章", now: "近況", more: "其他" },
  now: ["負責亞太區的 AI 部署工作", "正在學習 [one thing]"],
  about: {
    title: "關於我",
    description: "關於 Jason Siu，Heidi Health 亞太區 AI 前線部署負責人。",
    intro: [
      "我是 Heidi Health 亞太區 AI 前線部署負責人。 [One sentence on how you got into this work.]",
      "[One or two sentences on where you live and what you do outside work.]",
    ],
    experience: "工作經歷",
    jobs: [
      { companies: ["heidi"], role: "亞太區 AI 前線部署負責人", years: "[Year] 至今", text: "負責亞太區的 AI 部署工作。 [One sentence on what you do in a normal week.]" },
      { companies: ["lvmh", "infineon"], role: "解決方案顧問", years: "2024 年 2 月至 10 月", text: "合約制。 [One sentence on what you did there.]" },
      { companies: ["monash"], role: "技術業務分析師", years: "[Year] 至 [year]", text: "[One sentence on what you did there.]" },
    ],
  },
  photos: { title: "照片", description: "Jason Siu 的照片。" },
}

export default content
