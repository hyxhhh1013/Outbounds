import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { apiError } from '@/lib/middleware';

export const GET = async (request: NextRequest) => {
  try {
    const { searchParams } = new URL(request.url);
    const q = searchParams.get('q');

    if (!q || q.trim().length === 0) {
      return NextResponse.json({ success: true, data: [] });
    }

    const users = await prisma.user.findMany({
      where: {
        OR: [
          { username: { contains: q } },
          { email: { contains: q } },
        ],
      },
      select: {
        id: true,
        username: true,
        avatar: true,
      },
      take: 20,
    });

    return NextResponse.json({ success: true, data: users });
  } catch (error) {
    return apiError(error);
  }
};
