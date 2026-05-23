import {
  int,
  mysqlEnum,
  mysqlTable,
  text,
  timestamp,
  varchar,
  boolean,
  decimal,
  longtext,
} from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 */
export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  avatar: text("avatar"), // URL to user avatar
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Articles table for learning content
 */
export const articles = mysqlTable("articles", {
  id: int("id").autoincrement().primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  category: mysqlEnum("category", [
    "获客引流",
    "运营提效",
    "踩坑避雷",
    "项目策划",
    "政策补贴",
  ]).notNull(),
  content: longtext("content").notNull(), // HTML or markdown content
  excerpt: text("excerpt"), // Short preview
  author: varchar("author", { length: 255 }),
  coverImage: text("coverImage"), // URL to cover image
  isFeatured: boolean("isFeatured").default(false), // For featured section
  isSerializedChapter: boolean("isSerializedChapter").default(false), // For book chapters
  chapterNumber: int("chapterNumber"), // For serialized content
  bookTitle: varchar("bookTitle", { length: 255 }), // Book name if serialized
  viewCount: int("viewCount").default(0),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  publishedAt: timestamp("publishedAt"),
});

export type Article = typeof articles.$inferSelect;
export type InsertArticle = typeof articles.$inferInsert;

/**
 * Activities/Events table
 */
