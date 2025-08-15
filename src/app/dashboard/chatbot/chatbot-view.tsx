'use client';

import { useState, useRef, useEffect } from 'react';
import { Bot, Loader2, Send, User, Sparkles } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import { chatAction } from '@/lib/actions';

type Message = {
  role: 'user' | 'model';
  content: { text: string }[];
};

export function ChatbotView() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({
        top: scrollAreaRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage: Message = {
      role: 'user',
      content: [{ text: input }],
    };

    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput('');
    setLoading(true);

    try {
      const result = await chatAction({ history: newMessages });
      if ('error' in result) {
        const errorMessage: Message = {
          role: 'model',
          content: [{ text: `Error: ${result.error}` }],
        };
        setMessages([...newMessages, errorMessage]);
      } else {
        const modelMessage: Message = {
          role: 'model',
          content: [{ text: result.message }],
        };
        setMessages([...newMessages, modelMessage]);
      }
    } catch (error) {
      const errorMessage: Message = {
        role: 'model',
        content: [{ text: 'An unexpected error occurred.' }],
      };
      setMessages([...newMessages, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-card border rounded-lg">
      <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
        <div className="space-y-6">
          {messages.length === 0 && (
            <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground p-8">
               <Sparkles className="h-16 w-16 mb-4 text-primary" />
               <h2 className="text-2xl font-bold font-headline mb-2">AI Assistant</h2>
               <p>Ask me anything! For example: "How to improve soil quality?" or "Tell me about the PM-KISAN scheme."</p>
            </div>
          )}
          {messages.map((msg, index) => (
            <div
              key={index}
              className={cn(
                'flex items-start gap-4',
                msg.role === 'user' ? 'justify-end' : ''
              )}
            >
              {msg.role === 'model' && (
                <div className="p-2 rounded-full bg-primary/10 text-primary">
                  <Bot />
                </div>
              )}
              <div
                className={cn(
                  'max-w-prose p-3 rounded-lg',
                  msg.role === 'user'
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted'
                )}
              >
                <p>{msg.content[0].text}</p>
              </div>
              {msg.role === 'user' && (
                <div className="p-2 rounded-full bg-accent/20 text-accent-foreground">
                  <User />
                </div>
              )}
            </div>
          ))}
          {loading && (
            <div className="flex items-start gap-4">
              <div className="p-2 rounded-full bg-primary/10 text-primary">
                <Bot />
              </div>
              <div className="max-w-prose p-3 rounded-lg bg-muted flex items-center">
                <Loader2 className="h-5 w-5 animate-spin" />
              </div>
            </div>
          )}
        </div>
      </ScrollArea>
      <div className="p-4 border-t">
        <form onSubmit={handleSubmit} className="flex items-center gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your message..."
            disabled={loading}
          />
          <Button type="submit" disabled={loading || !input.trim()}>
            {loading ? (
              <Loader2 className="animate-spin" />
            ) : (
              <Send />
            )}
            <span className="sr-only">Send</span>
          </Button>
        </form>
      </div>
    </div>
  );
}
