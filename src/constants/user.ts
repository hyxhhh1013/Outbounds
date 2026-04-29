const STORAGE_KEY = 'outbounds_user';

interface UserIdentity {
  id: string;
  name: string;
  avatar: string;
}

function generateRandomUser(): UserIdentity {
  const num = Math.floor(Math.random() * 10000);
  return {
    id: `user_${num}`,
    name: `Voyager_${num}`,
    avatar: 'A',
  };
}

export function getUserIdentity(): UserIdentity {
  if (typeof window === 'undefined') {
    return { id: 'server', name: 'server', avatar: '?' };
  }
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch {
      // fall through
    }
  }
  const user = generateRandomUser();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
  return user;
}

export function setUserIdentity(user: Partial<UserIdentity>): void {
  const current = getUserIdentity();
  const updated = { ...current, ...user };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
}

export const DEFAULT_USER_NAME = 'User_Alpha';
