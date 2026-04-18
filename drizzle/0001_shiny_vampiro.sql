CREATE TABLE `activities` (
	`id` int AUTO_INCREMENT NOT NULL,
	`title` varchar(255) NOT NULL,
	`slug` varchar(255) NOT NULL,
	`description` longtext,
	`coverImage` text,
	`eventType` enum('upcoming','past','preview') NOT NULL,
	`startDate` timestamp,
	`endDate` timestamp,
	`location` varchar(255),
	`registrationLimit` int,
	`registrationCount` int DEFAULT 0,
	`videoUrl` text,
	`videoDuration` int,
	`transcript` longtext,
	`speaker` varchar(255),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `activities_id` PRIMARY KEY(`id`),
	CONSTRAINT `activities_slug_unique` UNIQUE(`slug`)
);
--> statement-breakpoint
CREATE TABLE `activity_registrations` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`activityId` int NOT NULL,
	`registeredAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `activity_registrations_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `articles` (
	`id` int AUTO_INCREMENT NOT NULL,
	`title` varchar(255) NOT NULL,
	`slug` varchar(255) NOT NULL,
	`category` enum('获客引流','运营提效','踩坑避雷','项目策划','政策补贴') NOT NULL,
	`content` longtext NOT NULL,
	`excerpt` text,
	`author` varchar(255),
	`coverImage` text,
	`isFeatured` boolean DEFAULT false,
	`isSerializedChapter` boolean DEFAULT false,
	`chapterNumber` int,
	`bookTitle` varchar(255),
	`viewCount` int DEFAULT 0,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	`publishedAt` timestamp,
	CONSTRAINT `articles_id` PRIMARY KEY(`id`),
	CONSTRAINT `articles_slug_unique` UNIQUE(`slug`)
);
--> statement-breakpoint
CREATE TABLE `bookmarks` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`contentType` enum('article','activity','coCreator') NOT NULL,
	`contentId` int NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `bookmarks_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `browsing_history` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`contentType` enum('article','activity','coCreator') NOT NULL,
	`contentId` int NOT NULL,
	`viewedAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `browsing_history_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `co_creator_applications` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`name` varchar(255) NOT NULL,
	`email` varchar(320) NOT NULL,
	`title` varchar(255) NOT NULL,
	`location` varchar(255),
	`tagline` text,
	`story` longtext,
	`industry` enum('农场','民宿','营地','村咖','非遗手作','策划运营','技术AI') NOT NULL,
	`projectName` varchar(255),
	`projectImage` text,
	`proofType` enum('xiaohongshu','douyin','meituan','license') NOT NULL,
	`proofImageUrl` text,
	`status` enum('pending','approved','rejected') NOT NULL DEFAULT 'pending',
	`rejectionReason` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `co_creator_applications_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `co_creators` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(255) NOT NULL,
	`slug` varchar(255) NOT NULL,
	`avatar` text,
	`title` varchar(255),
	`location` varchar(255),
	`tagline` text,
	`story` longtext,
	`industry` enum('农场','民宿','营地','村咖','非遗手作','策划运营','技术AI') NOT NULL,
	`projectName` varchar(255),
	`projectImage` text,
	`projectImages` text,
	`topics` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `co_creators_id` PRIMARY KEY(`id`),
	CONSTRAINT `co_creators_slug_unique` UNIQUE(`slug`)
);
--> statement-breakpoint
CREATE TABLE `community_stats` (
	`id` int AUTO_INCREMENT NOT NULL,
	`totalArticles` int DEFAULT 0,
	`totalSalons` int DEFAULT 0,
	`totalCoCreators` int DEFAULT 0,
	`totalMembers` int DEFAULT 0,
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `community_stats_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `users` ADD `avatar` text;