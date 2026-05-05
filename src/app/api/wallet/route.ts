import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { apiError } from '@/lib/middleware';

export const GET = async (request: NextRequest) => {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');

    if (!userId) {
      return NextResponse.json(
        { success: false, error: 'userId is required' },
        { status: 400 }
      );
    }

    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, coins: true },
    });

    if (!user) {
      return NextResponse.json(
        { success: false, error: 'User not found' },
        { status: 404 }
      );
    }

    const unlockedCards = await prisma.userUnlockedCard.findMany({
      where: { userId },
      include: {
        card: {
          select: { id: true, title: true, price: true },
        },
      },
      orderBy: { userId: 'asc' },
    });

    const transactions = unlockedCards.map(uc => ({
      name: `解锁《${uc.card.title}》`,
      amount: `- ${uc.card.price || 10}`,
      time: '近期',
    }));

    return NextResponse.json({
      success: true,
      data: {
        coins: user.coins,
        transactions,
      },
    });
  } catch (error) {
    return apiError(error);
  }
};
