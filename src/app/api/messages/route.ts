import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { createMessageSchema, messageQuerySchema } from '@/lib/schemas';
import { validateBody, validateQuery, apiError } from '@/lib/middleware';

export const GET = validateQuery(messageQuerySchema)(
  async (query) => {
    try {
      const messages = await prisma.message.findMany({
        where: { chatId: query.chatId },
        orderBy: { createdAt: 'asc' },
      });
      return NextResponse.json({ success: true, data: messages });
    } catch (error) {
      return apiError(error);
    }
  }
);

export const POST = validateBody(createMessageSchema)(
  async (body) => {
    try {
      const message = await prisma.message.create({
        data: {
          text: body.text,
          sender: body.sender,
          chatId: body.chatId,
        },
      });

      await prisma.chat.update({
        where: { id: body.chatId },
        data: { lastMsg: body.text, time: '刚刚' },
      });

      return NextResponse.json({ success: true, data: message }, { status: 201 });
    } catch (error) {
      return apiError(error);
    }
  }
);
