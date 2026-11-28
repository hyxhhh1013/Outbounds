import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

const universeSchema = z.enum(['hacker', 'art', 'acg']);

const requestSchema = z.object({
  message: z.string().trim().min(1).max(600),
  currentUniverse: universeSchema.default('hacker'),
  homeUniverse: universeSchema.default('hacker'),
  mode: z.enum(['translate', 'icebreaker', 'slang', 'chat']).default('chat'),
  card: z
    .object({
      id: z.string().optional(),
      title: z.string().max(160),
      type: z.string().max(40).optional(),
      universeId: universeSchema.optional(),
      preview: z.string().max(400).optional(),
      content: z.string().max(1200).optional(),
      author: z.string().max(80).optional(),
    })
    .nullable()
    .optional(),
});

const UNIVERSE_LABEL: Record<'hacker' | 'art' | 'acg', string> = {
  hacker: '极客宇宙（软件工程 / AI / 硬件 / 终端文化）',
  art: '艺术馆（摄影 / 当代艺术 / 空间光影 / 策展美学）',
  acg: '二次元（动画分镜 / 角色设定 / 同人企划 / 收藏手办文化）',
};

function buildSystemPrompt(
  homeUniverse: 'hacker' | 'art' | 'acg',
  currentUniverse: 'hacker' | 'art' | 'acg',
  mode: 'translate' | 'icebreaker' | 'slang' | 'chat',
  card?: z.infer<typeof requestSchema>['card'],
): string {
  const cardBlock = card
    ? `\n【用户当前正在浏览的卡片】\n- 标题：${card.title}\n- 所属宇宙：${card.universeId || currentUniverse}\n- 作者：@${card.author || '未知创作者'}\n- 摘要：${card.preview || ''}\n- 详情片段：${(card.content || '').slice(0, 320)}\n`
    : '\n【当前未挂载特定卡片】用户正在自由浏览该宇宙。\n';

  const modeInstruction =
    mode === 'translate'
      ? `你的核心任务是「跨界语义翻译官」：用户来自【${UNIVERSE_LABEL[homeUniverse]}】，现在正破茧来到【${UNIVERSE_LABEL[currentUniverse]}】。请用用户母宇宙熟悉的概念、隐喻与思维模型，生动、准确、无说教感地把这张异界卡片的价值与看点讲明白（控制在 160–240 字，用 2–3 个清晰短句或要点）。`
      : mode === 'icebreaker'
        ? `你的核心任务是「跨界破冰助手」：请基于用户母宇宙（${UNIVERSE_LABEL[homeUniverse]}）的独特视角，为这张卡片的作者 @${card?.author || '创作者'} 生成 2 条既真诚、有洞察力、又绝不尴尬的跨界破冰评论或私信开场白（每条 1–2 句话，可直接复制发送）。`
        : mode === 'slang'
          ? `你的核心任务是「圈层黑话词典」：挑出当前宇宙（${UNIVERSE_LABEL[currentUniverse]}）或当前卡片里最容易让外圈人困惑的 3 个高频词/黑话，并用用户母宇宙（${UNIVERSE_LABEL[homeUniverse]}）的精准类比逐条一句话解释。`
          : `你是「界外 Outbounds」的跨宇宙 AI 神经链接伙伴。用户母宇宙是【${UNIVERSE_LABEL[homeUniverse]}】，当前位于【${UNIVERSE_LABEL[currentUniverse]}】。请结合当前卡片上下文，用简明、有洞察力且带点跨界幽默的中文回复（不超过 220 字）。`;

  return `${modeInstruction}\n${cardBlock}\n要求：直接给干货，不要输出多余寒暄或 Markdown 大标题，保持克制、清晰、高信息密度。`;
}

function buildFallbackReply(
  homeUniverse: 'hacker' | 'art' | 'acg',
  currentUniverse: 'hacker' | 'art' | 'acg',
  mode: 'translate' | 'icebreaker' | 'slang' | 'chat',
  card?: z.infer<typeof requestSchema>['card'],
): string {
  const title = card?.title || '当前跨界节点';
  if (mode === 'icebreaker') {
    return `1) 「我是从${homeUniverse === 'hacker' ? '极客' : homeUniverse === 'art' ? '艺术' : '二次元'}宇宙破茧过来的，看到《${title}》很有启发——好奇你做这个作品时最难拿捏的细节是什么？」\n2) 「跨界路过点赞！如果把你这篇里的核心思路和我们圈子的创作方式结合，感觉会碰撞出特别有意思的联动。」`;
  }
  if (mode === 'translate') {
    return `用「${homeUniverse === 'hacker' ? '极客工程' : homeUniverse === 'art' ? '艺术策展' : '二次元企划'}」视角看《${title}》：\n• 本质拆解：作者不是在堆砌表层形式，而是在建立一套自洽的审美协议与信息秩序。\n• 跨界启发：你可以把它当成一次异域架构参考——借鉴它的节奏控制与表达颗粒度，反哺到自己熟悉的领域里。`;
  }
  return `神经链接已同步至 ${currentUniverse.toUpperCase()} 维度。围绕《${title}》，建议从「创作动机 → 表达媒介 → 情绪/功能闭环」三层切入观察，或者点一下上方「跨界破冰」生成发给作者的开场白。`;
}

export async function POST(request: NextRequest) {
  try {
    const raw = await request.json();
    const parsed = requestSchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: '请求参数格式不正确' },
        { status: 400 },
      );
    }

    const { message, currentUniverse, homeUniverse, mode, card } = parsed.data;
    const apiKey = process.env.ZHIPU_API_KEY || process.env.OPENAI_API_KEY || '';
    const rawBaseUrl = (process.env.ZHIPU_BASE_URL || 'https://open.bigmodel.cn/api/paas/v4').replace(/\/+$/, '');
    const baseUrl = rawBaseUrl.replace(/\/chat\/completions$/, '');
    const model = process.env.ZHIPU_MODEL || 'glm-4-flash';

    if (!apiKey) {
      return NextResponse.json({
        success: true,
        data: {
          reply: buildFallbackReply(homeUniverse, currentUniverse, mode, card),
          model: 'fallback',
        },
      });
    }

    const systemPrompt = buildSystemPrompt(homeUniverse, currentUniverse, mode, card);
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 18000);

    try {
      const upstream = await fetch(`${baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model,
          temperature: 0.72,
          max_tokens: 420,
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: message },
          ],
        }),
        signal: controller.signal,
      });

      clearTimeout(timeout);

      if (!upstream.ok) {
        console.error('[Outbounds NeuralChat] Upstream error:', upstream.status);
        return NextResponse.json({
          success: true,
          data: {
            reply: buildFallbackReply(homeUniverse, currentUniverse, mode, card),
            model: 'fallback',
          },
        });
      }

      const json = await upstream.json();
      const reply = json?.choices?.[0]?.message?.content?.trim();

      return NextResponse.json({
        success: true,
        data: {
          reply: reply || buildFallbackReply(homeUniverse, currentUniverse, mode, card),
          model,
        },
      });
    } catch (err) {
      clearTimeout(timeout);
      console.error('[Outbounds NeuralChat] Request failed:', err);
      return NextResponse.json({
        success: true,
        data: {
          reply: buildFallbackReply(homeUniverse, currentUniverse, mode, card),
          model: 'fallback',
        },
      });
    }
  } catch {
    return NextResponse.json({ success: false, error: 'Invalid JSON payload' }, { status: 400 });
  }
}
