import type { Source } from '../store/chatStore';

export interface ChatResponse {
  answer: string;
  sources: Source[];
}

const API_BASE = import.meta.env.VITE_API_URL ?? 'http://localhost:8000';

export async function sendMessage(question: string): Promise<ChatResponse> {
  try {
    const res = await fetch(`${API_BASE}/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question }),
    });
    if (!res.ok) throw new Error(`Server error: ${res.status}`);
    return await res.json();
  } catch {
    // Graceful mock fallback while backend is being built
    return mockResponse(question);
  }
}

function mockResponse(question: string): ChatResponse {
  const mocks: Record<string, ChatResponse> = {
    default: {
      answer: `I'm your RAG assistant. I've searched through the document and here's what I found related to your question about **"${question}"**.\n\nThe retrieval system pulled relevant passages and the AI synthesized this answer. Connect the backend to get real responses from your PDF documents.`,
      sources: [
        { id: '1', document: 'deeplearning.pdf', passage: 'Neural networks are computing systems inspired by biological neural networks...', score: 0.92, page: 12 },
        { id: '2', document: 'deeplearning.pdf', passage: 'Word2Vec is a technique for natural language processing...', score: 0.87, page: 45 },
      ],
    },
  };
  return mocks.default;
}
