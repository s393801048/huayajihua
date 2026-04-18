-- Insert articles into the database
-- This file contains 11 INSERT statements for the articles table

-- Article 1: 2026年还想开村咖的，劝你务必看看这篇文章！
INSERT INTO articles (title, slug, category, content, excerpt, author, isFeatured, createdAt, updatedAt) 
SELECT '2026年还想开村咖的，劝你务必看看这篇文章！', '2026-village-cafe', '踩坑避雷', 
LOAD_FILE('/home/ubuntu/upload/2026年还想开村咖的，劝你务必看看这篇文章！.md'), 
'2026年，乡村创业依旧可以做，但它只适合有真正热情的人。', '花芽计划', 1, NOW(), NOW()
WHERE NOT EXISTS (SELECT 1 FROM articles WHERE slug = '2026-village-cafe');

-- Article 2: 返乡创业，千万别做农文旅
INSERT INTO articles (title, slug, category, content, excerpt, author, isFeatured, createdAt, updatedAt) 
SELECT '返乡创业，千万别做农文旅', 'dont-do-agri-cultural-tourism', '踩坑避雷', 
LOAD_FILE('/home/ubuntu/upload/返乡创业千万别做农文旅.md'), 
'农文旅不是产业，它只是产业放大器。', '花芽计划', 1, NOW(), NOW()
WHERE NOT EXISTS (SELECT 1 FROM articles WHERE slug = 'dont-do-agri-cultural-tourism');

-- Article 3: 合伙创业，先把股权写清楚
INSERT INTO articles (title, slug, category, content, excerpt, author, isFeatured, createdAt, updatedAt) 
SELECT '合伙创业，先把股权写清楚', 'partnership-equity-first', '项目策划', 
LOAD_FILE('/home/ubuntu/upload/合伙创业，先把股权写清楚.md'), 
'合伙创业的第一步是把股权关系写清楚。', '花芽计划', 0, NOW(), NOW()
WHERE NOT EXISTS (SELECT 1 FROM articles WHERE slug = 'partnership-equity-first');

-- Article 4: 你可以做农文旅，但不能只做农文旅
INSERT INTO articles (title, slug, category, content, excerpt, author, isFeatured, createdAt, updatedAt) 
SELECT '你可以做农文旅，但不能只做农文旅', 'agri-cultural-tourism-not-alone', '项目策划', 
LOAD_FILE('/home/ubuntu/upload/你可以做农文旅，但不能只做农文旅，它不是产业，它只是产业放大器.md'), 
'农文旅是产业放大器，需要有核心产业支撑。', '花芽计划', 0, NOW(), NOW()
WHERE NOT EXISTS (SELECT 1 FROM articles WHERE slug = 'agri-cultural-tourism-not-alone');

-- Article 5: 文旅融合为什么是时代选择
INSERT INTO articles (title, slug, category, content, excerpt, author, isFeatured, createdAt, updatedAt) 
SELECT '文旅融合为什么是时代选择：从看风景到体验生活', 'cultural-tourism-fusion-01-01', '获客引流', 
LOAD_FILE('/home/ubuntu/upload/01-01文旅融合为什么是时代选择：从看风景到体验生活.md'), 
'文旅融合是时代选择，从看风景到体验生活的转变。', '花芽计划', 1, NOW(), NOW()
WHERE NOT EXISTS (SELECT 1 FROM articles WHERE slug = 'cultural-tourism-fusion-01-01');

-- Article 6: 文化自信如何改变文旅消费
INSERT INTO articles (title, slug, category, content, excerpt, author, isFeatured, createdAt, updatedAt) 
SELECT '文化自信如何改变文旅消费：游客开始为身份认同买单', 'cultural-confidence-tourism-01-02', '获客引流', 
LOAD_FILE('/home/ubuntu/upload/01-02文化自信如何改变文旅消费：游客开始为身份认同买单.md'), 
'游客开始为身份认同买单，文化自信改变消费行为。', '花芽计划', 0, NOW(), NOW()
WHERE NOT EXISTS (SELECT 1 FROM articles WHERE slug = 'cultural-confidence-tourism-01-02');

-- Article 7: 创始人时代来了
INSERT INTO articles (title, slug, category, content, excerpt, author, isFeatured, createdAt, updatedAt) 
SELECT '创始人时代来了：价值观如何成为文旅第一生产资料', 'founder-era-cultural-tourism-02-01', '运营提效', 
LOAD_FILE('/home/ubuntu/upload/02-01创始人时代来了：价值观如何成为文旅第一生产资料.md'), 
'创始人时代，价值观成为文旅的第一生产资料。', '花芽计划', 0, NOW(), NOW()
WHERE NOT EXISTS (SELECT 1 FROM articles WHERE slug = 'founder-era-cultural-tourism-02-01');

-- Article 8: 旅行内容机构崛起
INSERT INTO articles (title, slug, category, content, excerpt, author, isFeatured, createdAt, updatedAt) 
SELECT '旅行内容机构崛起：研学、旅拍和达人如何重写连接方式', 'travel-content-institutions-02-02', '运营提效', 
LOAD_FILE('/home/ubuntu/upload/02-02旅行内容机构崛起：研学、旅拍和达人如何重写连接方式.md'), 
'研学、旅拍和达人重写了旅行的连接方式。', '花芽计划', 0, NOW(), NOW()
WHERE NOT EXISTS (SELECT 1 FROM articles WHERE slug = 'travel-content-institutions-02-02');

-- Article 9: 三个内容型文旅案例
INSERT INTO articles (title, slug, category, content, excerpt, author, isFeatured, createdAt, updatedAt) 
SELECT '三个内容型文旅案例：陶溪川、扬州三湾、十里芳菲怎么做内容', 'content-tourism-cases-02-03', '运营提效', 
LOAD_FILE('/home/ubuntu/upload/02-03三个内容型文旅案例：陶溪川、扬州三湾、十里芳菲怎么做内容.md'), 
'陶溪川、扬州三湾、十里芳菲的内容运营案例。', '花芽计划', 0, NOW(), NOW()
WHERE NOT EXISTS (SELECT 1 FROM articles WHERE slug = 'content-tourism-cases-02-03');

-- Article 10: 开卷内容影响力
INSERT INTO articles (title, slug, category, content, excerpt, author, isFeatured, createdAt, updatedAt) 
SELECT '开卷内容影响力：内容为什么决定文旅项目流量和赚钱能力', 'content-influence-tourism-02-04', '运营提效', 
LOAD_FILE('/home/ubuntu/upload/02-04开卷内容影响力：内容为什么决定文旅项目流量和赚钱能力.md'), 
'内容影响力决定了文旅项目的流量和赚钱能力。', '花芽计划', 0, NOW(), NOW()
WHERE NOT EXISTS (SELECT 1 FROM articles WHERE slug = 'content-influence-tourism-02-04');

-- Article 11: 文旅行业为什么越来越重视内容
INSERT INTO articles (title, slug, category, content, excerpt, author, isFeatured, createdAt, updatedAt) 
SELECT '文旅行业为什么越来越重视内容：行业共识正在形成', 'industry-consensus-content-03-01', '获客引流', 
LOAD_FILE('/home/ubuntu/upload/03-01文旅行业为什么越来越重视内容：行业共识正在形成.md'), 
'文旅行业正在形成内容重视的共识。', '花芽计划', 0, NOW(), NOW()
WHERE NOT EXISTS (SELECT 1 FROM articles WHERE slug = 'industry-consensus-content-03-01');
