import { ChatbotView } from './chatbot-view';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'KisanMitra | AI Chatbot',
  description: 'Chat with our AI assistant for farming queries.',
};

export default function ChatbotPage() {
  return (
    <div className="flex flex-col gap-6 h-[calc(100vh-5rem)]">
      <div>
        <h1 className="font-headline text-3xl font-bold">
          AI Farming Assistant
        </h1>
        <p className="text-muted-foreground">
          Ask me anything about farming, crops, and government schemes.
        </p>
      </div>
      <ChatbotView />
    </div>
  );
}
