import { drizzle } from "drizzle-orm/mysql2";
import { articles, activities, coCreators } from "./drizzle/schema.ts";

const db = drizzle(process.env.DATABASE_URL);

// Article content with full text
const articlesData = [
  {
    slug: "village-cafe-2026",
    title: "2026年还想开村咖的，劝你务必看看这篇文章！",
    category: "踩坑避雷",
    excerpt: "返乡从事农文旅行业创业五年多以来，我走访了乡村上百家业态。这篇文章分享真实的村咖经营经验和商业逻辑。",
    content: "先声明一下,以下所有观点都是基于商业角度和真实案例出发。返乡从事农文旅行业创业五年多以来，陆陆续续也走访了乡村上百家乡村业态。这个小店是基于我自己喜欢咖啡这件事,我才开这种小店。我不是因为村咖,不是因为地理偏远,就去模糊地对待咖啡这件事情。我是喜欢咖啡这个事情本身。",
    author: "花芽计划",
    isFeatured: true,
    viewCount: 1250,
    createdAt: new Date(),
  },
  {
    slug: "rural-entrepreneurship-warning",
    title: "返乡创业千万别做农文旅",
    category: "踩坑避雷",
    excerpt: "这篇文章不是劝退，而是想把这件事背后的真实情况、风险、逻辑讲清楚。",
    content: "这篇文章我憋了很久。不是劝退,是想把这件事背后的真实情况、风险、逻辑,一次性跟你说清楚。如果你看完还是要做,那至少你是带着清醒去做,而不是带着幻想冲进来。农文旅这三个字拆开看：农是土地和生产，文是在地文化和内容，旅是住宿、餐饮、活动、体验。",
    author: "花芽计划",
    isFeatured: true,
    viewCount: 980,
    createdAt: new Date(),
  },
  {
    slug: "equity-partnership",
    title: "合伙创业，先把股权写清楚",
    category: "项目策划",
    excerpt: "这篇写给准备合伙创业的人。很多年轻人第一次创业最容易相信一句话：大家都是自己人。",
    content: "这篇写给准备合伙创业的人。尤其是准备和朋友、熟人、前辈、兄弟一起创业的人。很多年轻人第一次创业，最容易相信一句话：大家都是自己人。我以前也信。后来才明白，创业里很多麻烦，往往就从这句话开始。",
    author: "花芽计划",
    isFeatured: true,
    viewCount: 1100,
    createdAt: new Date(),
  },
  {
    slug: "agritourism-amplifier",
    title: "你可以做农文旅，但不能只做农文旅，它不是产业，它只是产业放大器",
    category: "项目策划",
    excerpt: "我今年29岁，在乡村创业已经5年了。这篇文章分享我对农文旅产业的深度思考。",
    content: "我今年 29 岁，在乡村创业已经 5 年了。有时候回头看，会觉得这 5 年像过了很久。养过鸡，养过猪，种过菜，做过农家乐，做过营地，也做过村咖。这几年，农场也经历过一些红利期。但我越来越清楚地看到，单纯的农文旅业态，有很明显的天花板。",
    author: "花芽计划",
    isFeatured: true,
    viewCount: 850,
    createdAt: new Date(),
  },
  {
    slug: "agritourism-era-choice",
    title: "文旅融合为什么是时代选择：从看风景到体验生活",
    category: "项目策划",
    excerpt: "这篇写文旅融合背后的产业变迁：旅游不再只是看景点，而是转向文化体验、生活方式和审美消费。",
    content: "2018 年 3 月，北京。一则机构改革方案公布，国家文化部与国家旅游局正式合并，组建中华人民共和国文化和旅游部。对于大众而言，这或许只是一次常规的行政机构调整。但对于文旅行业而言，它标志着一个沿袭已久的产业边界被正式打破，文旅元年由此开启。",
    author: "花芽计划",
    isFeatured: false,
    viewCount: 650,
    createdAt: new Date(),
  },
  {
    slug: "cultural-confidence-consumption",
    title: "文化自信如何改变文旅消费：游客开始为身份认同买单",
    category: "项目策划",
    excerpt: "文化自信的提升正在改变游客的消费行为，越来越多的人开始为身份认同和文化体验买单。",
    content: "随着中国文化自信的提升，游客的消费观念也在发生深刻变化。新崛起的消费大众，成长于全球化和互联网时代，他们的价值观更加多元、自我和人本。对他们而言，单单瞻仰传统文化符号已远远不够，他们更渴望被理解、被取悦、被共鸣。",
    author: "花芽计划",
    isFeatured: false,
    viewCount: 520,
    createdAt: new Date(),
  },
  {
    slug: "founder-era-values",
    title: "创始人时代来了：价值观如何成为文旅第一生产资料",
    category: "项目策划",
    excerpt: "在新的时代背景下，创始人的价值观正在成为文旅项目最重要的生产资料。",
    content: "创始人时代的到来标志着一个新的产业范式的形成。在文旅行业中，创始人的价值观、审美品味和对市场的理解，正在成为项目成功的第一生产资料。这不再是一个资本驱动的时代，而是一个价值观驱动的时代。",
    author: "花芽计划",
    isFeatured: false,
    viewCount: 480,
    createdAt: new Date(),
  },
  {
    slug: "content-institution-rise",
    title: "旅行内容机构崛起：研学、旅拍和达人如何重写连接方式",
    category: "项目策划",
    excerpt: "研学、旅拍和达人等内容机构正在重新定义旅行的连接方式和价值传递。",
    content: "随着内容经济的发展，旅行内容机构正在崛起。研学、旅拍、达人等新形态正在重新定义旅行的连接方式。这些机构不仅仅是信息的传递者，更是体验的设计者和价值的创造者。",
    author: "花芽计划",
    isFeatured: false,
    viewCount: 410,
    createdAt: new Date(),
  },
  {
    slug: "content-case-studies",
    title: "三个内容型文旅案例：陶溪川、扬州三湾、十里芳菲怎么做内容",
    category: "项目策划",
    excerpt: "通过分析陶溪川、扬州三湾、十里芳菲等成功案例，揭示内容型文旅项目的运营秘诀。",
    content: "陶溪川、扬州三湾、十里芳菲这三个项目代表了当代内容型文旅的最佳实践。它们通过深度的内容运营、精细的用户体验和持续的创新，打造了独具特色的文旅品牌。这些案例为我们提供了宝贵的启示。",
    author: "花芽计划",
    isFeatured: false,
    viewCount: 720,
    createdAt: new Date(),
  },
];

