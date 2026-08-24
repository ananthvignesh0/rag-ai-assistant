import { useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useChatStore } from '../store/chatStore';
import MessageBubble from './MessageBubble';
import WelcomeScreen from './WelcomeScreen';
import { useChat } from '../hooks/useChat';

export default function ChatWindow() {
  const { getActiveChat, isStreaming } = useChatStore();
  const { sendQuery } = useChat();
  const chat = getActiveChat();
  const messages = chat?.messages ?? [];
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.length, isStreaming]);

  if (messages.length === 0) {
    return <WelcomeScreen onPrompt={sendQuery} />;
  }

  return (
    <div className="flex-1 overflow-y-auto px-4 py-6 space-y-6">
      <AnimatePresence initial={false}>
        {messages.map((msg) => (
          <MessageBubble key={msg.id} message={msg} />
        ))}
      </AnimatePresence>
      <div ref={bottomRef} className="h-4" />
    </div>
  );
}
