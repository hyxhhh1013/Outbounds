import { withBasePath } from '@/lib/api';

const STORAGE_KEY = 'outbounds_auth';

export interface UserIdentity {
  id: string;
  name: string;
  avatar: string;
}

export async function registerUser(username: string, email: string, password: string) {
  const res = await fetch(withBasePath('/api/auth/register'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, email, password }),
  });
  const result = await res.json();
  if (!result.success) throw new Error(result.error);
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ userId: result.data.id }));
  return result.data;
}

export async function loginUser(username: string, password: string) {
  const res = await fetch(withBasePath('/api/auth/login'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  });
  const result = await res.json();
  if (!result.success) throw new Error(result.error);
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ userId: result.data.id }));
  return result.data;
}

export async function getMe(): Promise<UserIdentity | null> {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return null;
  try {
    const { userId } = JSON.parse(stored);
    const res = await fetch(withBasePath('/api/auth/me'), {
      headers: { 'x-user-id': userId },
    });
    const result = await res.json();
    if (result.success && result.data) {
      return { id: result.data.id, name: result.data.username, avatar: result.data.avatar || 'U' };
    }
  } catch {
    return null;
  }
  return null;
}

export function logoutUser() {
  localStorage.removeItem(STORAGE_KEY);
}

export function getAuthUserId(): string | null {
  if (typeof window === 'undefined') return null;
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return null;
  try {
    return JSON.parse(stored).userId;
  } catch {
    return null;
  }
}

export const DEFAULT_USER_NAME = 'User_Alpha';