// Activities data
const activitiesData = [
  {
    slug: "rural-tourism-full-process",
    title: "乡村文旅从0到1建设运营全流程",
    description: "从0到1，手把手教你如何规划、建设和运营一个乡村文旅项目。",
    eventType: "upcoming",
    startDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    registrationCount: 156,
    registrationLimit: 200,
    speaker: "资深文旅策划师",
    videoDuration: null,
    createdAt: new Date(),
  },
  {
    slug: "entrepreneurship-pitfalls",
    title: "创业真实踩坑实录与避坑指南",
    description: "分享创业过程中的真实踩坑案例和避坑方法。",
    eventType: "upcoming",
    startDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
    registrationCount: 89,
    registrationLimit: 150,
    speaker: "花芽计划创始人",
    videoDuration: null,
    createdAt: new Date(),
  },
  {
    slug: "tourism-strategy-methodology",
    title: "文旅项目顶层全案策划方法论",
    description: "教你如何从顶层设计出一个成功的文旅项目。",
    eventType: "preview",
    startDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
    registrationCount: 0,
    registrationLimit: 200,
    speaker: "待定",
    videoDuration: null,
    createdAt: new Date(),
  },
  {
    slug: "local-culture-monetization",
    title: "在地风土文化如何变现",
    description: "深度探讨如何将在地文化转化为商业价值。",
    eventType: "preview",
    startDate: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000),
    registrationCount: 0,
    registrationLimit: 150,
    speaker: "待定",
    videoDuration: null,
    createdAt: new Date(),
  },
  {
    slug: "asset-revitalization",
    title: "存量资产盘活与轻资产改造实战",
    description: "如何通过创意改造让闲置资产焕发新生。",
    eventType: "past",
    startDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
    registrationCount: 234,
    registrationLimit: 250,
    speaker: "资深运营专家",
    videoDuration: "45分钟",
    createdAt: new Date(),
  },
  {
    slug: "xiaohongshu-viral-process",
    title: "爆款小红书笔记全流程（选题→写作→发布）",
    description: "从选题到发布，打造爆款小红书笔记的完整方法论。",
    eventType: "past",
    startDate: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000),
    registrationCount: 512,
    registrationLimit: 500,
    speaker: "小红书运营达人",
    videoDuration: "38分钟",
    createdAt: new Date(),
  },
];

