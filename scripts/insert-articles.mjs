import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '..');

const articles = [
  {
    title: "2026年还想开村咖的，劝你务必看看这篇文章！",
    slug: "2026-village-cafe",
    category: "踩坑避雷",
    file: "/home/ubuntu/upload/2026年还想开村咖的，劝你务必看看这篇文章！.md",
    isFeatured: true,
  },
  {
    title: "返乡创业，千万别做农文旅",
    slug: "dont-do-agri-cultural-tourism",
    category: "踩坑避雷",
    file: "/home/ubuntu/upload/返乡创业千万别做农文旅.md",
    isFeatured: true,
  },
  {
    title: "合伙创业，先把股权写清楚",
    slug: "partnership-equity-first",
    category: "项目策划",
    file: "/home/ubuntu/upload/合伙创业，先把股权写清楚.md",
    isFeatured: false,
  },
  {
    title: "你可以做农文旅，但不能只做农文旅",
    slug: "agri-cultural-tourism-not-alone",
    category: "项目策划",
    file: "/home/ubuntu/upload/你可以做农文旅，但不能只做农文旅，它不是产业，它只是产业放大器.md",
    isFeatured: false,
  },
  {
    title: "文旅融合为什么是时代选择：从看风景到体验生活",
    slug: "cultural-tourism-fusion-01-01",
    category: "获客引流",
    file: "/home/ubuntu/upload/01-01文旅融合为什么是时代选择：从看风景到体验生活.md",
    isFeatured: true,
  },
  {
    title: "文化自信如何改变文旅消费：游客开始为身份认同买单",
    slug: "cultural-confidence-tourism-01-02",
    category: "获客引流",
    file: "/home/ubuntu/upload/01-02文化自信如何改变文旅消费：游客开始为身份认同买单.md",
    isFeatured: false,
  },
  {
    title: "创始人时代来了：价值观如何成为文旅第一生产资料",
    slug: "founder-era-cultural-tourism-02-01",
    category: "运营提效",
    file: "/home/ubuntu/upload/02-01创始人时代来了：价值观如何成为文旅第一生产资料.md",
    isFeatured: false,
  },
  {
    title: "旅行内容机构崛起：研学、旅拍和达人如何重写连接方式",
    slug: "travel-content-institutions-02-02",
    category: "运营提效",
    file: "/home/ubuntu/upload/02-02旅行内容机构崛起：研学、旅拍和达人如何重写连接方式.md",
    isFeatured: false,
  },
  {
    title: "三个内容型文旅案例：陶溪川、扬州三湾、十里芳菲怎么做内容",
    slug: "content-tourism-cases-02-03",
    category: "运营提效",
    file: "/home/ubuntu/upload/02-03三个内容型文旅案例：陶溪川、扬州三湾、十里芳菲怎么做内容.md",
    isFeatured: false,
  },
  {
    title: "开卷内容影响力：内容为什么决定文旅项目流量和赚钱能力",
    slug: "content-influence-tourism-02-04",
    category: "运营提效",
    file: "/home/ubuntu/upload/02-04开卷内容影响力：内容为什么决定文旅项目流量和赚钱能力.md",
    isFeatured: false,
  },
  {
    title: "文旅行业为什么越来越重视内容：行业共识正在形成",
    slug: "industry-consensus-content-03-01",
    category: "获客引流",
    file: "/home/ubuntu/upload/03-01文旅行业为什么越来越重视内容：行业共识正在形成.md",
    isFeatured: false,
  },
];

async function insertArticles() {
  console.log('Starting article insertion via tRPC...\n');
  
  for (const article of articles) {
    try {
      const content = fs.readFileSync(article.file, 'utf-8');
      const excerpt = content
        .substring(0, 200)
        .replace(/[#*`\[\]()]/g, '')
        .trim();
      
      const payload = {
        title: article.title,
        slug: article.slug,
        category: article.category,
        content: content,
        excerpt: excerpt,
        author: '花芽计划',
        isFeatured: article.isFeatured,
      };
      
      // Call the tRPC endpoint
      const response = await fetch('http://localhost:3000/api/trpc/admin.insertArticle', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          json: payload,
        }),
      });
      
      if (!response.ok) {
        console.error(`✗ Failed to insert "${article.title}": ${response.status}`);
        const text = await response.text();
        console.error(`  Response: ${text.substring(0, 200)}`);
      } else {
        console.log(`✓ Inserted: ${article.title}`);
      }
    } catch (error) {
      console.error(`✗ Error inserting "${article.title}":`, error.message);
    }
  }
  
  console.log('\nArticle insertion completed!');
}

insertArticles().catch(error => {
  console.error('Script failed:', error);
  process.exit(1);
});
