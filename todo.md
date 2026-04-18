# 花芽计划 (Flower Bud Plan) - Development TODO

## Phase 1: Database & Schema
- [x] Design and create database schema (articles, activities, co-creators, users, bookmarks, history, applications)
- [x] Generate and apply Drizzle migrations
- [ ] Create seed data for demo content

## Phase 2: Core UI & Layout
- [x] Set up mobile-first responsive layout with Tailwind
- [x] Implement bottom navigation with 4 tabs (学习, 活动, 共创者, 我的)
- [x] Configure green brand theme (#7a9a65) and color palette
- [x] Create reusable layout components and navigation structure
- [ ] Implement auth modal for login/logout

## Phase 3: Learning Tab
- [ ] Featured curated content section with article/case study cards
- [ ] Serialized book reading entry with chapter list
- [ ] Article category tabs (获客引流, 运营提效, 踩坑避雷, 项目策划, 政策补贴)
- [ ] Latest updates timeline feed
- [ ] Create tRPC procedures for fetching learning content

## Phase 4: Activities Tab
- [ ] Upcoming event banner with registration count and sign-up button
- [ ] Past event replay cards with video thumbnail and duration
- [ ] Future event preview list
- [ ] Create tRPC procedures for activities management

## Phase 5: Co-creators Tab
- [ ] Co-creator story wall with industry filter chips
- [ ] Co-creator cards with project photo, avatar, tagline, and topic chips
- [ ] Co-creator detail page with full story and linked content
- [ ] "Apply to join" entry button
- [ ] Create tRPC procedures for co-creator data

## Phase 6: Personal Center Tab
- [ ] Login/logout states with user avatar and nickname
- [ ] Stats bar showing content, salons, co-creators, and members counts
- [ ] Menu items: 收藏, 浏览历史, 我的报名, 关于花芽计划, 意见反馈
- [ ] About page with team info and case studies
- [ ] Feedback form implementation

## Phase 7: Content Detail Pages
- [ ] Article detail page with title, author, date, body, and related content
- [ ] Video replay detail page with player and transcript
- [ ] Co-creator story detail page with photos and linked content
- [ ] Bookmark and share buttons on all detail pages

## Phase 8: Bookmarks & History
- [ ] Implement bookmark functionality (add/remove with auth check)
- [ ] Implement browsing history tracking for logged-in users
- [ ] Create "My Bookmarks" page in Personal Center
- [ ] Create "Browse History" page in Personal Center
- [ ] Create tRPC procedures for bookmark and history management

## Phase 9: Admin CMS Panel
- [ ] Protected admin panel route with role-based access control
- [ ] Article management: create, edit, delete, list
- [ ] Activity management: create, edit, delete, list
- [ ] Co-creator management: create, edit, delete, list, approve applications
- [ ] Content preview and publish workflow
- [ ] Create tRPC admin procedures

## Phase 10: Co-creator Application
- [ ] Application form with qualification proof upload (screenshot)
- [ ] File upload to S3 storage
- [ ] Application submission with owner notification
- [ ] Application status tracking in Personal Center
- [ ] Admin approval workflow in CMS

## Phase 11: Testing & Optimization
- [ ] Write vitest unit tests for key procedures
- [ ] Test mobile responsiveness across devices
- [ ] Test auth flows and permission checks
- [ ] Performance optimization and loading states
- [ ] Error handling and edge cases

## Phase 12: Delivery
- [ ] Final QA and bug fixes
- [ ] Create checkpoint
- [ ] Deliver to user with documentation
