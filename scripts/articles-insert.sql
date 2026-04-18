-- Insert all 11 articles into the database
-- Note: Content will be read from files and inserted via a script

INSERT INTO articles (title, slug, category, content, excerpt, author, isFeatured, createdAt, updatedAt) VALUES
('2026年还想开村咖的，劝你务必看看这篇文章！', '2026-village-cafe', '踩坑避雷', '', '', '花芽计划', 1, NOW(), NOW()),
('返乡创业，千万别做农文旅', 'dont-do-agri-cultural-tourism', '踩坑避雷', '', '', '花芽计划', 1, NOW(), NOW()),
('合伙创业，先把股权写清楚', 'partnership-equity-first', '项目策划', '', '', '花芽计划', 0, NOW(), NOW()),
('你可以做农文旅，但不能只做农文旅', 'agri-cultural-tourism-not-alone', '项目策划', '', '', '花芽计划', 0, NOW(), NOW()),
('文旅融合为什么是时代选择：从看风景到体验生活', 'cultural-tourism-fusion-01-01', '获客引流', '', '', '花芽计划', 1, NOW(), NOW()),
('文化自信如何改变文旅消费：游客开始为身份认同买单', 'cultural-confidence-tourism-01-02', '获客引流', '', '', '花芽计划', 0, NOW(), NOW()),
('创始人时代来了：价值观如何成为文旅第一生产资料', 'founder-era-cultural-tourism-02-01', '运营提效', '', '', '花芽计划', 0, NOW(), NOW()),
('旅行内容机构崛起：研学、旅拍和达人如何重写连接方式', 'travel-content-institutions-02-02', '运营提效', '', '', '花芽计划', 0, NOW(), NOW()),
('三个内容型文旅案例：陶溪川、扬州三湾、十里芳菲怎么做内容', 'content-tourism-cases-02-03', '运营提效', '', '', '花芽计划', 0, NOW(), NOW()),
('开卷内容影响力：内容为什么决定文旅项目流量和赚钱能力', 'content-influence-tourism-02-04', '运营提效', '', '', '花芽计划', 0, NOW(), NOW()),
('文旅行业为什么越来越重视内容：行业共识正在形成', 'industry-consensus-content-03-01', '获客引流', '', '', '花芽计划', 0, NOW(), NOW());
