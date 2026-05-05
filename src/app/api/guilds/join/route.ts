import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { apiError } from '@/lib/middleware';

export const POST = async (request: NextRequest) => {
  try {
    const { userId, universeId } = await request.json();

    if (!userId || !universeId) {
      return NextResponse.json(
        { success: false, error: 'userId and universeId are required' },
        { status: 400 }
      );
    }

    let guild = await prisma.guild.findFirst({
      where: { universeId },
    });

    if (!guild) {
      const guildName: Record<string, string> = {
        hacker: '极客波段 // GEEK BAND',
        art: '艺术沙龙 // ART SALON',
        acg: '契约公会 // CONTRACT GUILD',
      };

      guild = await prisma.guild.create({
        data: {
          name: guildName[universeId] || universeId,
          universeId,
        },
      });
    }

    const existing = await prisma.userGuild.findUnique({
      where: { userId_guildId: { userId, guildId: guild.id } },
    });

    if (existing) {
      return NextResponse.json({ success: true, data: guild });
    }

    await prisma.userGuild.create({
      data: { userId, guildId: guild.id },
    });

    return NextResponse.json({ success: true, data: guild }, { status: 201 });
  } catch (error) {
    return apiError(error);
  }
};
