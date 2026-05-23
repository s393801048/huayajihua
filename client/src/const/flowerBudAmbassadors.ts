/**
 * Real Flower Bud Ambassadors data from official PDF
 * 花芽使者 - 真实一线创业者、青年创业者和AI专家
 */

export interface FlowerBudAmbassador {
  id: number;
  name: string;
  title: string;
  category: "多年创业实战经验" | "有创新有激情的00后" | "AI赋能专家";
  bio: string;
  image: string;
  tags?: string[];
}

export const flowerBudAmbassadors: FlowerBudAmbassador[] = [
  // 多年创业实战经验
  {
    id: 1,
    name: "黄成权",
    title: "花芽计划创始人",
    category: "多年创业实战经验",
    bio: "大圆乌托邦联合创始人，5年乡村一线运营，南京农创客联盟副秘书长，南京市六合区青年委员。",
    image: "/manus-storage/page-000_cb1bc31e.png",
    tags: ["乡村运营", "品牌策划", "社区建设"],
  },
  {
    id: 2,
    name: "张耀天",
    title: "花芽计划联合创始人｜运营前置策划专家",
    category: "多年创业实战经验",
    bio: "十里芳菲策划总监，中汇文旅品牌顾问。主笔12个品牌投资策划案，操盘忆江南度假区转型，年营收6000万，获TRUE最佳运营奖。",
    image: "/manus-storage/page-002_357440af.png",
    tags: ["文旅策划", "品牌运营", "项目操盘"],
  },
  {
    id: 3,
    name: "杨姣姣",
    title: "资深互联网运营服务商",
    category: "多年创业实战经验",
    bio: "资深互联网运营服务商，聚焦抖音、小红书内容运营与流量变现，拥有丰富代运营实战经验。",
    image: "/manus-storage/page-003_be2c6477.png",
    tags: ["内容运营", "流量增长", "新媒体"],
  },
  {
    id: 4,
    name: "黄博伟",
    title: "乡信控股创始人",
    category: "多年创业实战经验",
    bio: "96年，旅游互联网出身。运营50+乡村项目，经营收入超7000万。操盘瞻淇村整村运营，800年鱼灯非遗转化年入500万。",
    image: "/manus-storage/page-004_cbcb868c.png",
    tags: ["乡村运营", "非遗转化", "项目操盘"],
  },
  {
    id: 5,
    name: "吴燕萍",
    title: "上虞乡村CEO",
    category: "多年创业实战经验",
    bio: "绍兴上虞首届乡村CEO，无为青年创始人。深耕农文旅十余载，兼具策划顶层设计、落地执行、全域操盘多维能力。",
    image: "/manus-storage/page-005_c10a8335.png",
    tags: ["乡村运营", "农文旅", "全域运营"],
  },
  {
    id: 6,
    name: "张进",
    title: "河北首批乡土专家",
    category: "多年创业实战经验",
    bio: "河北首批乡土专家，全国农牧渔业丰收奖获得者，全国西甜瓜播台赛冠军，清华领头雁华北负责人。",
    image: "/manus-storage/page-006_b72446f0.png",
    tags: ["农业技术", "乡土专家", "产业发展"],
  },
  {
    id: 7,
    name: "苏婷凤",
    title: "阿农物联网创始人",
    category: "多年创业实战经验",
    bio: "深耕农业物联网、数字农业高新领域。2023年获评全国农村创业优秀带头人，2025年入选江苏省乡土人才'三带'能手；2020年获全国农村创新创业大赛省一等奖、国赛三等奖。任南京市农创客联盟秘书长、市农业农村局创新创业'成长伙伴'，创办国家级高新技术企业。核心产品入选农业农村部'数字农业新产品新技术新模式优秀案例'。",
    image: "/manus-storage/page-007_6ab0351a.png",
    tags: ["农业物联网", "数字农业", "技术创新"],
  },
  {
    id: 8,
    name: "徐艳",
    title: "南京云上田园农场创始人",
    category: "多年创业实战经验",
    bio: "前互联网大厂员工，90后乡村创业者，南京云上田园农场创始人。",
    image: "/manus-storage/page-008_9e224a33.png",
    tags: ["农场经营", "乡村创业", "90后创业"],
  },
  {
    id: 9,
    name: "吴文清",
    title: "南昌生达包装有限公司总经理",
    category: "多年创业实战经验",
    bio: "前华为终端黑龙江主管，南昌生达包装有限公司总经理，百佳包装学院江西分院院长。",
    image: "/manus-storage/page-009_d0a7b081.png",
    tags: ["企业管理", "产业运营", "人才培养"],
  },

  // 有创新有激情的00后
  {
    id: 10,
    name: "蓝蓝",
    title: "实景游戏设计师",
    category: "有创新有激情的00后",
    bio: "ModuVerse品牌主理人。温州苍南县园屿村《园屿-溯影》实景游戏、永嘉县芙蓉古村《红芙蓉》实景游戏项目落地。",
    image: "/manus-storage/page-010_18c37842.png",
    tags: ["实景游戏", "创意设计", "00后创业"],
  },
  {
    id: 11,
    name: "小方",
    title: "乡村振兴硕士",
    category: "有创新有激情的00后",
    bio: "华南理工大学乡村振兴学硕士，ModuVerse品牌运营负责人，小红书乡村振兴领域头部博主，浙江台州天台县后岸村乡野宇宙项目共创成员。",
    image: "/manus-storage/page-011_729bc239.png",
    tags: ["乡村振兴", "内容运营", "社区建设"],
  },
  {
    id: 12,
    name: "七笔",
    title: "Qspace数字游民社区运营主理人",
    category: "有创新有激情的00后",
    bio: "Qspace数字游民社区运营主理负责人。",
    image: "/manus-storage/page-012_830b13d8.png",
    tags: ["社区运营", "数字游民", "00后创业"],
  },
  {
    id: 13,
    name: "大吉",
    title: "Q space青年共创社区管家",
    category: "有创新有激情的00后",
    bio: "东北大学哲学硕士，Q space青年共创社区管家，良辰吉饰主理人，饰品独立一人公司，混沌学园AI教练。",
    image: "/manus-storage/page-013_2333da4d.png",
    tags: ["社区运营", "独立创业", "AI教练"],
  },
  {
    id: 14,
    name: "郑忠祥",
    title: "00后新农人",
    category: "有创新有激情的00后",
    bio: "甘肃农业大学毕业，00后新农人，农业种养殖技术专家，专注五黑鸡养殖。",
    image: "/manus-storage/page-014_60b1fb6f.png",
    tags: ["农业种养", "00后新农人", "技术专家"],
  },

  // AI赋能专家
  {
    id: 15,
    name: "孙一心",
    title: "花芽计划联合创始人｜AI产品负责人",
    category: "AI赋能专家",
    bio: "前阿里巴巴高德地图解决方案架构师，现AI创业者，擅长运用AI工具进行内容创作，打造AI创作智能体与工作流。",
    image: "/manus-storage/page-015_d5150b94.png",
    tags: ["AI工具", "内容创作", "产品设计"],
  },
  {
    id: 16,
    name: "江浩",
    title: "花芽计划联合创始人｜技术负责人",
    category: "AI赋能专家",
    bio: "前比亚迪工程师，全栈开发。负责社区技术平台搭建、乡村产业小模型研发。",
    image: "/manus-storage/page-016_d869ab53.png",
    tags: ["技术开发", "全栈工程", "AI模型"],
  },
  {
    id: 17,
    name: "姜深予",
    title: "混沌学园AI教练",
    category: "AI赋能专家",
    bio: "混沌学园AI教练、混沌AI院导师，深圳市人工智能与机器人研究院AIRS AI讲师，北京林业大学研究生副导师，国家林草局人才交流中心特约讲师。",
    image: "/manus-storage/page-017_d554edd2.png",
    tags: ["AI教练", "人工智能", "教育培训"],
  },
  {
    id: 18,
    name: "王海山",
    title: "AI产品经理",
    category: "AI赋能专家",
    bio: "现腾讯系AI产品经理，落地过多个AI企业提效系统。开源Agent框架作者，致力于将先进生产力赋能到各个行业。",
    image: "/manus-storage/page-018_d554edd2.png",
    tags: ["AI产品", "企业提效", "开源框架"],
  },
];

export const ambassadorCategories = [
  "全部",
  "多年创业实战经验",
  "有创新有激情的00后",
  "AI赋能专家",
];
