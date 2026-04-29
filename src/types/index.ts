export interface Card {
  id: string;
  type: string;
  universeId: string;
  title: string;
  preview: string;
  content: string | null;
  author: string;
  price: number | null;
  image: string | null;
  createdAt?: string | Date;
  updatedAt?: string | Date;
}

export interface Chat {
  id: string;
  name: string;
  avatar: string | null;
  online: boolean;
  lastMsg: string | null;
  time: string | null;
  messages?: Message[];
  createdAt?: string | Date;
  updatedAt?: string | Date;
}

export interface Message {
  id: string;
  text: string;
  sender: string;
  chatId: string;
  createdAt?: string | Date;
}

export interface Notification {
  id: string;
  type: string;
  text: string;
  time: string | null;
  icon: string | null;
  color: string | null;
  read: boolean;
  createdAt?: string | Date;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}
