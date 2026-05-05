import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { apiError } from '@/lib/middleware';

export const POST = async (request: NextRequest) => {
  try {
    const { userId, cardId } = await request.json();

    if (!userId || !cardId) {
      return NextResponse.json(
        { success: false, error: 'userId and cardId are required' },
        { status: 400 }
      );
    }

    const existing = await prisma.userUnlockedCard.findUnique({
      where: { userId_cardId: { userId, cardId } },
    });

    if (existing) {
      return NextResponse.json({ success: true, data: { alreadyUnlocked: true } });
    }

    const card = await prisma.card.findUnique({ where: { id: cardId } });
    if (!card) {
      return NextResponse.json(
        { success: false, error: 'Card not found' },
        { status: 404 }
      );
    }

    const unlockCost = Math.round(card.price || 10);

    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user) {
      return NextResponse.json(
        { success: false, error: 'User not found' },
        { status: 404 }
      );
    }

    if (user.coins < unlockCost) {
      return NextResponse.json(
        { success: false, error: `Insufficient coins. Need ${unlockCost}, have ${user.coins}` },
        { status: 400 }
      );
    }

    await prisma.user.update({
      where: { id: userId },
      data: { coins: { decrement: unlockCost } },
    });

    await prisma.userUnlockedCard.create({
      data: { userId, cardId },
    });

    return NextResponse.json({
      success: true,
      data: { cost: unlockCost, remainingCoins: user.coins - unlockCost },
    }, { status: 201 });
  } catch (error) {
    return apiError(error);
  }
};
