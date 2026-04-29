import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { createChatSchema } from '@/lib/schemas';
import { validateBody, apiError } from '@/lib/middleware';

export const GET = async () => {
  try {
    const chats = await prisma.chat.findMany({
      orderBy: { updatedAt: 'desc' },
      include: {
        messages: {
          orderBy: { createdAt: 'desc' },
          take: 1,
        },
      },
    });
    return NextResponse.json({ success: true, data: chats });
  } catch (error) {
    return apiError(error);
  }
};

export const POST = validateBody(createChatSchema)(
  async (body) => {
    try {
      const chat = await prisma.chat.create({
        data: {
          name: body.name,
          avatar: body.avatar || null,
          online: body.online ?? false,
        },
      });
      return NextResponse.json({ success: true, data: chat }, { status: 201 });
    } catch (error) {
      return apiError(error);
    }
  }
);
