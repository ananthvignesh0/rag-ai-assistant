import { create } from 'zustand';

export interface Source {
  id: string;
  document: string;
  passage: string;
  score: number;
  page?: number;
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  sources?: Source[];
  isLoading?: boolean;
}

export interface Chat {
  id: string;
  title: string;
  messages: Message[];
  createdAt: Date;
  updatedAt: Date;
}

interface ChatState {
  chats: Chat[];
  activeChatId: string | null;
  theme: 'dark' | 'light';
  sidebarOpen: boolean;
  isStreaming: boolean;

  // Actions
  createChat: () => string;
  deleteChat: (id: string) => void;
  setActiveChat: (id: string) => void;
  addMessage: (chatId: string, message: Omit<Message, 'id' | 'timestamp'>) => string;
  updateMessage: (chatId: string, messageId: string, updates: Partial<Message>) => void;
  clearChat: (chatId: string) => void;
  toggleTheme: () => void;
  toggleSidebar: () => void;
  setStreaming: (v: boolean) => void;
  getActiveChat: () => Chat | undefined;
}

const generateId = () => Math.random().toString(36).slice(2, 11);

const defaultChat: Chat = {
  id: generateId(),
  title: 'New Chat',
  messages: [],
  createdAt: new Date(),
  updatedAt: new Date(),
};

export const useChatStore = create<ChatState>((set, get) => ({
  chats: [defaultChat],
  activeChatId: defaultChat.id,
  theme: 'dark',
  sidebarOpen: true,
  isStreaming: false,

  createChat: () => {
    const id = generateId();
    const chat: Chat = {
      id,
      title: 'New Chat',
      messages: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    set((s) => ({ chats: [chat, ...s.chats], activeChatId: id }));
    return id;
  },

  deleteChat: (id) =>
    set((s) => {
      const chats = s.chats.filter((c) => c.id !== id);
      const activeChatId = s.activeChatId === id ? (chats[0]?.id ?? null) : s.activeChatId;
      return { chats, activeChatId };
    }),

  setActiveChat: (id) => set({ activeChatId: id }),

  addMessage: (chatId, message) => {
    const id = generateId();
    set((s) => ({
      chats: s.chats.map((c) =>
        c.id === chatId
          ? {
              ...c,
              messages: [...c.messages, { ...message, id, timestamp: new Date() }],
              title: c.messages.length === 0 ? message.content.slice(0, 40) : c.title,
              updatedAt: new Date(),
            }
          : c
      ),
    }));
    return id;
  },

  updateMessage: (chatId, messageId, updates) =>
    set((s) => ({
      chats: s.chats.map((c) =>
        c.id === chatId
          ? {
              ...c,
              messages: c.messages.map((m) => (m.id === messageId ? { ...m, ...updates } : m)),
            }
          : c
      ),
    })),

  clearChat: (chatId) =>
    set((s) => ({
      chats: s.chats.map((c) =>
        c.id === chatId ? { ...c, messages: [], title: 'New Chat', updatedAt: new Date() } : c
      ),
    })),

  toggleTheme: () => set((s) => ({ theme: s.theme === 'dark' ? 'light' : 'dark' })),
  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
  setStreaming: (v) => set({ isStreaming: v }),

  getActiveChat: () => {
    const { chats, activeChatId } = get();
    return chats.find((c) => c.id === activeChatId);
  },
}));
