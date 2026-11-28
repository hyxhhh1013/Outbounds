import { Card } from '@/types';

export { type Card } from '@/types';

export const MOCK_CARDS: Card[] = [
  // ==================== 极客宇宙 (HACKER · 5) ====================
  {
    id: 'h-1',
    type: 'knowledge',
    universeId: 'hacker',
    title: '神经网络的「潜意识」：LLM 幻觉的几何解释',
    preview:
      '为什么 AI 会一本正经地胡说八道？这并非 bug，而是高维概率流形上的必然坍缩。这份笔记从 Attention 能量谷拆解幻觉的数学边界，并给出三种 RAG 抑幻工程策略。',
    content:
      '通过对 Transformer 隐空间投影的实测，我们发现当检索上下文稀疏时，Attention Head 会自动向预训练语料的高频吸引子坍缩，表现为逻辑自洽但事实偏移的「语义补全」。实操方案：\n1. 引入双阈值引用校验（Citation Faithfulness Gate），把无依据断言拦截率提升至 91%。\n2. 使用对比解码（DoLa）强化深层语义头与浅层事实头的分布差异。\n3. 在 Agent 工具调用链路中强制输出结构化证据锚点，可将长文档 RAG 幻觉率压低 40%。',
    author: 'Zero_Entropy',
    price: 19.9,
    image:
      'https://images.unsplash.com/photo-1639322537228-f710d846310a?q=80&w=1600&auto=format&fit=crop',
  },
  {
    id: 'h-2',
    type: 'trade',
    universeId: 'hacker',
    title: '自定义 40% 分体式机械键盘「界外版」',
    preview:
      '全手工焊接，阳极氧化铝合金 CNC 外壳，搭载线性磁轴与 ZMK 蓝牙双模固件。为纯粹极简主义者与 Vim 重度用户打造的腕部零负担输入终端。',
    content:
      '支持 QMK/VIA/ZMK 全键位 6 层自定义，左右手独立 15° 帐篷倾角支架，内置低功耗墨水屏显示当前图层与电量。附带全套 PBT 侧刻键帽与编织航空插头线。转手原因：最近刚沉迷自制单手和弦输入器。',
    author: 'Vim_God',
    price: 1299,
    image:
      'https://images.unsplash.com/photo-1595225476474-87563907a212?q=80&w=1600&auto=format&fit=crop',
  },
  {
    id: 'h-3',
    type: 'knowledge',
    universeId: 'hacker',
    title: '用 Rust + WebGPU 在浏览器里跑 60 FPS 流体模拟',
    preview:
      '不需要昂贵的桌面工作站，用 Compute Shader 把百万级粒子与 Navier-Stokes 方程直接搬进浏览器标签页。附完整 WGSL 着色器管线与零拷贝内存布局心得。',
    content:
      'WebGPU 的到来让浏览器第一次具备接近原生 Vulkan/Metal 的并行计算能力。核心踩坑总结：\n1. 使用 Ping-Pong Storage Buffer 避免每帧 CPU-GPU 回传，将单帧计算压进 3.2ms。\n2. 通过 Rust wasm-bindgen + SharedArrayBuffer 处理交互鼠标力场输入，彻底告别 GC 抖动。\n3. 特别适合艺术装置与数字视觉创作者直接部署在网页端作为互动展品。',
    author: 'Shader_Nomad',
    price: 24,
    image:
      'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1600&auto=format&fit=crop',
  },
  {
    id: 'h-4',
    type: 'social',
    universeId: 'hacker',
    title: '周末 48 小时「反算法」开源黑客松招募跨界队友',
    preview:
      '我们想做一个专门把技术论文翻译成漫画分镜的开源工具。后端和 Agent 已就位，急缺 1 位视觉设计师或二次元画师一起定义视觉语言。',
    content:
      '不是商业外包，也没有 KPI，目标是在 48 小时内做出一个能在 GitHub 开源、让普通人也能看懂前沿 AI 论文的交互实验品。线上 Discord/腾讯会议同步协作，周日晚 20:00 Demo Day，所有贡献者署名 MIT 协议仓库。',
    author: 'Kernel_Momo',
    price: null,
    image:
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1600&auto=format&fit=crop',
  },
  {
    id: 'h-5',
    type: 'knowledge',
    universeId: 'hacker',
    title: 'Local-First 架构手记：为什么你的知识库不该被云端绑架',
    preview:
      'CRDT 冲突消解 + SQLite WASM + 端到端加密。拆解如何打造断网也能毫秒响应、多端无感同步、数据 100% 属于个人硬盘的下一代本地优先应用。',
    content:
      '传统 SaaS 把用户的笔记和创作锁在中心化数据库里，一旦停服就会蒸发。Local-First 的核心原则：\n1. 本地 SQLite / IndexedDB 作为唯一真相源（Source of Truth），UI 零加载转圈。\n2. 同步层采用 Yjs / Automerge CRDT 增量日志，弱网离线编辑合并零冲突。\n3. 服务端仅作为加密中继节点，无法窥探明文内容。',
    author: 'Sync_Architect',
    price: 18,
    image:
      'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=1600&auto=format&fit=crop',
  },

  // ==================== 艺术宇宙 (ART · 5) ====================
  {
    id: 'a-1',
    type: 'knowledge',
    universeId: 'art',
    title: '数字时代的「废土美学」：消失的工业记忆',
    preview:
      '从底特律的废弃汽车厂到东北老工业基地的寂静。当钢铁被铁锈与青苔吞噬，我们拍下的不只是衰败，而是时间在巨物表面雕刻出的纯粹纹理。',
    content:
      '本画集记录了过去 10 年在全球 50 个废弃工业空间的大画幅胶片与数码采样。内含 12 组完整 Lightroom 胶片青灰调色预设、阴天散射光布光思路，以及关于「工业巨物与孤独尺度感」的策展随笔。',
    author: 'Dust_Walker',
    price: 29.9,
    image:
      'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=1600&auto=format&fit=crop',
  },
  {
    id: 'a-2',
    type: 'social',
    universeId: 'art',
    title: '寻找 10 位「界外」共创者：城市光影重构计划',
    preview:
      '我正在策划一场基于空间投影与 WebAR 的城市夜间沉浸艺术展。无论你是写 Shader 的程序员、声音设计师还是建筑系学生，都欢迎把你的感知叠进这座城市。',
    content:
      '我们的目标是打破美术馆白盒子的物理边界，让光影装置在老街巷口、废弃天台与夜色雨洼里自然生长。计划下月开展首期线下踩点与原型联调，入选共创者将共同署名巡展目录。',
    author: 'Lumiere_Studio',
    price: null,
    image:
      'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=1600&auto=format&fit=crop',
  },
  {
    id: 'a-3',
    type: 'knowledge',
    universeId: 'art',
    title: '留白的重力：如何用极简构图制造屏息般的视觉张力',
    preview:
      '为什么 80% 空白的画布反而比塞满元素的海报更抓人？从宋代山水画的「计白当黑」到瑞士国际主义网格，拆解视觉呼吸感背后的黄金比例与情绪锚点。',
    content:
      '留白不是「没画完」，而是把观众的想象力请进画框的邀请函。三大可复用原则：\n1. 非对称重心法则：把核心主体放在视觉三分线的边缘张力点，让大面积留白产生倾斜的心理重力。\n2. 材质微噪点：纯白与纯黑容易显得廉价，加入 3% 纸张纤维或胶片颗粒能瞬间唤醒触觉温度。\n3. 字体即雕塑：用极细衬线体与粗黑无衬线体的体量对撞，替代多余的装饰边框。',
    author: 'Kengo_Void',
    price: 22,
    image:
      'https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=1600&auto=format&fit=crop',
  },
  {
    id: 'a-4',
    type: 'trade',
    universeId: 'art',
    title: '独立 Risograph 孔版印刷画册《雾中几何》签名首版',
    preview:
      '使用大豆油墨双色套印（荧光珊瑚红 + 群青蓝），每本因手工套准微差都独一无二。限量印制 120 册，手工裸脊线装，可 180° 完全平摊翻阅。',
    content:
      '纸张选用 150g 日本竹尾特种艺术纸，内含 36 幅关于城市雾气、混凝土阶梯与黄昏窗影的几何版画，并附带一枚独立编号藏书票。适合设计师、插画师或纸质书收藏同好结缘。',
    author: 'Riso_Press_09',
    price: 168,
    image:
      'https://images.unsplash.com/photo-1544967082-d9d25d867d66?q=80&w=1600&auto=format&fit=crop',
  },
  {
    id: 'a-5',
    type: 'knowledge',
    universeId: 'art',
    title: '声音雕塑入门：把凌晨三点的地铁风声变成环境音乐',
    preview:
      '田野录音（Field Recording）不是拍纪录片的专利。用一支千元级便携录音笔和粒子合成器，把城市底噪、雨滴敲铁皮与电梯蜂鸣重新编织成冥想声景。',
    content:
      '完整工作流分享：\n1. 采声技巧：避开人声频段（300Hz-3kHz），多贴近金属栏杆、玻璃幕墙录制共振低频。\n2. 粒子拉伸（Granular Synthesis）：将 2 秒的列车进站呼啸拉长 16 倍，瞬间化作深海鲸鸣般的温暖铺底（Pad）。\n3. 空间混响：用卷积混响模拟教堂或隧道声场，赋予电子音乐真实的空气感。',
    author: 'Echo_Foley',
    price: 16,
    image:
      'https://images.unsplash.com/photo-1511379938547-c1f69419868d?q=80&w=1600&auto=format&fit=crop',
  },

  // ==================== 二次元宇宙 (ACG · 5) ====================
  {
    id: 'c-1',
    type: 'trade',
    universeId: 'acg',
    title: '全球限量 99 尊：1/4 比例「零号机」手工旧化原型雕像',
    preview:
      '这是最初的机甲浪漫。纯手工多层阴影喷涂，细节精确到装甲缝隙的战损划痕与液压管油渍。附赠原型师亲签线稿复刻与防尘亚克力展箱。',
    content:
      '购于 Wonder Festival 现场限定抽选，成色 99 新，长期恒湿避光展柜保存。附完整原厂牛皮纸箱与独立编号铭牌。希望能交到一位真正爱惜机甲涂装工艺的契约者手中。',
    author: 'Eva_Lover',
    price: 8888,
    image:
      'https://images.unsplash.com/photo-1559535332-db9971090158?q=80&w=1600&auto=format&fit=crop',
  },
  {
    id: 'c-2',
    type: 'knowledge',
    universeId: 'acg',
    title: '2D 动画分镜进阶：如何用三秒镜头让人瞬间起鸡皮疙瘩',
    preview:
      '为什么有的打戏让你热血沸腾，有的静帧让你泪流满面？秘诀往往不在画功精细度，而在于视线引导、景别落差与「留白半拍」的剪辑呼吸。',
    content:
      '从《新世纪福音战士》《排球少年》到《葬送的芙莉莲》，逐帧拆解 10 个封神演出桥段：\n1. 极端静默后的爆发：在必杀或告白前插入 12 帧环境空镜，拉满情绪势能。\n2. 轴线破格与鱼眼透视：打破常规 180° 规则制造失重与眩晕冲击。\n3. 附带 5 套可直接套用的 16:9 分镜草图模板与透视参考线。',
    author: 'Storyboard_Master',
    price: 15.5,
    image:
      'https://images.unsplash.com/photo-1618331835717-801e976710b2?q=80&w=1600&auto=format&fit=crop',
  },
  {
    id: 'c-3',
    type: 'knowledge',
    universeId: 'acg',
    title: '赛璐璐厚涂光影课：如何画出「新海诚式」穿透云层的体积光',
    preview:
      '告别灰蒙蒙的画面！拆解日系剧场版背景美术的冷暖补色逻辑——为什么阴影里藏一点群青紫、高光边缘压一道橘红辉光，画面就会立刻「发亮」？',
    content:
      '核心配色与图层公式：\n1. 环境光决定阴影色相：晴空下阴影绝不用纯黑，而是混合天空蓝与低饱和紫，保留通透空气感。\n2. 次表面散射（SSS）红边：在明暗交界线叠加 15% 饱和度的暖橘细边，人物皮肤与云朵瞬间活起来。\n3. 氛围透视：远景降低对比度并向天空主色靠拢，附 CSP / Procreate 笔刷参数清单。',
    author: 'Sky_Atelier',
    price: 19,
    image:
      'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=1600&auto=format&fit=crop',
  },
  {
    id: 'c-4',
    type: 'social',
    universeId: 'acg',
    title: '独立视觉小说《星轨尽头的便利店》跨界同人企划招募',
    preview:
      '讲述凌晨四点只接待「跨宇宙迷路旅人」的赛博霓虹便利店故事。已有 3 万字剧本与 6 张主角立绘，想找 1 位配乐师与 1 位懂前端/Ren’Py 的极客搭档！',
    content:
      '游戏定位为 2 小时精致短篇免费开源视觉小说，计划投稿今年 IndieGame 独立游戏节与 CP 漫展无料派发。氛围参考《VA-11 Hall-A》+《深夜食堂》，欢迎极客与艺术圈朋友跨次元联动！',
    author: 'Pixel_Kissa',
    price: null,
    image:
      'https://images.unsplash.com/photo-1519608487953-e999c86e7455?q=80&w=1600&auto=format&fit=crop',
  },
  {
    id: 'c-5',
    type: 'knowledge',
    universeId: 'acg',
    title: '圣地巡礼摄影指南：如何把现实街角拍出「二次元剧场版」质感',
    preview:
      '镰仓高校前、新宿天桥、老式电车铁道口……同一处风景为什么别人拍出来像剧照？揭秘焦段压缩、黄金蓝调时刻与人物剪影站位的实战秘籍。',
    content:
      '圣地巡礼四大心法：\n1. 优先使用 50mm-85mm 中长焦压缩电线杆、信号灯与远景建筑的空间层次，最接近动画原画透视。\n2. 抓住日落后 18 分钟的「蓝调时刻」，天空深蓝与便利店暖黄灯光形成天然动漫冷暖对比。\n3. 尽量保持机位与胸口平齐并留出大片天空，给记忆留出想象的画幅。',
    author: 'Kamakura_Film',
    price: 14,
    image:
      'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=1600&auto=format&fit=crop',
  },
];
