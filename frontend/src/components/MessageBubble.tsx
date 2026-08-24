import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import {
  Copy, Check, ChevronDown, ChevronUp, FileText,
  ExternalLink, Star, User, Bot, RefreshCw,
} from 'lucide-react';
import type { Message, Source } from '../store/chatStore';

interface MessageBubbleProps {
  message: Message;
  onRegenerate?: () => void;
}

export default function MessageBubble({ message, onRegenerate }: MessageBubbleProps) {
  const isUser = message.role === 'user';

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="flex gap-3 group"
      style={{ flexDirection: isUser ? 'row-reverse' : 'row' }}
    >
      {/* Avatar */}
      <div
        className="flex-shrink-0 w-8 h-8 rounded-xl flex items-center justify-center text-sm font-bold shadow-lg"
        style={{
          background: isUser
            ? 'linear-gradient(135deg, #7c3aed, #ec4899)'
            : 'linear-gradient(135deg, hsl(210 100% 55%), hsl(270 80% 55%))',
          marginTop: '2px',
          boxShadow: !isUser ? 'var(--shadow-glow-sm)' : undefined,
        }}
      >
        {isUser ? <User size={15} color="white" /> : <Bot size={15} color="white" />}
      </div>

      {/* Bubble */}
      <div className="flex flex-col" style={{ maxWidth: '78%', alignItems: isUser ? 'flex-end' : 'flex-start' }}>
        <div className={isUser ? 'message-user' : 'message-ai'} style={{ padding: '0.75rem 1rem', fontSize: '0.875rem', lineHeight: '1.6' }}>
          {message.isLoading ? (
            <TypingIndicator />
          ) : isUser ? (
            <p style={{ whiteSpace: 'pre-wrap', margin: 0 }}>{message.content}</p>
          ) : (
            <MarkdownContent content={message.content} />
          )}
        </div>

        {/* Sources */}
        {!isUser && message.sources && message.sources.length > 0 && (
          <SourcesPanel sources={message.sources} />
        )}

        {/* Actions */}
        {!isUser && !message.isLoading && (
          <div className="flex gap-1 mt-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
            <CopyButton text={message.content} />
            {onRegenerate && (
              <button onClick={onRegenerate} className="btn-icon flex items-center gap-1" style={{ padding: '4px 8px', fontSize: '12px' }}>
                <RefreshCw size={12} />
                <span style={{ fontSize: '12px' }}>Regenerate</span>
              </button>
            )}
          </div>
        )}

        <span className="text-xs mt-1 px-1" style={{ color: 'var(--color-dark-500)' }}>
          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </span>
      </div>
    </motion.div>
  );
}

/* ── Markdown ─────────────────────────────────────────────────────── */
function MarkdownContent({ content }: { content: string }) {
  return (
    <div
      className="prose prose-invert prose-sm max-w-none"
      style={{
        '--tw-prose-body': 'hsl(220 20% 88%)',
        '--tw-prose-headings': 'hsl(220 20% 95%)',
        '--tw-prose-code': 'hsl(210 100% 70%)',
        '--tw-prose-links': 'hsl(210 100% 65%)',
      } as React.CSSProperties}
    >
      <ReactMarkdown
        components={{
          code({ node, inline, className, children, ...props }: any) {
            const match = /language-(\w+)/.exec(className || '');
            const codeStr = String(children).replace(/\n$/, '');
            if (!inline && match) {
              const Hl = SyntaxHighlighter as any;
              return (
                <div className="rounded-xl overflow-hidden mt-2 mb-2"
                  style={{ border: '1px solid rgba(255,255,255,0.1)' }}>
                  <div className="flex items-center justify-between px-4 py-2"
                    style={{ background: 'hsl(220 30% 10%)', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                    <span style={{ fontSize: '11px', color: 'var(--color-dark-400)', fontFamily: 'monospace' }}>{match[1]}</span>
                    <CopyButton text={codeStr} label="Copy" />
                  </div>
                  <Hl
                    style={oneDark}
                    language={match[1]}
                    PreTag="div"
                    customStyle={{ margin: 0, padding: '1rem', background: 'transparent', fontSize: '0.8rem' }}
                  >
                    {codeStr}
                  </Hl>
                </div>
              );
            }
            return (
              <code style={{
                background: 'rgba(255,255,255,0.1)',
                padding: '2px 6px',
                borderRadius: '4px',
                fontSize: '0.85em',
                color: 'hsl(210 100% 70%)',
                fontFamily: 'var(--font-mono)',
              }} {...props}>{children}</code>
            );
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}

/* ── Typing indicator ─────────────────────────────────────────────── */
function TypingIndicator() {
  return (
    <div className="flex items-center gap-1.5" style={{ padding: '4px 4px' }}>
      <span className="typing-dot" />
      <span className="typing-dot" />
      <span className="typing-dot" />
    </div>
  );
}

/* ── Sources panel ────────────────────────────────────────────────── */
function SourcesPanel({ sources }: { sources: Source[] }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="mt-2 w-full" style={{ maxWidth: '32rem' }}>
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2"
        style={{ color: 'var(--color-accent-400)', fontSize: '12px', background: 'none', border: 'none', cursor: 'pointer', transition: 'color 0.15s' }}
      >
        <FileText size={12} />
        <span>{sources.length} source{sources.length > 1 ? 's' : ''} retrieved</span>
        {open ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden mt-2 space-y-2"
          >
            {sources.map((src) => <SourceCard key={src.id} source={src} />)}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function SourceCard({ source }: { source: Source }) {
  const score = Math.round(source.score * 100);
  const barColor = score > 85 ? '#4ade80' : score > 65 ? '#facc15' : '#f87171';

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass card-3d rounded-xl p-3"
      style={{ border: '1px solid rgba(255,255,255,0.08)' }}
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <div className="flex items-center gap-2">
          <FileText size={13} style={{ color: 'var(--color-accent-400)', flexShrink: 0 }} />
          <span className="text-xs font-semibold" style={{ color: 'var(--color-dark-100)' }}>{source.document}</span>
          {source.page && <span className="text-xs" style={{ color: 'var(--color-dark-500)' }}>p.{source.page}</span>}
        </div>
        <div className="flex items-center gap-1.5" style={{ flexShrink: 0 }}>
          <Star size={10} style={{ color: '#facc15' }} />
          <span className="text-xs" style={{ color: 'var(--color-dark-400)' }}>{score}%</span>
          <button className="btn-icon" style={{ padding: '2px' }}><ExternalLink size={11} /></button>
        </div>
      </div>

      <div className="h-0.5 rounded-full overflow-hidden mb-2" style={{ background: 'rgba(255,255,255,0.08)' }}>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${score}%` }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          style={{ height: '100%', background: barColor, borderRadius: '9999px' }}
        />
      </div>

      <p className="text-xs leading-relaxed" style={{ color: 'var(--color-dark-400)', fontStyle: 'italic',
        display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
        "{source.passage}"
      </p>
    </motion.div>
  );
}

/* ── Copy button ──────────────────────────────────────────────────── */
function CopyButton({ text, label }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      onClick={copy}
      className="btn-icon flex items-center gap-1"
      style={{ padding: '4px 8px', fontSize: '12px', color: copied ? '#4ade80' : undefined }}
    >
      {copied ? <Check size={12} /> : <Copy size={12} />}
      {label && <span style={{ fontSize: '12px' }}>{copied ? 'Copied!' : label}</span>}
    </button>
  );
}
