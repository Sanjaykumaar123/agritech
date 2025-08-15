'use client';

import { useState, useRef, useEffect } from 'react';
import { Bot, Loader2, Send, User, Sparkles, AlertCircle, Volume2, Play } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import { chatAction, textToSpeechAction } from '@/lib/actions';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useToast } from '@/hooks/use-toast';

type MessageContent =
  | { text: string }
  | {
      toolRequest: { name: string; input: any };
    }
  | {
      toolResponse: { name: string; output: any };
    };

type Message = {
  role: 'user' | 'model' | 'tool';
  content: MessageContent[];
};

export function ChatbotView() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [audioLoading, setAudioLoading] = useState<number | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const scrollToBottom = () => {
    setTimeout(() => {
      if (scrollAreaRef.current) {
        const viewport = scrollAreaRef.current.querySelector(
          '[data-radix-scroll-area-viewport]'
        );
        if (viewport) {
          viewport.scrollTo({
            top: viewport.scrollHeight,
            behavior: 'smooth',
          });
        }
      }
    }, 100);
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() && messages.length > 0 && messages[messages.length-1].role !== 'tool') return;

    const userMessage: Message = {
      role: 'user',
      content: [{ text: input }],
    };

    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput('');
    setLoading(true);

    try {
      let currentHistory = newMessages;
      let needsAnotherTurn = true;
      
      while(needsAnotherTurn) {
        needsAnotherTurn = false;
        const result = await chatAction({ history: currentHistory });

        if ('error' in result) {
          const errorMessage: Message = {
            role: 'model',
            content: [{ text: `Error: ${result.error}` }],
          };
          setMessages([...currentHistory, errorMessage]);
          return;
        }

        const modelMessage = result.message as any;
        currentHistory = [...currentHistory, modelMessage];
        
        const modelUIMessage: Message = {
          role: 'model',
          content: modelMessage.content.filter(
            (c: any) => c.text !== undefined
          ),
        };
        if (modelUIMessage.content.length > 0) {
           setMessages(prev => [...prev, modelUIMessage]);
        }
        
        const toolRequestContent = modelMessage.content.find(
          (c: any) => c.toolRequest
        );

        if (toolRequestContent) {
          needsAnotherTurn = true;
          const { name, input } = toolRequestContent.toolRequest;
          const toolResult = await chatAction({
            history: [
              ...currentHistory,
              {
                role: 'tool',
                content: [{ text: `Calling tool ${name}`}], 
              },
            ],
          });

          let output;
          if('error' in toolResult) {
            output = { error: toolResult.error };
          } else {
            const toolResponseMessage = (toolResult.message as any).content.find((c:any) => c.toolResponse);
            output = toolResponseMessage?.toolResponse?.output || { error: 'Tool execution failed' };
          }

          const toolResponseMessage: Message = {
            role: 'tool',
            content: [
              {
                toolResponse: {
                  name,
                  output,
                },
              },
            ],
          };
          currentHistory = [...currentHistory, toolResponseMessage];
        }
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

  const handlePlayAudio = async (text: string, index: number) => {
    setAudioLoading(index);
    try {
      const result = await textToSpeechAction({ text });
      if ('error' in result) {
        toast({
          variant: 'destructive',
          title: 'Text-to-Speech Failed',
          description: result.error,
        });
      } else {
        if (audioRef.current) {
          audioRef.current.src = result.audio;
          audioRef.current.play();
        }
      }
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Audio Playback Error',
        description: 'Failed to generate or play audio.',
      });
    } finally {
      setAudioLoading(null);
    }
  };


  const renderContent = (content: MessageContent, index: number, role: string) => {
    if ('text' in content) {
      return (
        <div className="flex items-center gap-2">
          <p>{content.text}</p>
          {role === 'model' && content.text && (
            <Button
              size="icon"
              variant="ghost"
              className="h-6 w-6 shrink-0"
              onClick={() => handlePlayAudio(content.text, index)}
              disabled={audioLoading === index}
            >
              {audioLoading === index ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Volume2 className="h-4 w-4" />
              )}
            </Button>
          )}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="flex flex-col h-full bg-card border rounded-lg">
      <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
        <div className="space-y-6">
          {messages.length === 0 && (
             <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground p-8">
               <Sparkles className="h-16 w-16 mb-4 text-primary" />
               <h2 className="text-2xl font-bold font-headline mb-2">Upgraded AI Assistant</h2>
               <p className='mb-4'>I can now use tools to help you better! For example, try asking:</p>
               <div className='flex flex-col gap-2 text-left text-sm'>
                  <p>"What is the current price of Wheat in Delhi?"</p>
                  <p>"Give me advice for growing cotton in Punjab with sunny weather."</p>
                  <p>"How do I check my plant for diseases?"</p>
               </div>
            </div>
          )}
          {messages.map((msg, index) => {
            const renderableContent = msg.content.filter(c => !('toolResponse' in c) && !('toolRequest' in c));
            if (renderableContent.length === 0) return null;

            return (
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
                    'max-w-prose p-3 rounded-lg flex flex-col gap-2',
                    msg.role === 'user'
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted'
                  )}
                >
                  {renderableContent.map((content, i) => (
                    <div key={i}>{renderContent(content, index, msg.role)}</div>
                  ))}
                </div>
                {msg.role === 'user' && (
                  <div className="p-2 rounded-full bg-accent/20 text-accent-foreground">
                    <User />
                  </div>
                )}
              </div>
            )
          })}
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
            placeholder="Ask the AI assistant..."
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
      <audio ref={audioRef} className="hidden" />
    </div>
  );
}
