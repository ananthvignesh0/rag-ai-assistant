import { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Mic, Paperclip, Square, Loader2 } from 'lucide-react';
import { useChatStore } from '../store/chatStore';
import { useChat } from '../hooks/useChat';

const MAX_CHARS = 4000;

export default function ChatInput() {
  const [value, setValue] = useState('');
  const [dragging, setDragging] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const { isStreaming } = useChatStore();
  const { sendQuery } = useChat();

  const handleSubmit = async () => {
    const trimmed = value.trim();
    if (!trimmed || isStreaming) return;
    setValue('');
    resizeTextarea();
    await sendQuery(trimmed);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const resizeTextarea = () => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = Math.min(el.scrollHeight, 200) + 'px';
  };

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (e.target.value.length <= MAX_CHARS) {
      setValue(e.target.value);
      resizeTextarea();
    }
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) setValue((v) => v + ` [File: ${file.name}]`);
  }, []);

  const charPct = (value.length / MAX_CHARS) * 100;
  const charColor = charPct > 90 ? '#f87171' : charPct > 70 ? '#facc15' : 'var(--color-dark-500)';
  const canSend = !!value.trim() || isStreaming;

  return (
    <div className="px-4 pb-6 pt-2">
      <AnimatePresence>
        {dragging && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-50 flex items-center justify-center"
            style={{
              background: 'hsl(210 100% 55% / 0.08)',
              backdropFilter: 'blur(8px)',
              border: '2px dashed var(--color-accent-400)',
              borderRadius: '1rem',
              margin: '1rem',
            }}
          >
            <p className="font-semibold text-lg" style={{ color: 'var(--color-accent-400)' }}>Drop file here</p>
          </motion.div>
        )}
      </AnimatePresence>

      <div
        className="glass-strong rounded-2xl p-1"
        style={{ border: dragging ? '1px solid var(--color-accent-400)' : '1px solid rgba(255,255,255,0.1)' }}
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
      >
        {/* Textarea row */}
        <div className="flex items-end gap-2 px-3 pt-3 pb-2">
          <textarea
            ref={textareaRef}
            rows={1}
            value={value}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            placeholder="Ask anything about your documents…"
            disabled={isStreaming}
            style={{
              flex: 1,
              background: 'transparent',
              border: 'none',
              outline: 'none',
              resize: 'none',
              fontSize: '0.875rem',
              color: 'var(--color-dark-100)',
              fontFamily: 'var(--font-sans)',
              lineHeight: '1.6',
              minHeight: '24px',
              maxHeight: '200px',
              overflowY: 'auto',
              opacity: isStreaming ? 0.6 : 1,
            }}
          />

          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            onClick={handleSubmit}
            disabled={!canSend}
            style={{
              flexShrink: 0,
              width: '2.25rem',
              height: '2.25rem',
              borderRadius: '0.75rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: 'none',
              cursor: canSend ? 'pointer' : 'not-allowed',
              background: canSend
                ? 'linear-gradient(135deg, hsl(210 100% 55%), hsl(270 80% 55%))'
                : 'rgba(255,255,255,0.08)',
              boxShadow: canSend ? 'var(--shadow-glow-sm)' : 'none',
              color: canSend ? 'white' : 'var(--color-dark-500)',
              transition: 'all 0.2s',
            }}
          >
            {isStreaming ? <Square size={14} style={{ fill: 'currentColor' }} /> : <Send size={15} />}
          </motion.button>
        </div>

        {/* Toolbar */}
        <div className="flex items-center justify-between px-3 pb-2">
          <div className="flex items-center gap-1">
            <button className="btn-icon" style={{ padding: '6px' }} title="Attach file"><Paperclip size={14} /></button>
            <button className="btn-icon" style={{ padding: '6px' }} title="Voice input"><Mic size={14} /></button>
            {isStreaming && (
              <div className="flex items-center gap-1.5 ml-2" style={{ fontSize: '12px', color: 'var(--color-accent-400)' }}>
                <Loader2 size={12} className="animate-spin" />
                <span>Generating…</span>
              </div>
            )}
          </div>

          <div className="flex items-center gap-2">
            {value.length > 0 && (
              <span style={{ fontSize: '12px', fontFamily: 'monospace', color: charColor }}>
                {value.length}/{MAX_CHARS}
              </span>
            )}
            <span className="hidden sm:block" style={{ fontSize: '12px', color: 'var(--color-dark-600)' }}>
              Shift+Enter for newline
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
