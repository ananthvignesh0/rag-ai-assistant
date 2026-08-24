import { motion, AnimatePresence } from 'framer-motion';
import { useChatStore, type Chat } from '../store/chatStore';
import {
  Plus, Search, Settings, Sun, Moon, ChevronLeft,
  Trash2, MessageSquare, Bot, X
} from 'lucide-react';
import { useState } from 'react';

interface SidebarProps {
  onSettings: () => void;
}

export default function Sidebar({ onSettings }: SidebarProps) {
  const { chats, activeChatId, sidebarOpen, theme, createChat, deleteChat, setActiveChat, toggleSidebar, toggleTheme } =
    useChatStore();
  const [search, setSearch] = useState('');
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const filtered = chats.filter((c) => c.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <>
      {/* Mobile overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            className="fixed inset-0 backdrop-blur-sm z-30 lg:hidden"
            style={{ background: 'rgba(0,0,0,0.5)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={toggleSidebar}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        className="fixed left-0 top-0 h-full z-40 flex flex-col glass-strong lg:relative"
        style={{ borderRight: '1px solid rgba(255,255,255,0.08)' }}
        initial={false}
        animate={{ width: sidebarOpen ? 280 : 0, translateX: sidebarOpen ? 0 : -280 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      >
        <div className="flex flex-col h-full" style={{ width: 280 }}>
          {/* Header */}
          <div className="flex items-center justify-between p-4" style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
            <div className="flex items-center gap-2.5">
              <div className="relative w-9 h-9 rounded-xl flex items-center justify-center glow-accent-sm"
                style={{ background: 'linear-gradient(135deg, hsl(210 100% 55%), hsl(270 80% 55%))' }}>
                <Bot size={18} color="white" />
                <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2"
                  style={{ background: '#4ade80', borderColor: 'var(--color-dark-800)' }} />
              </div>
              <div>
                <p className="font-bold text-sm" style={{ color: 'var(--color-dark-50)', lineHeight: 1 }}>RAG Chat</p>
                <p className="text-xs mt-0.5" style={{ color: 'var(--color-dark-400)' }}>Mistral AI</p>
              </div>
            </div>
            <button onClick={toggleSidebar} className="btn-icon">
              {sidebarOpen ? <ChevronLeft size={16} /> : <X size={16} />}
            </button>
          </div>

          {/* New Chat */}
          <div className="p-3">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => createChat()}
              className="btn-primary w-full justify-center text-sm font-semibold"
            >
              <Plus size={16} />
              New Chat
            </motion.button>
          </div>

          {/* Search */}
          <div className="px-3 pb-2">
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2"
                style={{ color: 'var(--color-dark-400)' }} />
              <input
                type="text"
                placeholder="Search conversations..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="input-base"
                style={{ paddingLeft: '2rem', paddingTop: '0.5rem', paddingBottom: '0.5rem', fontSize: '0.8125rem' }}
              />
            </div>
          </div>

          {/* Chat history */}
          <div className="flex-1 overflow-y-auto px-2 pb-2">
            <p className="text-xs font-semibold uppercase tracking-wider px-2 py-2"
              style={{ color: 'var(--color-dark-500)' }}>
              Conversations
            </p>
            <AnimatePresence>
              {filtered.map((chat) => (
                <ChatItem
                  key={chat.id}
                  chat={chat}
                  isActive={chat.id === activeChatId}
                  isHovered={hoveredId === chat.id}
                  onHover={setHoveredId}
                  onClick={() => setActiveChat(chat.id)}
                  onDelete={() => deleteChat(chat.id)}
                />
              ))}
            </AnimatePresence>
            {filtered.length === 0 && (
              <p className="text-xs text-center py-8" style={{ color: 'var(--color-dark-500)' }}>
                No conversations found
              </p>
            )}
          </div>

          {/* Bottom actions */}
          <div className="p-3 space-y-1" style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}>
            <button onClick={toggleTheme} className="btn-ghost">
              {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
              <span className="text-sm">{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
            </button>
            <button onClick={onSettings} className="btn-ghost">
              <Settings size={15} />
              <span className="text-sm">Settings</span>
            </button>

            {/* User profile */}
            <div className="flex items-center gap-3 mt-3 pt-3" style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}>
              <div className="w-8 h-8 rounded-xl flex items-center justify-center text-sm font-bold text-white"
                style={{ background: 'linear-gradient(135deg, #7c3aed, #ec4899)' }}>
                U
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate" style={{ color: 'var(--color-dark-100)' }}>User</p>
                <p className="text-xs truncate" style={{ color: 'var(--color-dark-500)' }}>Local Session</p>
              </div>
            </div>
          </div>
        </div>
      </motion.aside>
    </>
  );
}

function ChatItem({ chat, isActive, isHovered, onHover, onClick, onDelete }: {
  chat: Chat;
  isActive: boolean;
  isHovered: boolean;
  onHover: (id: string | null) => void;
  onClick: () => void;
  onDelete: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -10 }}
      className="flex items-center gap-2.5 px-2.5 py-2 rounded-lg cursor-pointer mb-0.5"
      style={{
        background: isActive ? 'hsl(210 100% 45% / 0.15)' : isHovered ? 'rgba(255,255,255,0.05)' : 'transparent',
        border: isActive ? '1px solid hsl(210 100% 55% / 0.25)' : '1px solid transparent',
        color: isActive ? 'var(--color-dark-50)' : 'var(--color-dark-300)',
        transition: 'all 0.15s ease',
      }}
      onClick={onClick}
      onMouseEnter={() => onHover(chat.id)}
      onMouseLeave={() => onHover(null)}
    >
      <MessageSquare size={14} style={{ flexShrink: 0, color: isActive ? 'var(--color-accent-400)' : 'var(--color-dark-500)' }} />
      <span className="text-sm truncate flex-1">{chat.title}</span>
      {(isHovered || isActive) && (
        <button
          onClick={(e) => { e.stopPropagation(); onDelete(); }}
          className="btn-icon"
          style={{ padding: '2px', color: 'var(--color-dark-500)' }}
          onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = '#f87171'; }}
          onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = 'var(--color-dark-500)'; }}
        >
          <Trash2 size={12} />
        </button>
      )}
    </motion.div>
  );
}
