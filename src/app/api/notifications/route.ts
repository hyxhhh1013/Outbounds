import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { createNotificationSchema, updateNotificationSchema } from '@/lib/schemas';
import { validateBody, apiError } from '@/lib/middleware';

export const GET = async () => {
  try {
    const notifications = await prisma.notification.findMany({
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json({ success: true, data: notifications });
  } catch (error) {
    return apiError(error);
  }
};

export const POST = validateBody(createNotificationSchema)(
  async (body) => {
    try {
      const notification = await prisma.notification.create({
        data: {
          type: body.type,
          text: body.text,
          icon: body.icon || null,
          color: body.color || null,
          time: body.time || null,
        },
      });
      return NextResponse.json({ success: true, data: notification }, { status: 201 });
    } catch (error) {
      return apiError(error);
    }
  }
);

export const PATCH = validateBody(updateNotificationSchema)(
  async (body) => {
    try {
      if (body.id) {
        const notification = await prisma.notification.update({
          where: { id: body.id },
          data: { read: body.read },
        });
        return NextResponse.json({ success: true, data: notification });
      }

      await prisma.notification.updateMany({
        where: { read: false },
        data: { read: true },
      });
      return NextResponse.json({ success: true });
    } catch (error) {
      return apiError(error);
    }
  }
);