// Co-creators mock data
const coCreatorsData = [
  {
    slug: "organic-farm-master",
    name: "李明",
    title: "有机农场主",
    tagline: "用心种植，让每一粒种子都有故事",
    industry: "农场",
    story: "从城市回到乡村，用有机种植方式打造了一个生态农场。",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=farm1",
    projectPhoto: "https://images.unsplash.com/photo-1625246333195-78d9c38ad576?w=400",
    createdAt: new Date(),
  },
  {
    slug: "boutique-homestay",
    name: "王芳",
    title: "精品民宿主理人",
    tagline: "每一间房间都是一个故事，每一次入住都是一段回忆",
    industry: "民宿",
    story: "将祖宅改造成精品民宿，融合现代设计与传统文化。",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=homestay1",
    projectPhoto: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400",
    createdAt: new Date(),
  },
  {
    slug: "camping-designer",
    name: "张浩",
    title: "营地设计师",
    tagline: "在自然中创造体验，让每个人都能感受野外的魅力",
    industry: "营地",
    story: "专业的营地设计和运营，打造沉浸式户外体验。",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=camping1",
    projectPhoto: "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=400",
    createdAt: new Date(),
  },
  {
    slug: "village-cafe-owner",
    name: "陈静",
    title: "村咖主理人",
    tagline: "一杯好咖啡，一段美好时光",
    industry: "村咖",
    story: "在乡村开设精品咖啡馆，传递生活的温度。",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=cafe1",
    projectPhoto: "https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=400",
    createdAt: new Date(),
  },
  {
    slug: "intangible-heritage-artisan",
    name: "刘芸",
    title: "非遗手作艺人",
    tagline: "传承千年手艺，让非遗在当代绽放光彩",
    industry: "非遗手作",
    story: "专注于传统手工艺的传承与创新，将非遗融入现代生活。",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=heritage1",
    projectPhoto: "https://images.unsplash.com/photo-1578500494198-246f612d03b3?w=400",
    createdAt: new Date(),
  },
  {
    slug: "event-planner",
    name: "周涛",
    title: "策划运营专家",
    tagline: "用创意和执行力打造难忘的活动体验",
    industry: "策划运营",
    story: "资深活动策划师，专注于文旅项目的运营和品牌建设。",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=planner1",
    projectPhoto: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400",
    createdAt: new Date(),
  },
  {
    slug: "ai-tech-expert",
    name: "吴浩",
    title: "AI技术专家",
    tagline: "用AI赋能乡村创业，让技术为创意服务",
    industry: "技术AI",
    story: "大厂出身的技术专家，致力于用AI工具提升乡村创业效率。",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=tech1",
    projectPhoto: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400",
    createdAt: new Date(),
  },
];

async function seed() {
  try {
    console.log("🌱 Starting database seeding...");
    
    // Insert articles
    console.log("📝 Inserting articles...");
    for (const article of articlesData) {
      try {
        await db.insert(articles).values(article);
        console.log(`  ✓ ${article.slug}`);
      } catch (e) {
        console.log(`  - ${article.slug} (exists or error)`);
      }
    }
    
    // Insert activities
    console.log("🎉 Inserting activities...");
    for (const activity of activitiesData) {
      try {
        await db.insert(activities).values(activity);
        console.log(`  ✓ ${activity.slug}`);
      } catch (e) {
        console.log(`  - ${activity.slug} (exists or error)`);
      }
    }
    
    // Insert co-creators
    console.log("👥 Inserting co-creators...");
    for (const creator of coCreatorsData) {
      try {
        await db.insert(coCreators).values(creator);
        console.log(`  ✓ ${creator.slug}`);
      } catch (e) {
        console.log(`  - ${creator.slug} (exists or error)`);
      }
    }
    
    console.log("✅ Database seeding completed successfully!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Seeding failed:", error);
    process.exit(1);
  }
}

seed();
