export interface Activity {
  id: number;
  title: string;
  type: "线上分享" | "线下沙龙" | "乡村驻地" | "项目共创" | "主理人开放日" | "AI工具训练营" | "案例复盘" | "资源对接";
  description: string;
  location: string;
  startDate: string;
  endDate: string;
  image: string;
  featured: boolean;
  capacity: number;
  registered: number;
  content: string;
  agenda: string[];
  targetAudience: string;
  benefits: string[];
  status: "招募中" | "即将开始" | "进行中" | "已结束";
}

export interface PastActivity {
  id: number;
  title: string;
  date: string;
  location: string;
  image: string;
  participants: number;
  achievements: string;
  review: string;
}

export interface CoCreationInitiative {
  id: number;
  title: string;
  date: string;
  location: string;
  image: string;
  participants: number;
  achievements: string;
  review: string;
}

export const activityTypes = [
  "全部",
  "线上分享",
  "线下沙龙",
  "乡村驻地",
  "项目共创",
  "主理人开放日",
  "AI工具训练营",
  "案例复盘",
  "资源对接",
];

export const activitiesMockData: Activity[] = [
  {
    id: 1,
    title: "乡村民宿运营实战分享",
    type: "线上分享",
    description: "邀请3位民宿主理人分享运营心得、客户体验设计、淡旺季应对策略",
    location: "线上",
    startDate: "2026-06-15",
    endDate: "2026-06-15",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop",
    featured: true,
    capacity: 200,
    registered: 87,
    content: "这场分享会将邀请来自浙江、福建、云南的3位民宿主理人，分享他们在乡村民宿运营中的真实经验。从项目初期的选址、改造，到日常运营的客户体验设计、内容传播、淡旺季应对，再到长期的社群运营和品牌建设。我们希望通过这场分享，让更多想进入民宿领域的创业者能够看到真实的运营现场。",
    agenda: [
      "19:00-19:15 主持人开场，介绍3位分享嘉宾",
      "19:15-19:45 嘉宾1：从0到1建立民宿，如何设计客户体验",
      "19:45-20:15 嘉宾2：民宿内容运营，小红书和公众号的实战策略",
      "20:15-20:45 嘉宾3：淡旺季应对和长期经营的思考",
      "20:45-21:15 Q&A环节，现场提问",
    ],
    targetAudience: "想进入民宿领域的创业者、民宿从业者、乡村项目运营者",
    benefits: [
      "听到3位实战民宿主理人的真实经验分享",
      "了解民宿运营的关键要素和常见坑点",
      "获得内容运营、客户体验设计的实战建议",
      "可以直接提问，与分享嘉宾互动",
    ],
    status: "招募中",
  },
  {
    id: 2,
    title: "乡村项目共创工作坊",
    type: "项目共创",
    description: "围绕一个真实的乡村项目，邀请创业者、设计师、运营者一起拆解问题、设计方案",
    location: "福建省宁德市屏南县",
    startDate: "2026-06-20",
    endDate: "2026-06-22",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop",
    featured: true,
    capacity: 30,
    registered: 18,
    content: "这是一次为期3天的线下工作坊。我们会邀请一个正在运营的乡村项目方，分享他们当前面临的挑战。然后邀请来自不同领域的创业者、设计师、运营者、内容创作者等，一起围绕这个项目进行深度共创。通过白板、便签、讨论、原型设计等方式，为项目方设计可行的解决方案。",
    agenda: [
      "第一天：项目方分享、现场调研、问题拆解",
      "第二天：分组工作坊、方案设计、原型制作",
      "第三天：方案展示、反馈优化、落地计划制定",
    ],
    targetAudience: "有乡村项目运营经验的创业者、设计师、运营者、内容创作者",
    benefits: [
      "深度参与一个真实乡村项目的共创",
      "与不同领域的创业者、设计师交流碰撞",
      "学习如何系统地拆解和解决项目问题",
      "有机会建立长期合作关系",
    ],
    status: "招募中",
  },
  {
    id: 3,
    title: "AI写作工具在乡村内容运营中的应用",
    type: "AI工具训练营",
    description: "教乡村创业者如何使用AI工具提高内容创作效率，从小红书文案到公众号长文",
    location: "线上",
    startDate: "2026-06-25",
    endDate: "2026-07-02",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop",
    featured: false,
    capacity: 100,
    registered: 52,
    content: "这是一个为期8天的线上训练营。我们会教乡村创业者如何使用AI工具（ChatGPT、Claude等）来提高内容创作效率。从小红书的短文案、到公众号的长文、再到抖音的脚本，我们会通过实战案例展示如何用AI工具辅助创作。同时，我们也会讨论AI工具的局限性，以及如何保持内容的真实性和个人风格。",
    agenda: [
      "第1-2天：AI工具基础，如何提示词",
      "第3-4天：小红书内容创作实战",
      "第5-6天：公众号长文创作实战",
      "第7-8天：多平台内容运营策略",
    ],
    targetAudience: "乡村创业者、内容运营者、想提高写作效率的项目主理人",
    benefits: [
      "学会使用AI工具提高内容创作效率",
      "获得真实项目的内容运营案例",
      "与其他乡村创业者交流内容运营经验",
      "获得AI工具使用的最佳实践清单",
    ],
    status: "招募中",
  },
  {
    id: 4,
    title: "民宿主理人开放日",
    type: "主理人开放日",
    description: "走进一家已经运营2年的民宿，看看主理人如何日常运营、如何接待客人、如何处理问题",
    location: "浙江省湖州市安吉县",
    startDate: "2026-07-05",
    endDate: "2026-07-05",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop",
    featured: false,
    capacity: 25,
    registered: 12,
    content: "这是一次现场体验活动。我们会邀请大家走进一家已经运营2年的乡村民宿，亲眼看看主理人如何日常运营。从早上的房间整理、到中午的客人接待、再到晚上的社群运营。我们会有充分的时间让大家与主理人交流，提问任何想了解的运营细节。这不是一次旅游，而是一次真实的运营现场体验。",
    agenda: [
      "09:00-09:30 集合、自我介绍",
      "09:30-11:30 参观民宿、了解空间设计",
      "11:30-13:00 与主理人午餐、交流运营经验",
      "13:00-15:00 参与日常运营（客人接待、房间整理等）",
      "15:00-16:00 Q&A、合影、结束",
    ],
    targetAudience: "想了解民宿运营的创业者、有志于进入民宿领域的人",
    benefits: [
      "亲眼看到真实的民宿运营现场",
      "与主理人深度交流，了解运营细节",
      "参与日常运营，体验主理人的工作",
      "获得第一手的运营经验和建议",
    ],
    status: "招募中",
  },
  {
    id: 5,
    title: "乡村创业者案例复盘会",
    type: "案例复盘",
    description: "邀请3位乡村创业者分享他们的创业故事、失败经验、成功经验，以及对未来的思考",
    location: "线上",
    startDate: "2026-07-10",
    endDate: "2026-07-10",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop",
    featured: false,
    capacity: 150,
    registered: 73,
    content: "这场复盘会将邀请3位乡村创业者，分享他们的创业故事。不仅是成功的部分，更重要的是失败的经验、踩过的坑、改进的过程。我们希望通过这样的复盘，让更多创业者能够看到真实的创业现场，而不是被包装过的成功故事。",
    agenda: [
      "19:00-19:15 主持人开场",
      "19:15-19:45 创业者1：从失败到调整，我学到了什么",
      "19:45-20:15 创业者2：乡村项目的季节性挑战和应对",
      "20:15-20:45 创业者3：如何在真实经营中验证商业模式",
      "20:45-21:15 三位创业者对话、现场提问",
    ],
    targetAudience: "乡村创业者、有志于乡村创业的人、想学习真实经验的人",
    benefits: [
      "听到真实的创业故事和失败经验",
      "了解乡村创业的常见挑战和应对方法",
      "获得可复用的经营经验",
      "与其他创业者建立连接",
    ],
    status: "招募中",
  },
  {
    id: 6,
    title: "乡村资源对接圆桌会",
    type: "资源对接",
    description: "邀请投资者、供应商、营销专家、设计师等，与乡村创业者进行资源对接",
    location: "北京",
    startDate: "2026-07-15",
    endDate: "2026-07-15",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop",
    featured: false,
    capacity: 80,
    registered: 35,
    content: "这是一次资源对接活动。我们会邀请投资者、供应商、营销专家、设计师、品牌顾问等，与乡村创业者进行一对一或小组的对接。这不是大型招商会，而是一次真实的、基于项目需求的资源匹配。",
    agenda: [
      "14:00-14:30 参与者报到、项目展示准备",
      "14:30-15:00 项目方快速展示（每个3分钟）",
      "15:00-17:00 一对一对接时间",
      "17:00-17:30 总结、后续合作讨论",
    ],
    targetAudience: "有融资需求或资源需求的乡村创业者、投资者、供应商、服务商",
    benefits: [
      "与投资者、供应商进行直接对接",
      "获得专业的建议和资源推荐",
      "为项目寻找合适的合作伙伴",
      "建立长期的资源网络",
    ],
    status: "招募中",
  },
  {
    id: 7,
    title: "高校学生乡村调研工作坊",
    type: "乡村驻地",
    description: "邀请高校学生来乡村驻地2周，与当地项目方一起进行调研、访谈、内容创作",
    location: "浙江省杭州市临安区",
    startDate: "2026-07-20",
    endDate: "2026-08-03",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop",
    featured: false,
    capacity: 20,
    registered: 8,
    content: "这是一个为期2周的乡村驻地项目。我们会邀请高校学生来到乡村，与当地的项目方一起工作。学生们会进行深度调研、进行访谈、创作内容、参与项目运营。这既是一次学习经历，也是对乡村项目的实际帮助。",
    agenda: [
      "第1-2天：到达、项目介绍、环境熟悉",
      "第3-7天：深度调研、访谈、资料收集",
      "第8-12天：内容创作、项目协作",
      "第13-14天：成果展示、反思总结",
    ],
    targetAudience: "对乡村创业感兴趣的高校学生、有社会实践需求的学生",
    benefits: [
      "获得真实的乡村创业体验",
      "参与一个真实项目的运营和发展",
      "创作有意义的内容和案例",
      "建立与乡村创业者的连接",
    ],
    status: "招募中",
  },
  {
    id: 8,
    title: "乡村线下沙龙：咖啡馆的经营之道",
    type: "线下沙龙",
    description: "在一家乡村咖啡馆里，围坐讨论咖啡馆的经营、社群运营、客户体验",
    location: "云南省普洱市",
    startDate: "2026-07-25",
    endDate: "2026-07-25",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop",
    featured: false,
    capacity: 20,
    registered: 14,
    content: "这是一次线下沙龙活动。我们会在一家乡村咖啡馆里，围坐讨论咖啡馆的经营、社群运营、客户体验等话题。这个咖啡馆已经运营1年，主理人会分享他们的经营经验，我们也会邀请其他咖啡馆主理人参与讨论。",
    agenda: [
      "14:00-14:30 到达、自我介绍、咖啡品尝",
      "14:30-15:30 主理人分享咖啡馆经营经验",
      "15:30-16:30 围坐讨论、经验交流",
      "16:30-17:00 总结、合影、结束",
    ],
    targetAudience: "想开咖啡馆的创业者、咖啡馆从业者、乡村项目运营者",
    benefits: [
      "在真实的咖啡馆环境中学习经营经验",
      "与其他咖啡馆主理人交流",
      "了解乡村咖啡馆的市场机会和挑战",
      "获得实战建议和资源推荐",
    ],
    status: "招募中",
  },
];

export const pastActivitiesMockData: PastActivity[] = [
  {
    id: 1,
    title: "花芽计划第一次线上共创会",
    date: "2026年5月12日",
    location: "线上",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop",
    participants: 38,
    achievements: "共创出第一版乡村创业者问题清单",
    review: "大家发现，乡村创业最缺的不是热情，而是可以持续交流的真实经验。",
  },
  {
    id: 2,
    title: "屏南乡村项目共创小聚",
    date: "2026年5月21日",
    location: "福建省宁德市屏南县",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop",
    participants: 16,
    achievements: "梳理出民宿、咖啡、农产品和研学项目的共创方向",
    review: "一次小规模的线下碰面，让很多原本零散的想法开始变成具体项目。",
  },
  {
    id: 3,
    title: "AI写作工具内测分享会",
    date: "2026年5月28日",
    location: "线上",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop",
    participants: 52,
    achievements: "收集到第一批乡村创业者的内容写作场景",
    review: "AI工具只有回到真实经营场景里，才知道到底该解决什么问题。",
  },
];
