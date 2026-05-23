/**
 * Real Flower Bud Ambassadors data from official PDF
 * 花芽使者 - 真实一线创业者、青年创业者和AI专家
 * 
 * 注意：人物照片暂时使用占位头像，待后续提供正确的照片映射关系后更新
 */

// 占位头像 - 待替换为真实照片
const PLACEHOLDER_AVATAR = "/manus-storage/placeholder-avatar.png";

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
    bio: "花芽计划创始人，业业不息创业者。专注于帮助有正形业务需求的乡村创业者实现商业一体化。",
    image: "/manus-storage/page-011_acb9902a.png",
    tags: ["创业指导", "乡村振兴", "商业模式"],
  },
  {
    id: 2,
    name: "张耀天",
    title: "花芽计划联合创始人｜运营前置策划专家",
    category: "多年创业实战经验",
    bio: "花芽计划联合创始人、运营前置策划专家。有多年整合业务、整合资源、整合团队的经验。",
    image: "/manus-storage/page-012_a1599c82.png",
    tags: ["运营策划", "业务整合", "创业指导"],
  },
  {
    id: 3,
    name: "杨娇娇",
    title: "资深互联网运营服务商",
    category: "多年创业实战经验",
    bio: "资深互联网运营服务商、业业不息创业者。专注于为中小企业、中小业主提供整体运营解决方案。",
    image: "/manus-storage/page-013_5d5d3c44.png",
    tags: ["运营服务", "中小企业", "整体解决方案"],
  },
  {
    id: 4,
    name: "黄博伟",
    title: "乡信控股创始人",
    category: "多年创业实战经验",
    bio: "乡信控股创始人，业业不息创业者。专注于乡村下沈市场的整体运营。",
    image: "/manus-storage/page-014_24b7b82b.png",
    tags: ["乡村运营", "下沈市场", "控股运作"],
  },
  {
    id: 5,
    name: "吴燕萍",
    title: "上辞乡村CEO",
    category: "多年创业实战经验",
    bio: "上辞乡村CEO、业业不息创业者。专注于乡村文化、乡村旅游、乡村教育等领域的整体运营。",
    image: "/manus-storage/page-015_ee2a3f2c.png",
    tags: ["乡村CEO", "文化旅游", "教育运营"],
  },
  {
    id: 6,
    name: "张进",
    title: "河北首批乡土专家",
    category: "多年创业实战经验",
    bio: "河北首批乡土专家、业业不息创业者。专注于乡村旅游、乡村文化、乡村教育等领域的整体运营。",
    image: "/manus-storage/page-016_3d1d3584.png",
    tags: ["乡土专家", "乡村文化", "乡村教育"],
  },
  {
    id: 7,
    name: "苏婷凤",
    title: "阿农物联网创始人",
    category: "多年创业实战经验",
    bio: "阿农物联网创始人、业业不息创业者。专注于乡村旅游、乡村文化、乡村教育等领域的整体运营。",
    image: "/manus-storage/page-017_ff91808d.png",
    tags: ["物联网", "农业科技", "创业指导"],
  },
  {
    id: 8,
    name: "徐艻",
    title: "南京云上田园农场创始人",
    category: "多年创业实战经验",
    bio: "南京云上田园农场创始人、业业不息创业者。专注于乡村旅游、乡村文化、乡村教育等领域的整体运营。",
    image: "/manus-storage/page-018_9aeb112e.png",
    tags: ["农场运营", "田园经济", "乡村旅游"],
  },
  {
    id: 9,
    name: "吴文清",
    title: "南昌生达包装有限公司总经理",
    category: "多年创业实战经验",
    bio: "南昌生达包装有限公司总经理、业业不息创业者。专注于乡村旅游、乡村文化、乡村教育等领域的整体运营。",
    image: PLACEHOLDER_AVATAR,
    tags: ["包装业", "企业管理", "业业不息"],
  },

  // 有创新有激情的00后
  {
    id: 10,
    name: "蓝蓝",
    title: "实景游戏设计师",
    category: "有创新有激情的00后",
    bio: "ModuVerse品牌主理人。温州苍南县园屿村《园屿-溯影》实景游戏、永嘉县芙蓉古村《红芙蓉》实景游戏项目落地。",
    image: "/manus-storage/page-001_cc42b2a2.png",
    tags: ["实景游戏", "创意设计", "00后创业"],
  },
  {
    id: 11,
    name: "小方",
    title: "乡村振兴硕士",
    category: "有创新有激情的00后",
    bio: "华南理工大学乡村振兴学硕士，ModuVerse品牌运营负责人，小红书乡村振兴领域头部博主，浙江台州天台县后岸村乡野宇宙项目共创成员。",
    image: "/manus-storage/page-002_77f55239.png",
    tags: ["乡村振兴", "内容运营", "社区建设"],
  },
  {
    id: 12,
    name: "七笔",
    title: "Qspace数字游民社区运营主理人",
    category: "有创新有激情的00后",
    bio: "Qspace数字游民社区运营主理负责人。",
    image: "/manus-storage/page-003_da6cced0.png",
    tags: ["社区运营", "数字游民", "00后创业"],
  },
  {
    id: 13,
    name: "大吉",
    title: "Q space青年共创社区管家",
    category: "有创新有激情的00后",
    bio: "东北大学哲学硕士，Q space青年共创社区管家，良辰吉饰主理人，饰品独立一人公司，混沌学园AI教练。",
    image: "/manus-storage/page-005_79c54f77.png",
    tags: ["社区运营", "独立创业", "AI教练"],
  },
  {
    id: 14,
    name: "郑忠祥",
    title: "00后新农人",
    category: "有创新有激情的00后",
    bio: "甘肃农业大学毕业，00后新农人，农业种养殖技术专家，专注五黑鸡养殖。",
    image: "/manus-storage/page-006_1bae6b73.png",
    tags: ["农业种养", "00后新农人", "技术专家"],
  },

  // AI赋能专家
  {
    id: 15,
    name: "孙一心",
    title: "花芽计划联合创始人｜AI产品负责人",
    category: "AI赋能专家",
    bio: "前阿里巴巴高德地图解决方案架构师，现AI创业者，擅长运用AI工具进行内容创作，打造AI创作智能体与工作流。",
    image: "/manus-storage/page-007_d952f0ff.png",
    tags: ["AI工具", "内容创作", "产品设计"],
  },
  {
    id: 16,
    name: "江浩",
    title: "花芽计划联合创始人｜技术负责人",
    category: "AI赋能专家",
    bio: "前比亚迪工程师，全栈开发。负责社区技术平台搭建、乡村产业小模型研发。",
    image: "/manus-storage/page-008_def6e642.png",
    tags: ["技术开发", "全栈工程", "AI模型"],
  },
  {
    id: 17,
    name: "姜深予",
    title: "混沌学园AI教练",
    category: "AI赋能专家",
    bio: "混沌学园AI教练、混沌AI院导师，深圳市人工智能与机器人研究院AIRS AI讲师，北京林业大学研究生副导师，国家林草局人才交流中心特约讲师。",
    image: "/manus-storage/page-009_f8b95db6.png",
    tags: ["AI教练", "人工智能", "教育培训"],
  },
  {
    id: 18,
    name: "王海山",
    title: "AI产品经理",
    category: "AI赋能专家",
    bio: "现腾讯系AI产品经理，落地过多个AI企业提效系统。开源Agent框架作者，致力于将先进生产力赋能到各个行业。",
    image: "/manus-storage/page-010_f25198ba.png",
    tags: ["AI产品", "企业提效", "开源框架"],
  },
];

export const ambassadorCategories = [
  "全部",
  "多年创业实战经验",
  "有创新有激情的00后",
  "AI赋能专家",
];
