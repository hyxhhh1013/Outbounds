import { Card } from '@/types';
import { UniverseType } from './themes';

export { type Card } from '@/types';

export const MOCK_CARDS: Card[] = [
  {
    id: 'h-1',
    type: 'knowledge',
    universeId: 'hacker',
    title: '神经网络的"潜意识"：LLM 幻觉的数学解释',
    preview: '为什么 AI 会一本正经地胡说八道？这并非 bug，而是概率空间的必然坍缩。在这份笔记中，我将从高维几何的角度拆解 LLM 的决策边界...',
    content: '通过对 Transformer 结构的深入研究，我们发现 Attention 机制在处理稀疏语义时，会倾向于在权重矩阵中寻找"能量最低"的路径，这往往导致了幻觉的产生。本研究提供了三种抑制策略，可将 RAG 准确率提升 40%...',
    author: 'Zero_Entropy',
    price: 19.9,
    image: 'https://images.unsplash.com/photo-1639322537228-f710d846310a?q=80&w=2039&auto=format&fit=crop',
  },
  {
    id: 'h-2',
    type: 'trade',
    universeId: 'hacker',
    title: '自定义 40% 分体式机械键盘「界外版」',
    preview: '全手工焊接，铝合金 CNC 外壳，搭载最新的线性磁轴。这是为纯粹的极简主义者准备的输入工具...',
    content: '支持 QMK/VIA 改键，底座带有可编程 RGB 灯带。包含全套侧刻透光键帽。之所以转手，是因为我已经进化到了脑机接口实验阶段（开个玩笑）。',
    author: 'Vim_God',
    price: 1299,
    image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?q=80&w=2071&auto=format&fit=crop',
  },

  {
    id: 'a-1',
    type: 'knowledge',
    universeId: 'art',
    title: '数字时代的"废土美学"：消失的工业记忆',
    preview: '从底特律的废弃工厂到切尔诺贝利的寂静。当钢铁被铁锈吞噬，我们看到的不仅是毁灭，还有时间最纯粹的纹理...',
    content: '本画集记录了过去 10 年在全球 50 个废弃工业区的摄影采样。包含了详细的后期调色预设（Lightroom）以及关于环境氛围构图的深度解析。',
    author: 'Dust_Walker',
    price: 29.9,
    image: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=2072&auto=format&fit=crop',
  },
  {
    id: 'a-2',
    type: 'social',
    universeId: 'art',
    title: '寻找 10 位"界外"共创者：光影重构计划',
    preview: '我正在策划一场基于 AR 技术的沉浸式艺术展。如果你对数字交互、光影装置或空间声场有独特见解，请加入我...',
    content: '我们的目标是打破物理屏幕的边界，让艺术在街道、公园和废墟中自然生长。入选者将共同拥有该项目的链上收益权。',
    author: 'Lumiere_Studio',
    price: null,
    image: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2070&auto=format&fit=crop',
  },

  {
    id: 'c-1',
    type: 'trade',
    universeId: 'acg',
    title: '全球限量 99 尊：1/4 比例「零号机」原型雕像',
    preview: '这是最初的梦想。纯手工涂装，细节精确到装甲缝隙的磨损。附赠创作者签名的原画手稿...',
    content: '因搬家原因急售，希望为它找一个真正懂它的契约者。成色极好，从未出柜。',
    author: 'Eva_Lover',
    price: 8888,
    image: 'https://images.unsplash.com/photo-1559535332-db9971090158?q=80&w=1974&auto=format&fit=crop',
  },
  {
    id: 'c-2',
    type: 'knowledge',
    universeId: 'acg',
    title: '2D 动画分镜进阶：如何用镜头讲故事',
    preview: '为什么有的画面让你热血沸腾，有的让你泪流满面？秘诀不在于画功，而在于镜头语言的节奏控制...',
    content: '从《新世纪福音战士》到《排球少年》，深度拆解 10 个经典分镜案例。附带 5 套实用的分镜模板和透视参考图。',
    author: 'Storyboard_Master',
    price: 15.5,
    image: 'https://images.unsplash.com/photo-1618331835717-801e976710b2?q=80&w=1935&auto=format&fit=crop',
  },
];
