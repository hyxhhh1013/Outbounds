import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { apiError } from '@/lib/middleware';

const NEURAL_CHAT_NAME = '__neural_chat__';

async function ensureNeuralChat(): Promise<string> {
  let chat = await prisma.chat.findFirst({
    where: { name: NEURAL_CHAT_NAME },
  });

  if (!chat) {
    chat = await prisma.chat.create({
      data: {
        name: NEURAL_CHAT_NAME,
        avatar: 'N',
        online: true,
        lastMsg: '欢迎接入界外神经链接。',
        time: '刚刚',
      },
    });
  }

  return chat.id;
}

export const GET = async () => {
  try {
    const chatId = await ensureNeuralChat();

    const messages = await prisma.message.findMany({
      where: { chatId },
      orderBy: { createdAt: 'asc' },
    });

    if (messages.length === 0) {
      await prisma.message.createMany({
        data: [
          {
            text: '欢迎接入界外神经链接。当前波段：[ROOT_TERMINAL]',
            sender: 'system',
            chatId,
          },
          {
            text: '有人在吗？刚在「艺术宇宙」发现了一个绝美的生成节点！',
            sender: 'other',
            chatId,
          },
        ],
      });

      const allMessages = await prisma.message.findMany({
        where: { chatId },
        orderBy: { createdAt: 'asc' },
      });

      return NextResponse.json({ success: true, data: { chatId, messages: allMessages } });
    }

    return NextResponse.json({ success: true, data: { chatId, messages } });
  } catch (error) {
    return apiError(error);
  }
};

export const POST = async (request: NextRequest) => {
  try {
    const { text, sender } = await request.json();

    if (!text) {
      return NextResponse.json(
        { success: false, error: 'Text is required' },
        { status: 400 }
      );
    }

    const chatId = await ensureNeuralChat();

    const message = await prisma.message.create({
      data: {
        text,
        sender: sender || 'user',
        chatId,
      },
    });

    await prisma.chat.update({
      where: { id: chatId },
      data: { lastMsg: text, time: '刚刚' },
    });

    return NextResponse.json({ success: true, data: message }, { status: 201 });
  } catch (error) {
    return apiError(error);
  }
};
