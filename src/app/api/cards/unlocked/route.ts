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

    const unlocked = await prisma.userUnlockedCard.findMany({
      where: { userId },
      select: { cardId: true },
    });

    return NextResponse.json({
      success: true,
      data: unlocked.map(u => u.cardId),
    });
  } catch (error) {
    return apiError(error);
  }
};
