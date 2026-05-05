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
      select: { privacySettings: true },
    });

    if (!user) {
      return NextResponse.json(
        { success: false, error: 'User not found' },
        { status: 404 }
      );
    }

    let settings = {};
    try {
      settings = JSON.parse(user.privacySettings || '{}');
    } catch {
      settings = {};
    }

    return NextResponse.json({ success: true, data: settings });
  } catch (error) {
    return apiError(error);
  }
};

export const PATCH = async (request: NextRequest) => {
  try {
    const { userId, privacySettings } = await request.json();

    if (!userId || privacySettings === undefined) {
      return NextResponse.json(
        { success: false, error: 'userId and privacySettings are required' },
        { status: 400 }
      );
    }

    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user) {
      return NextResponse.json(
        { success: false, error: 'User not found' },
        { status: 404 }
      );
    }

    let currentSettings = {};
    try {
      currentSettings = JSON.parse(user.privacySettings || '{}');
    } catch {
      currentSettings = {};
    }

    const merged = { ...currentSettings, ...privacySettings };

    await prisma.user.update({
      where: { id: userId },
      data: { privacySettings: JSON.stringify(merged) },
    });

    return NextResponse.json({ success: true, data: merged });
  } catch (error) {
    return apiError(error);
  }
};
