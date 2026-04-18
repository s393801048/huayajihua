import fs from 'fs';
import path from 'path';
import { drizzle } from 'drizzle-orm/mysql2';
import mysql from 'mysql2/promise';
import { articles } from '../drizzle/schema.ts';

const DATABASE_URL = process.env.DATABASE_URL;

if (!DATABASE_URL) {
  console.error('DATABASE_URL is not set');
  process.exit(1);
}

async function insertArticles() {
  const connection = await mysql.createConnection(DATABASE_URL);
  const db = drizzle(connection);

  // Read the 4 new article files
  const articlesData = [
    {
      title: '合伙创业，先把股权写清楚',
      category: '创业指南',
      content: `# 合伙创业，先把股权写清楚

这篇写给准备合伙创业的人。

尤其是准备和朋友、熟人、前辈、兄弟一起创业的人。

很多年轻人第一次创业，最容易相信一句话：

"大家都是自己人。"

我以前也信。

后来才明白，创业里很多麻烦，往往就从这句话开始。

大家靠感情上桌，最后却要用商业规则结账。可真正到结账那一天，才发现股权没写清楚，钱没说清楚，分工没说清楚，退出也没说清楚。

那时候再讲情义，就很难了。

## 01｜先讲一个故事

我有个朋友，叫小林。

几年前，他加入了一个乡村项目。项目最早是老周发起的，老周有想法，有资源，也很会讲愿景。

他跟小林说，大家一起干，都是合伙人，以后肯定不会亏待你。

后来项目中途又加入了一个人，叫阿诚。

阿诚投了钱，也投了很多精力。客观说，没有阿诚，这个项目很难撑到后来。

所以小林一直很感激他们。

可几年以后，小林回头一看，发现自己很尴尬。

钱，他垫了不少。

活，他干了很多。

责任，他背了很多。

情绪，他也接了很多。

可股权没有一开始落到纸面上，工资没有明确约定，借款和投资没有分清，谁负责什么也没有讲明白。

项目看起来还活着。

但小林自己，慢慢被这段关系耗干了。

## 02｜股权先落纸面

合伙创业第一天，别急着谈梦想。

先谈股权。

谁占多少股？

股权对应多少钱？

股权对应全职投入，还是资源投入？

中途退出，股权怎么处理？

项目没做起来时，大家都觉得无所谓。

项目真做起来以后，每个人都会觉得自己贡献很大。

投钱的人觉得自己风险最大。

跑现场的人觉得自己最辛苦。

找资源的人觉得项目靠他起盘。

这些话可能都对。

但如果一开始没有写清楚，后面就会变成一堆情绪账。

所以第一条建议：

别用"以后不会亏待你"代替股权协议。

真正有执行力的，是协议、章程、转账记录、工商变更。

## 03｜投资、借款、垫资必须分清

很多创业关系崩掉，问题出在钱的性质没有定义。

你拿出 10 万。

这 10 万到底算什么？

投资？

借款？

临时垫资？

还是帮兄弟扛一下？

这几个东西完全不同。

投资，对应股权，亏了可能要认。

借款，要明确谁借、谁还、什么时候还。

垫资，要有报销规则和确认流程。

年轻创业者尤其要注意：

不要轻易替项目背贷款。

不要轻易用个人信用给团队兜底。

不要把家庭的钱、个人的钱、项目的钱混在一起。

## 04｜分工要写到人头上

很多团队一开始都说：

"大家一起干。"

听起来很好，落到现实里经常变成：

能干的人一直干。

会说的人一直说。

强势的人一直拍板。

好说话的人一直背锅。

所以，分工一定要写清楚。

谁负责产品？

谁负责销售？

谁负责财务？

谁负责现场？

谁负责内容获客？

谁有最终决策权？

多少钱以内可以单独决定？

多少钱以上必须共同确认？

一个小团队没有制度缓冲，矛盾会直接打到人身上。

## 05｜工作和生活要切开

熟人创业有一个很大的坑：

大家太熟了。

太熟以后，工作问题很容易变成感情问题。

你不同意我的方案，就像在否定我这个人。

你没有及时回复，就像不重视我。

你不站在我这边，就像背叛我。

一旦情绪进入公司治理，很多事情都会失真。

工作时间谈工作。

生活时间谈生活。

商业问题回到协议。

情绪问题回到个人关系。

不要把公司会议开成情感审判。

也不要让某一个合伙人长期扮演心理咨询师。

## 06｜退出机制要提前写

很多人不愿意谈退出，觉得晦气。

项目还没开始，怎么就谈散伙？

但越是关系好的时候，越要谈退出。

关系好的时候，大家还能理性。

等真的闹翻，再谈退出，基本只剩情绪。

退出机制至少要写清楚：

有人中途不干了，股权怎么处理？

有人只投钱不干活，股权怎么算？

有人长期不履职，能不能回购股权？

项目亏损，债务怎么承担？

项目赚钱，利润怎么分？

品牌、账号、客户、素材归谁？

合伙人严重冲突，怎么决策，怎么止损？

## 07｜开干前，先问这 10 个问题

第一，股权比例是多少？有没有书面协议？

第二，股权对应出资、资源、工作量，还是全职投入？

第三，每个人投的钱，是投资、借款，还是垫资？

第四，公司账户和个人账户有没有分开？

第五，每个人的岗位、职责、交付物是什么？

第六，谁有最终决策权？哪些事项必须共同确认？

第七，工资、分红、报销、借款怎么处理？

第八，如果有人退出，股权、债务、资产怎么结算？

第九，品牌、账号、客户、内容素材归谁？

第十，合伙人发生严重冲突，谁来裁决，怎么止损？

这 10 个问题，如果现在一个都说不清楚，就先别急着开干。

你们还没准备好一起赚钱。

更没准备好一起亏钱。

## 08｜最后说一句

如果你准备合伙创业，我给你一句很朴素的建议：

先小人，后君子。

一开始把丑话讲完，把规则写完，把钱算清楚，把退出机制定好。

后面大家反而更容易做朋友。

最怕的是，一开始全靠热血、情义、信任、愿景往前冲。

几年以后，钱没赚到，账算不清，人也撕裂了。

那才是真的亏。

如果你要开始合伙创业，请先把股权落到纸面上。

把商业归商业。

把恩义归恩义。

把工作归工作。

把生活归生活。

这样你们才有可能走得更久。`,
      readCount: 0,
      slug: 'partnership-equity-clarity',
    },
    {
      title: '2026年还想开村咖的，劝你务必看看这篇文章！',
      category: '项目案例',
      content: fs.readFileSync('/home/ubuntu/upload/pasted_content.txt', 'utf-8'),
      readCount: 0,
      slug: 'village-coffee-2026',
    },
    {
      title: '返乡创业千万别做农文旅',
      category: '创业警示',
      content: fs.readFileSync('/home/ubuntu/upload/pasted_content_2.txt', 'utf-8'),
      readCount: 0,
      slug: 'rural-agri-tourism-warning',
    },
    {
      title: '你可以做农文旅，但不能只做农文旅，它不是产业，它只是产业放大器',
      category: '项目规划',
      content: fs.readFileSync('/home/ubuntu/upload/pasted_content_3.txt', 'utf-8'),
      readCount: 0,
      slug: 'agri-tourism-amplifier',
    },
  ];

  try {
    for (const article of articlesData) {
      await db.insert(articles).values({
        title: article.title,
        category: article.category,
        content: article.content,
        readCount: article.readCount,
        slug: article.slug,
        createdAt: new Date(),
        updatedAt: new Date(),
      });
      console.log(`✅ Inserted: ${article.title}`);
    }
    console.log('\n✅ All 4 articles inserted successfully!');
  } catch (error) {
    console.error('Error inserting articles:', error);
    process.exit(1);
  } finally {
    await connection.end();
  }
}

insertArticles();
