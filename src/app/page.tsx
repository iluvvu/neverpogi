'use client';

import { useEffect, useRef } from 'react';
import { ChefHat } from 'lucide-react';
import {
  useChatStore,
  sendChatMessage,
  ChatMessageBubble,
  ChatInput,
  QuickActions,
} from '@/features/chat';

export default function HomePage() {
  const { messages, isLoading, addMessage, setLoading } = useChatStore();
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: 'smooth',
    });
  }, [messages]);

  async function handleSend(message: string) {
    addMessage('user', message);
    setLoading(true);

    try {
      const reply = await sendChatMessage(message);
      addMessage('bot', reply);
    } catch {
      addMessage('bot', '죄송합니다. 답변을 생성하지 못했습니다. 다시 시도해주세요.');
    } finally {
      setLoading(false);
    }
  }

  const isEmpty = messages.length === 0;

  return (
    <div className="flex flex-1 flex-col">
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4">
        {isEmpty ? (
          <div className="flex flex-col items-center justify-center gap-4 pt-16 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
              <ChefHat className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h2 className="text-lg font-semibold">레시피 추천 챗봇</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                냉장고 재료를 기반으로 레시피를 추천해드려요.
              </p>
            </div>
            <QuickActions onSelect={handleSend} disabled={isLoading} />
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {messages.map((msg) => (
              <ChatMessageBubble key={msg.id} message={msg} />
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="rounded-2xl rounded-bl-md bg-muted px-4 py-2.5 text-sm text-muted-foreground">
                  생각하는 중...
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {!isEmpty && (
        <div className="px-4 pb-2">
          <QuickActions onSelect={handleSend} disabled={isLoading} />
        </div>
      )}

      <ChatInput onSend={handleSend} disabled={isLoading} />
    </div>
  );
}
