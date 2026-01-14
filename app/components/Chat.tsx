'use client';

import { useEffect, useRef, useState, FormEvent, ChangeEvent } from 'react';
import ChatHeader from './ChatHeader';
import ChatInput from './ChatInput';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  structured?: {
    answer: string;
    confidence: number;
    sources?: string[];
  };
}

export default function Chat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, { role: 'user', content: input }],
        }),
      });

      const data = await res.json();

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: data.answer,
        structured: data,
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="flex flex-col h-screen">
      <ChatHeader />

      {/* Messages container */}
      <div className="flex-1 overflow-y-auto">
        {messages.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <div className="text-center px-4">
              <h2 className="text-2xl font-semibold text-gray-700 mb-2">
                Welcome to AI Chat
              </h2>
              <p className="text-gray-500">
                Start a conversation by typing a message below
              </p>
            </div>
          </div>
        ) : (
          <div>
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex w-full py-6 ${message.role === 'user' ? 'bg-white' : 'bg-gray-50'}`}
              >
                <div className="max-w-3xl mx-auto w-full px-4 flex gap-6">
                  <div className="flex-shrink-0">
                    <div
                      className={`w-8 h-8 rounded-sm flex items-center justify-center text-white font-semibold ${
                        message.role === 'user' ? 'bg-purple-600' : 'bg-green-600'
                      }`}
                    >
                      {message.role === 'user' ? 'U' : 'AI'}
                    </div>
                  </div>
                  <div className="flex-1 space-y-2 overflow-hidden">
                    <div className="text-gray-800 leading-relaxed whitespace-pre-wrap break-words">
                      {message.content}
                    </div>
                    {message.structured && (
                      <div className="mt-2 text-sm text-gray-500 border-t pt-2">
                        <span className="font-medium">Confidence:</span> {message.structured.confidence}%
                        {message.structured.sources && message.structured.sources.length > 0 && (
                          <div className="mt-1">
                            <span className="font-medium">Sources:</span> {message.structured.sources.join(', ')}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex w-full py-6 bg-gray-50">
                <div className="max-w-3xl mx-auto w-full px-4 flex gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 rounded-sm flex items-center justify-center text-white font-semibold bg-green-600">
                      AI
                    </div>
                  </div>
                  <div className="flex-1 space-y-2">
                    <div className="flex space-x-2">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-100"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-200"></div>
                    </div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Input area */}
      <ChatInput
        input={input}
        handleInputChange={handleInputChange}
        handleSubmit={handleSubmit}
        isLoading={isLoading}
      />
    </div>
  );
}
