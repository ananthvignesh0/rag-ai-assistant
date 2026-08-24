import { useChatStore } from '../store/chatStore';
import { sendMessage } from '../lib/api';
import toast from 'react-hot-toast';

export function useChat() {
  const store = useChatStore();

  const sendQuery = async (question: string) => {
    const chatId = store.activeChatId ?? store.createChat();

    // Add user message
    store.addMessage(chatId, { role: 'user', content: question });

    // Add loading AI placeholder
    const aiMsgId = store.addMessage(chatId, {
      role: 'assistant',
      content: '',
      isLoading: true,
    });

    store.setStreaming(true);

    try {
      const { answer, sources } = await sendMessage(question);

      // Simulate streaming letter-by-letter effect
      let displayed = '';
      for (let i = 0; i < answer.length; i++) {
        displayed += answer[i];
        store.updateMessage(chatId, aiMsgId, {
          content: displayed,
          isLoading: false,
        });
        // Small delay for streaming feel
        await new Promise((r) => setTimeout(r, 10));
      }

      store.updateMessage(chatId, aiMsgId, {
        content: answer,
        sources,
        isLoading: false,
      });
    } catch (err) {
      store.updateMessage(chatId, aiMsgId, {
        content: 'Sorry, something went wrong. Please try again.',
        isLoading: false,
      });
      toast.error('Failed to get response from server.');
    } finally {
      store.setStreaming(false);
    }
  };

  return { sendQuery };
}
