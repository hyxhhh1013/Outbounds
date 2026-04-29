import 'dotenv/config';
import { PrismaClient } from '@prisma/client';
import { MOCK_CARDS } from '../src/constants/mockData';
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3';

const adapter = new PrismaBetterSqlite3({ url: 'dev.db' });
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('Start seeding...');
  
  // Clear existing records
  await prisma.card.deleteMany();
  await prisma.chat.deleteMany();
  await prisma.notification.deleteMany();
  
  // Seed Cards
  for (const card of MOCK_CARDS) {
    await prisma.card.create({
      data: {
        id: card.id,
        type: card.type,
        universeId: card.universeId,
        title: card.title,
        preview: card.preview,
        content: card.content || '',
        author: card.author,
        price: card.price || null,
        image: card.image || null,
      },
    });
  }

  // Seed Chats & Messages - Narrative Driven
  await prisma.chat.create({
    data: {
      name: 'Zero_Entropy',
      avatar: 'Z',
      online: true,
      lastMsg: '那篇关于幻觉的文章太棒了，有兴趣合作吗？',
      time: '2m',
      messages: {
        create: [
          { text: '你好，我是 Outbounds 的早期用户。', sender: 'user' },
          { text: '你好！欢迎来到黑客宇宙。', sender: 'other' },
          { text: '那篇关于幻觉的文章太棒了，有兴趣合作吗？', sender: 'other' },
        ]
      }
    }
  });

  await prisma.chat.create({
    data: {
      name: 'Vim_God',
      avatar: 'V',
      online: true,
      lastMsg: '分体键盘的手感确实需要适应一段时间。',
      time: '15m',
      messages: {
        create: [
          { text: '请问这个 40% 键盘适合写代码吗？', sender: 'user' },
          { text: '非常适合，尤其是配合自定义层级逻辑。', sender: 'other' },
          { text: '分体键盘的手感确实需要适应一段时间。', sender: 'other' },
        ]
      }
    }
  });

  await prisma.chat.create({
    data: {
      name: 'Dust_Walker',
      avatar: 'D',
      online: false,
      lastMsg: '底特律那个工厂的具体位置我可以发你。',
      time: '45m',
      messages: {
        create: [
          { text: '你的摄影集太震撼了。', sender: 'user' },
          { text: '谢谢，那是花了三年时间跑遍全球废墟的结果。', sender: 'other' },
          { text: '底特律那个工厂的具体位置我可以发你。', sender: 'other' },
        ]
      }
    }
  });

  await prisma.chat.create({
    data: {
      name: 'Lumiere_Studio',
      avatar: 'L',
      online: true,
      lastMsg: '我们正在讨论 AR 艺术展的场地细节。',
      time: '1h',
      messages: {
        create: [
          { text: '看到你的光影重构计划了，非常震撼。', sender: 'user' },
          { text: '谢谢关注！我们正在讨论 AR 艺术展的场地细节。', sender: 'other' },
          { text: '下周在 798 有个线下沙龙，要来参加吗？', sender: 'other' },
        ]
      }
    }
  });

  await prisma.chat.create({
    data: {
      name: 'Eva_Lover',
      avatar: 'E',
      online: false,
      lastMsg: '零号机雕像还有货吗？',
      time: '3h',
      messages: {
        create: [
          { text: '你好，请问雕像还在吗？', sender: 'user' },
          { text: '在的，已经有很多契约者在询问了。', sender: 'other' },
          { text: '你可以先看下详情页的细节图。', sender: 'other' },
        ]
      }
    }
  });

  await prisma.chat.create({
    data: {
      name: 'Storyboard_Master',
      avatar: 'S',
      online: true,
      lastMsg: '分镜模板已经更新到你的资源库了。',
      time: '5h',
      messages: {
        create: [
          { text: '老师，分镜的节奏感总是抓不住。', sender: 'user' },
          { text: '多看经典作品，尝试一帧帧拉片。', sender: 'other' },
          { text: '分镜模板已经更新到你的资源库了。', sender: 'other' },
        ]
      }
    }
  });

  // Seed Notifications - Social Proof & Progression
  await prisma.notification.createMany({
    data: [
      { type: 'system', text: '欢迎来到「界外」！你已获得首批创始成员勋章。', time: '刚刚', color: 'text-purple-400' },
      { type: 'like', text: 'Zero_Entropy 赞了你的神经网络笔记', time: '5m', color: 'text-pink-400' },
      { type: 'comment', text: 'Lumiere_Studio 邀请你加入「光影重构」共创组', time: '12m', color: 'text-blue-400' },
      { type: 'system', text: '你在「黑客宇宙」的贡献值已达到 Lv.2！', time: '1h', color: 'text-green-400' },
      { type: 'like', text: '12 位契约者赞了你的零号机分享', time: '2h', color: 'text-pink-400' },
    ]
  });
  
  console.log('Seeding finished.');
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
