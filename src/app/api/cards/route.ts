import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { createCardSchema } from '@/lib/schemas';
import { validateBody, apiError } from '@/lib/middleware';

export const GET = async (request: NextRequest) => {
  try {
    const { searchParams } = new URL(request.url);
    const universeId = searchParams.get('universeId');
    const where = universeId ? { universeId } : {};
    const cards = await prisma.card.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json({ success: true, data: cards });
  } catch (error) {
    return apiError(error);
  }
};

export const POST = validateBody(createCardSchema)(
  async (body) => {
    try {
      const newCard = await prisma.card.create({
        data: {
          title: body.title,
          type: body.type,
          universeId: body.universeId,
          preview: body.preview || '',
          content: body.content || '',
          author: body.author,
          price: body.price ?? null,
          image: body.image ?? null,
        },
      });
      return NextResponse.json({ success: true, data: newCard }, { status: 201 });
    } catch (error) {
      return apiError(error);
    }
  }
);
