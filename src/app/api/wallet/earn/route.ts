import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { apiError } from '@/lib/middleware';

export const POST = async (request: NextRequest) => {
  try {
    const { userId, amount } = await request.json();

    if (!userId || amount === undefined) {
      return NextResponse.json(
        { success: false, error: 'userId and amount are required' },
        { status: 400 }
      );
    }

    const earned = Math.floor(amount);
    if (earned <= 0) {
      return NextResponse.json(
        { success: false, error: 'Amount must be positive' },
        { status: 400 }
      );
    }

    const user = await prisma.user.update({
      where: { id: userId },
      data: { coins: { increment: earned } },
      select: { id: true, coins: true },
    });

    return NextResponse.json({
      success: true,
      data: { coins: user.coins, earned },
    });
  } catch (error) {
    return apiError(error);
  }
};
