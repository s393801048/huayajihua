// Article cover image mapping using existing activity images
// These are real manus-storage URLs that are confirmed to exist

export const articleCoverMap: Record<string, string> = {
  // 创业方法类
  "village-cafe-2026": "/manus-storage/ZjpF3828xc6N_ad50fc54.jpg", // 村咖
  "rural-startup-trend-2026": "/manus-storage/1MPYSQMeJNV4_93a77aa2.webp", // 乡村创业
  "rural-business-rules": "/manus-storage/Kl2HsAvy1Y84_10a97e6a.jpg", // 商业规律
  "small-business-start": "/manus-storage/tu2Oxibqd5S4_93644aea.jpg", // 小生意
  "rural-love-consumption-production": "/manus-storage/7LHaj0oCifdA_895a9e56.jpeg", // 乡村生活

  // 文旅观察类
  "cultural-tourism-npc-traffic": "/manus-storage/5OD33LdXdFhF_b6fa4e19.jpg", // 文旅观察
  "small-beautiful-cultural-tourism": "/manus-storage/YsHvXM2dJmjd_14c9dc5d.jpeg", // 小而美文旅
  "ancient-village-is-not-demand": "/manus-storage/35m5Ln8ZqCVb_893653dd.jpg", // 古村落
  "digital-nomad-rural": "/manus-storage/sPfqny5edR81_3e3b0c79.jpg", // 数字游民

  // 乡村调研类
  "changxing-rural-research": "/manus-storage/1rNBamYbsz3r_17cb8d7a.jpg", // 长兴调研
  "changxing-research-record": "/manus-storage/0I94kSUGa3pr_a979cf8c.jpg", // 长兴实录

  // 合伙创业类
  "partnership-equity": "/manus-storage/ZjpF3828xc6N_ad50fc54.jpg", // 股权合伙

  // 真实案例类
  "million-revenue-survival-line": "/manus-storage/1MPYSQMeJNV4_93a77aa2.webp", // 百万收入

  // 踩坑复盘类
  "dont-rush-into-rural-tourism": "/manus-storage/Kl2HsAvy1Y84_10a97e6a.jpg", // 返乡创业

  // 回村创业类
  "before-rural-startup-million": "/manus-storage/tu2Oxibqd5S4_93644aea.jpg", // 回村创业
};

// Default fallback image - use one of the most reliable images
export const DEFAULT_ARTICLE_COVER = "/manus-storage/ZjpF3828xc6N_ad50fc54.jpg";

// Get cover image for article, with fallback
export function getArticleCover(slug: string): string {
  return articleCoverMap[slug] || DEFAULT_ARTICLE_COVER;
}
