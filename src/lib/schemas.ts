import { z } from 'zod';

const universeIdValues = ['hacker', 'art', 'acg'] as const;
const cardTypeValues = ['trade', 'knowledge', 'social'] as const;

export const createCardSchema = z.object({
  title: z.string().min(1, 'Title is required').max(200),
  type: z.enum(cardTypeValues),
  universeId: z.enum(universeIdValues),
  preview: z.string().max(500).optional().default(''),
  content: z.string().max(10000).optional().default(''),
  author: z.string().min(1).max(100),
  price: z.number().min(0).max(999999).nullable().optional(),
  image: z.string().url().nullable().optional(),
});

export const createChatSchema = z.object({
  name: z.string().min(1).max(100),
  avatar: z.string().max(10).nullable().optional(),
  online: z.boolean().optional().default(false),
});

export const createMessageSchema = z.object({
  text: z.string().min(1).max(5000),
  sender: z.string().min(1).max(100),
  chatId: z.string().min(1),
});

export const messageQuerySchema = z.object({
  chatId: z.string().min(1, 'chatId is required'),
});

export const createNotificationSchema = z.object({
  type: z.string().min(1).max(50),
  text: z.string().min(1).max(500),
  icon: z.string().max(50).nullable().optional(),
  color: z.string().max(50).nullable().optional(),
  time: z.string().max(50).nullable().optional(),
});

export const updateNotificationSchema = z.object({
  id: z.string().optional(),
  read: z.boolean(),
});

export type CreateCardInput = z.infer<typeof createCardSchema>;
export type CreateChatInput = z.infer<typeof createChatSchema>;
export type CreateMessageInput = z.infer<typeof createMessageSchema>;
export type CreateNotificationInput = z.infer<typeof createNotificationSchema>;
export type UpdateNotificationInput = z.infer<typeof updateNotificationSchema>;
