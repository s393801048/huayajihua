/**
 * Real steward projects from user submissions
 * These projects will be displayed first in the stewards list
 */

export interface RealStewardProject {
  id: number;
  projectName: string;
  slug: string;
  businessType: string[];
  location: string;
  spaceName?: string;
  spaceScale: string;
  capacity: string;
  operatingStatus: string[];
  spaceCondition: string[];
  shortIntro: string;
  fullIntro: string;
  surroundings: string[];
  facilities: string[];
  desiredRoles: string[];
  coreCapabilities: string[];
  characterRequirements: string[];
  needsResidence: string;
  minTimeInvestment: string;
  cooperationModes: string[];
  profitSharing: string;
  supportProvided: string[];
  exitMechanism: string;
  projectImages: string[];
  coverImage: string;
  contactNote: string;
}

export const realStewardProjects: RealStewardProject[] = [
  {
    id: 1001,
    projectName: "福宁居民宿",
    slug: "funing-minsu",
    businessType: ["民宿"],
    location: "福建省宁德市屏南县龙潭村",
    spaceScale: "约 200㎡",
    capacity: "可住 23-24 人",
    operatingStatus: ["正在运营中"],
    spaceCondition: ["已装修可即刻使用"],
    shortIntro: "想寻找想经营民宿的人接手",
    fullIntro: "想寻找想经营民宿的人接手",
    surroundings: ["依山/山景", "古村落/传统建筑群"],
    facilities: ["水电网通", "独立卫浴", "厨房", "空调/取暖", "公共区域", "投影/音响"],
    desiredRoles: ["全盘主理人—独立负责该空间的日常运营与决策"],
    coreCapabilities: ["暂无要求"],
    characterRequirements: ["热爱乡村生活", "能与人真诚交流"],
    needsResidence: "需要",
    minTimeInvestment: "面议",
    cooperationModes: ["固定资金—按月/按年支付租金，自主经营"],
    profitSharing: "暂未填写，需进一步沟通",
    supportProvided: ["空间/场地—已完成硬装软装，拎包入场"],
    exitMechanism: "暂未填写，需进一步沟通",
    projectImages: [
      "/manus-storage/image1_cd64983b.png",
      "/manus-storage/image2_541bd7bc.png",
    ],
    coverImage: "/manus-storage/image1_cd64983b.png",
    contactNote: "提交申请后由花芽计划协助对接项目方",
  },
  {
    id: 1002,
    projectName: "优然民宿",
    slug: "youran-minsu",
    businessType: [
      "民宿",
      "村咖/茶酒空间",
      "手作工坊",
      "旅拍/摄影基地",
      "文创店铺/展陈空间",
      "非遗/乡野文创产品开发",
      "餐饮/轻食",
    ],
    location: "福建省宁德市屏南县龙潭古镇",
    spaceName: "龙潭悠然小筑文创空间",
    spaceScale: "约 700㎡",
    capacity: "约 150 人",
    operatingStatus: ["正在运营中", "间歇运营", "部分空间曾闲置"],
    spaceCondition: ["已装修可即刻使用", "需软装提升", "需部分改造"],
    shortIntro:
      "从福州到龙潭，我是周周，民宿主理人，70后文艺阿姨，喜欢帮客人拍照，被戏谑为龙潭最会拍照的大妈。",
    fullIntro: `从福州到龙潭，我是周周，民宿主理人，70后文艺阿姨，喜欢帮客人拍照，被戏谑为龙潭最会拍照的大妈。2021年，我在龙潭，把一栋百年木质老宅，亲手改造了悠然小筑艺术空间。文创、旅拍、美食、绘画、游学、烧烤、看电影、煮茶、酌酒，这里满足你对慢生活的所有想象。

温馨浪漫的客房，休闲惬意的小院，松弛奔放的文创小酒馆，一器一物，每个细节都藏着我对乡村的热爱。这里承载的不只是身体，还有对乡村的逐梦。

不必奔赴远方，来悠然小筑。我以镜头为媒，陪你在龙潭的温柔岁月里，奔赴前程。`,
    surroundings: ["依山/山景", "临水/临溪/湖景", "古村落/传统建筑群"],
    facilities: ["水电网通", "独立卫浴", "厨房", "空调/取暖", "停车场", "公共区域"],
    desiredRoles: [
      "灵活共创—不限岗位，带着想法来聊",
      "内容运营者—负责新媒体获客、活动策划",
      "产品开发—负责文创产品从产品到落地的全流程",
      "活动策展—利用空间组织沙龙、课程、体验活动",
      "项目合伙人—共同投入、共担风险、共享收益",
    ],
    coreCapabilities: [
      "运营过咖酒茶空间",
      "有一定互联网运营或直播经验",
      "自我学习能力强",
    ],
    characterRequirements: [
      "自驱力强，有节奏推进事情",
      "热爱乡村生活，能与人真诚交流",
      "做事严谨，有闭环意识",
    ],
    needsResidence: "可远程 + 定期到场",
    minTimeInvestment: "3 个月试运营",
    cooperationModes: [
      "灵活可谈—根据具体项目面议",
      "项目制孵化器—项目方投入产品开发，你来运营",
      "合伙共创—双方共同出资，或项目方出资、你出力，按约定分配",
      "纯运营合作—空间免费或低价提供，按约定比例分成",
    ],
    profitSharing: "沟通面议",
    supportProvided: [
      "空间/场地—已完成硬装软装，拎包入场",
      "启动资金—可承担产品开发、物料采购等前期费用",
      "设备/物料—已有设备可供使用",
      "在地关系—协助对接村民、政府、供应链",
      "流量基础—已有客户群体或线上账号基础",
      "经验指导—5年以上乡村运营经验，愿意带人",
      "试错空间—允许低成本试错，不要求短期盈利",
      "生活配套—提供住宿/员工餐",
    ],
    exitMechanism: "提前一个月",
    projectImages: [
      "/manus-storage/image3_cbce7586.png",
      "/manus-storage/image4_ee8cf8dc.png",
    ],
    coverImage: "/manus-storage/image3_cbce7586.png",
    contactNote: "提交申请后由花芽计划协助对接项目方",
  },
];
