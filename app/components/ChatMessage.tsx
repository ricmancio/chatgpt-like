import { UIMessage } from 'ai';

interface ChatMessageProps {
  message: UIMessage;
}

export default function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === 'user';

  // Extract text content from parts
  const textContent = message.parts
    ?.filter((part) => part.type === 'text')
    .map((part) => part.text)
    .join('') || '';

  return (
    <div className={`flex w-full py-6 ${isUser ? 'bg-white' : 'bg-gray-50'}`}>
      <div className="max-w-3xl mx-auto w-full px-4 flex gap-6">
        {/* Avatar */}
        <div className="flex-shrink-0">
          <div
            className={`w-8 h-8 rounded-sm flex items-center justify-center text-white font-semibold ${
              isUser ? 'bg-purple-600' : 'bg-green-600'
            }`}
          >
            {isUser ? 'U' : 'AI'}
          </div>
        </div>

        {/* Message content */}
        <div className="flex-1 space-y-2 overflow-hidden">
          <div className="text-gray-800 leading-relaxed whitespace-pre-wrap break-words">
            {textContent}
          </div>
        </div>
      </div>
    </div>
  );
}
