import { motion } from 'framer-motion';
import { Menu, Bot, Trash2, Download } from 'lucide-react';
import { useChatStore } from '../store/chatStore';
import toast from 'react-hot-toast';

export default function Header() {
  const { toggleSidebar, getActiveChat, clearChat, activeChatId } = useChatStore();
  const chat = getActiveChat();

  const handleExport = () => {
    if (!chat || chat.messages.length === 0) return;
    const text = chat.messages.map((m) => `[${m.role.toUpperCase()}]\n${m.content}\n`).join('\n---\n\n');
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${chat.title.replace(/\s+/g, '_')}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success('Conversation exported!');
  };

  const handleClear = () => {
    if (activeChatId) { clearChat(activeChatId); toast.success('Chat cleared'); }
  };

  return (
    <header
      className="glass-sm flex items-center gap-3 px-4 py-3 flex-shrink-0"
      style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}
    >
      <motion.button whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.92 }}
        onClick={toggleSidebar} className="btn-icon" aria-label="Toggle sidebar">
        <Menu size={18} />
      </motion.button>

      <div className="flex items-center gap-2 flex-1">
        <div className="w-6 h-6 rounded-lg flex items-center justify-center"
          style={{ background: 'linear-gradient(135deg, hsl(210 100% 55%), hsl(270 80% 55%))' }}>
          <Bot size={13} color="white" />
        </div>
        <h2 className="font-semibold text-sm truncate" style={{ color: 'var(--color-dark-100)' }}>
          {chat?.title ?? 'New Chat'}
        </h2>
      </div>

      <div className="flex items-center gap-1">
        {chat && chat.messages.length > 0 && (
          <>
            <motion.button whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.92 }}
              onClick={handleExport} className="btn-icon" title="Export">
              <Download size={15} />
            </motion.button>
            <motion.button whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.92 }}
              onClick={handleClear} className="btn-icon" title="Clear chat"
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = '#f87171'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = ''; }}>
              <Trash2 size={15} />
            </motion.button>
          </>
        )}
      </div>
    </header>
  );
}
