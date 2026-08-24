import { motion } from 'framer-motion';
import { Bot, BookOpen, Code2, Lightbulb, Sparkles } from 'lucide-react';

const suggestions = [
  { icon: BookOpen,  label: 'Summarize document',  prompt: 'Can you summarize the main topics covered in the document?' },
  { icon: Code2,     label: 'Explain Word2Vec',     prompt: 'What is Word2Vec and how does it work?' },
  { icon: Lightbulb, label: 'Key concepts',          prompt: 'What are the most important concepts discussed in the document?' },
  { icon: Sparkles,  label: 'Deep learning intro',   prompt: 'Give me an introduction to deep learning from the document.' },
];

interface WelcomeScreenProps {
  onPrompt: (prompt: string) => void;
}

export default function WelcomeScreen({ onPrompt }: WelcomeScreenProps) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center px-4 py-12">
      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="flex flex-col items-center text-center mb-10"
      >
        <div className="relative mb-6">
          <div
            className="w-20 h-20 rounded-2xl flex items-center justify-center"
            style={{
              background: 'linear-gradient(135deg, hsl(210 100% 55%), hsl(270 80% 55%))',
              boxShadow: 'var(--shadow-glow)',
              animation: 'float 3s ease-in-out infinite',
            }}
          >
            <Bot size={38} color="white" />
          </div>
          <div
            className="absolute inset-0 rounded-2xl"
            style={{
              border: '1px solid hsl(210 100% 55% / 0.3)',
              transform: 'scale(1.25)',
              animation: 'pulse 2s ease-in-out infinite',
            }}
          />
        </div>

        <h1 className="text-3xl font-bold gradient-text mb-2">RAG AI Assistant</h1>
        <p className="text-sm leading-relaxed max-w-md" style={{ color: 'var(--color-dark-400)' }}>
          Ask anything about your documents. Retrieves relevant passages and synthesizes precise answers using Mistral AI.
        </p>

        {/* Status badges */}
        <div className="flex items-center flex-wrap justify-center gap-3 mt-4">
          <StatusBadge color="#4ade80" bg="rgba(74,222,128,0.12)" border="rgba(74,222,128,0.25)" label="Mistral AI" />
          <StatusBadge color="#60a5fa" bg="rgba(96,165,250,0.12)" border="rgba(96,165,250,0.25)" label="ChromaDB" />
          <StatusBadge color="#a78bfa" bg="rgba(167,139,250,0.12)" border="rgba(167,139,250,0.25)" label="RAG Pipeline" />
        </div>
      </motion.div>

      {/* Suggestion cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full"
        style={{ maxWidth: '36rem' }}
      >
        {suggestions.map((s, i) => (
          <SuggestionCard key={i} {...s} onSelect={onPrompt} delay={i * 0.05} />
        ))}
      </motion.div>
    </div>
  );
}

function StatusBadge({ color, bg, border, label }: { color: string; bg: string; border: string; label: string }) {
  return (
    <div className="flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full"
      style={{ background: bg, border: `1px solid ${border}`, color }}>
      <span className="w-1.5 h-1.5 rounded-full" style={{ background: color, animation: 'pulse 1.5s infinite' }} />
      {label}
    </div>
  );
}

function SuggestionCard({ icon: Icon, label, prompt, onSelect, delay }: {
  icon: React.ElementType;
  label: string;
  prompt: string;
  onSelect: (p: string) => void;
  delay: number;
}) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.3 }}
      whileHover={{ scale: 1.02, y: -2 }}
      whileTap={{ scale: 0.97 }}
      onClick={() => onSelect(prompt)}
      className="glass-sm card-3d text-left p-4 rounded-xl cursor-pointer"
      style={{ border: '1px solid rgba(255,255,255,0.08)', transition: 'border-color 0.2s' }}
      onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = 'hsl(210 100% 55% / 0.3)'; }}
      onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.08)'; }}
    >
      <div className="flex items-center gap-3 mb-2">
        <div className="w-7 h-7 rounded-lg flex items-center justify-center"
          style={{ background: 'hsl(210 100% 55% / 0.15)' }}>
          <Icon size={14} style={{ color: 'var(--color-accent-400)' }} />
        </div>
        <span className="text-sm font-semibold" style={{ color: 'var(--color-dark-100)' }}>{label}</span>
      </div>
      <p className="text-xs leading-relaxed" style={{
        color: 'var(--color-dark-500)',
        display: '-webkit-box',
        WebkitLineClamp: 2,
        WebkitBoxOrient: 'vertical',
        overflow: 'hidden',
      }}>{prompt}</p>
    </motion.button>
  );
}