export const activities = mysqlTable("activities", {
  id: int("id").autoincrement().primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  description: longtext("description"),
  coverImage: text("coverImage"), // URL to cover image
  eventType: mysqlEnum("eventType", ["upcoming", "past", "preview"]).notNull(),
  startDate: timestamp("startDate"),
  endDate: timestamp("endDate"),
  location: varchar("location", { length: 255 }),
  registrationLimit: int("registrationLimit"),
  registrationCount: int("registrationCount").default(0),
  videoUrl: text("videoUrl"), // For past event replays
  videoDuration: int("videoDuration"), // Duration in seconds
  transcript: longtext("transcript"), // Video transcript
  speaker: varchar("speaker", { length: 255 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Activity = typeof activities.$inferSelect;
export type InsertActivity = typeof activities.$inferInsert;

/**
 * Co-creators table
 */
export const coCreators = mysqlTable("co_creators", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  avatar: text("avatar"), // URL to avatar
  title: varchar("title", { length: 255 }), // Job title/role
  location: varchar("location", { length: 255 }), // Location
  tagline: text("tagline"), // One-line tagline
  story: longtext("story"), // Full entrepreneurship story
  industry: mysqlEnum("industry", [
    "农场",
    "民宿",
    "营地",
    "村咖",
    "非遗手作",
    "策划运营",
    "技术AI",
  ]).notNull(),
  projectName: varchar("projectName", { length: 255 }),
  projectImage: text("projectImage"), // Main project visual
  projectImages: text("projectImages"), // JSON array of image URLs
  topics: text("topics"), // JSON array of topic tags
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type CoCreator = typeof coCreators.$inferSelect;
export type InsertCoCreator = typeof coCreators.$inferInsert;

/**
 * User bookmarks for articles and activities
 */
export const bookmarks = mysqlTable("bookmarks", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  contentType: mysqlEnum("contentType", ["article", "activity", "coCreator"]).notNull(),
  contentId: int("contentId").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Bookmark = typeof bookmarks.$inferSelect;
export type InsertBookmark = typeof bookmarks.$inferInsert;

/**
 * Browsing history for users
 */
export const browsingHistory = mysqlTable("browsing_history", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  contentType: mysqlEnum("contentType", ["article", "activity", "coCreator"]).notNull(),
  contentId: int("contentId").notNull(),
  viewedAt: timestamp("viewedAt").defaultNow().notNull(),
});

export type BrowsingHistory = typeof browsingHistory.$inferSelect;
export type InsertBrowsingHistory = typeof browsingHistory.$inferInsert;

/**
 * Activity registrations
 */
export const activityRegistrations = mysqlTable("activity_registrations", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  activityId: int("activityId").notNull(),
  registeredAt: timestamp("registeredAt").defaultNow().notNull(),
});

export type ActivityRegistration = typeof activityRegistrations.$inferSelect;
export type InsertActivityRegistration = typeof activityRegistrations.$inferInsert;

/**
 * Co-creator applications
 */
export const coCreatorApplications = mysqlTable("co_creator_applications", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  name: varchar("name", { length: 255 }).notNull(),
  email: varchar("email", { length: 320 }).notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  location: varchar("location", { length: 255 }),
  tagline: text("tagline"),
  story: longtext("story"),
  industry: mysqlEnum("industry", [
    "农场",
    "民宿",
    "营地",
    "村咖",
    "非遗手作",
    "策划运营",
    "技术AI",
  ]).notNull(),
  projectName: varchar("projectName", { length: 255 }),
  projectImage: text("projectImage"),
  proofType: mysqlEnum("proofType", [
    "xiaohongshu",
    "douyin",
    "meituan",
    "license",
  ]).notNull(),
  proofImageUrl: text("proofImageUrl"), // URL to proof screenshot/image
  status: mysqlEnum("status", ["pending", "approved", "rejected"]).default("pending").notNull(),
  rejectionReason: text("rejectionReason"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type CoCreatorApplication = typeof coCreatorApplications.$inferSelect;
export type InsertCoCreatorApplication = typeof coCreatorApplications.$inferInsert;

/**
 * Community stats (for about page)
 */
export const communityStats = mysqlTable("community_stats", {
  id: int("id").autoincrement().primaryKey(),
  totalArticles: int("totalArticles").default(0),
  totalSalons: int("totalSalons").default(0),
  totalCoCreators: int("totalCoCreators").default(0),
  totalMembers: int("totalMembers").default(0),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type CommunityStats = typeof communityStats.$inferSelect;
export type InsertCommunityStats = typeof communityStats.$inferInsert;


/**
 * Stewards/主理人 recruitment projects
 */
export const stewards = mysqlTable("stewards", {
  id: int("id").autoincrement().primaryKey(),
  projectName: varchar("projectName", { length: 255 }).notNull(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  // 1. 项目基本信息
  businessType: text("businessType"), // JSON array: 运营业态类型
  location: varchar("location", { length: 255 }).notNull(), // 项目所在地
  spaceName: varchar("spaceName", { length: 255 }), // 空间名称
  spaceScale: varchar("spaceScale", { length: 100 }), // 空间规模
  capacity: varchar("capacity", { length: 100 }), // 可接待人数
  operatingStatus: text("operatingStatus"), // JSON array: 当前运营状态
  spaceCondition: text("spaceCondition"), // JSON array: 空间现状
  // 2. 项目介绍
  shortIntro: varchar("shortIntro", { length: 500 }), // 一句话介绍
  fullIntro: longtext("fullIntro"), // 详细介绍
  // 3. 周边环境与景观
  surroundings: text("surroundings"), // JSON array
  // 4. 硬件设施
  facilities: text("facilities"), // JSON array
  // 5. 希望对方承担的角色
  desiredRoles: text("desiredRoles"), // JSON array
  // 6. 对主理人的要求
  coreCapabilities: text("coreCapabilities"), // JSON array: 核心能力要求
  characterRequirements: text("characterRequirements"), // JSON array: 性格/态度要求
  // 7. 驻地与投入时间
  needsResidence: varchar("needsResidence", { length: 255 }), // 是否需要在场驻地
  minTimeInvestment: varchar("minTimeInvestment", { length: 255 }), // 最少投入时间
  // 8. 合作模式与条件
  cooperationModes: text("cooperationModes"), // JSON array: 可接受的合作模式
  profitSharing: longtext("profitSharing"), // 利润分配
  // 9. 项目方可提供的支持
  supportProvided: text("supportProvided"), // JSON array
  // 10. 退出机制
  exitMechanism: longtext("exitMechanism"), // 解约/退出机制
  // 11. 项目照片
  projectImages: text("projectImages"), // JSON array of image URLs
  coverImage: text("coverImage"), // Main cover image (first image)
  // 12. 联系方式说明
  contactNote: varchar("contactNote", { length: 500 }).default("提交申请后由花芽计划协助对接项目方"),
  // Legacy fields (kept for backward compatibility)
  type: mysqlEnum("type", [
    "非遗手作",
    "民宿主理人",
    "农场主理人",
    "乡村品牌",
    "文创空间",
    "咖啡餐饮",
    "露营营地",
    "研学基地",
    "社区空间",
    "乡村书店",
    "康养疗愈",
    "数字内容运营",
  ]).notNull(),
  tagline: varchar("tagline", { length: 500 }).notNull(),
  recruitmentRole: varchar("recruitmentRole", { length: 255 }).notNull(),
  targetAudience: longtext("targetAudience"),
  cooperationMode: varchar("cooperationMode", { length: 500 }).notNull(),
  minResidencePeriod: varchar("minResidencePeriod", { length: 100 }).notNull(),
  providesAccommodation: boolean("providesAccommodation").default(false),
  requiresCapitalInvestment: boolean("requiresCapitalInvestment").default(false),
  statusTags: text("statusTags"),
  projectBackground: longtext("projectBackground"),
  resourcesDescription: longtext("resourcesDescription"),
  stewardResponsibilities: longtext("stewardResponsibilities"),
  stewardBenefits: longtext("stewardBenefits"),
  incomeAndRevenueSharingDetails: longtext("incomeAndRevenueSharingDetails"),
  accommodationAndMealDetails: varchar("accommodationAndMealDetails", { length: 500 }),
  arrivalTime: varchar("arrivalTime", { length: 100 }),
  operatingHours: varchar("operatingHours", { length: 255 }),
  riskWarning: longtext("riskWarning"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Steward = typeof stewards.$inferSelect;
export type InsertSteward = typeof stewards.$inferInsert;

/**
 * Steward/主理人 applications
 */
export const stewardApplications = mysqlTable("steward_applications", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId"),
  stewardId: int("stewardId").notNull(),
  name: varchar("name", { length: 255 }).notNull(),
  phone: varchar("phone", { length: 20 }).notNull(),
  wechat: varchar("wechat", { length: 100 }).notNull(),
  currentCity: varchar("currentCity", { length: 255 }).notNull(),
  ageGroup: mysqlEnum("ageGroup", ["18-24", "25-30", "31-40", "40+"]).notNull(),
  desiredProjectType: varchar("desiredProjectType", { length: 255 }).notNull(),
  specificProjectName: varchar("specificProjectName", { length: 255 }),
  personalIntroduction: longtext("personalIntroduction"),
  pastExperience: longtext("pastExperience"),
  skills: text("skills"),
  applicationReason: longtext("applicationReason"),
  understandingOfRuralEntrepreneurship: longtext("understandingOfRuralEntrepreneurship"),
  availableArrivalTime: varchar("availableArrivalTime", { length: 255 }),
  residencePeriod: mysqlEnum("residencePeriod", [
    "1个月以内",
    "1-3个月",
    "3-6个月",
    "6个月以上",
    "可长期",
  ]).notNull(),
  acceptVillageLife: mysqlEnum("acceptVillageLife", ["是", "否", "需要进一步了解"]).notNull(),
  acceptSubsidyAndRevenueSharingModel: mysqlEnum("acceptSubsidyAndRevenueSharingModel", [
    "是",
    "否",
    "视项目而定",
  ]).notNull(),
  capitalInvestmentWillingness: mysqlEnum("capitalInvestmentWillingness", [
    "无投入",
    "可少量投入",
    "可作为合伙人投入",
    "需要进一步沟通",
  ]).notNull(),
  needsAccommodation: mysqlEnum("needsAccommodation", ["需要", "不需要", "视项目而定"]).notNull(),
  portfolioLinks: longtext("portfolioLinks"),
  additionalNotes: longtext("additionalNotes"),
  status: mysqlEnum("status", ["pending", "approved", "rejected"]).default("pending").notNull(),
  rejectionReason: text("rejectionReason"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type StewardApplication = typeof stewardApplications.$inferSelect;
export type InsertStewardApplication = typeof stewardApplications.$inferInsert;
