'use client';

import { useState, useEffect, useRef } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { Mic, Loader2, Send, Bot, AlertTriangle, X, MicOff } from 'lucide-react';

import { Button } from './ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from './ui/dialog';
import { Input } from './ui/input';
import { getVoiceNavigationAction } from '@/lib/actions';
import { useToast } from '@/hooks/use-toast';

export function VoiceNavigator() {
  const [isOpen, setIsOpen] = useState(false);
  const [command, setCommand] = useState('');
  const [loading, setLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const { toast } = useToast();
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      toast({
        variant: 'destructive',
        title: 'Voice Recognition Not Supported',
        description: 'Your browser does not support speech recognition.',
      });
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.lang = 'en-US';
    recognition.interimResults = false;

    recognition.onstart = () => {
      setIsListening(true);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setCommand(transcript);
      handleCommandSubmit(transcript);
    };

    recognition.onerror = (event: any) => {
      console.error('Speech recognition error:', event.error);
      toast({
        variant: 'destructive',
        title: 'Voice Recognition Error',
        description:
          event.error === 'not-allowed'
            ? 'Microphone access denied.'
            : 'An error occurred during speech recognition.',
      });
      setIsListening(false);
    };

    recognitionRef.current = recognition;
  }, [toast]);

  const handleCommandSubmit = async (text?: string) => {
    const finalCommand = text || command;
    if (!finalCommand.trim()) return;
    setLoading(true);

    const result = await getVoiceNavigationAction({
      voiceCommand: finalCommand,
      currentScreen: pathname,
    });

    if ('error' in result) {
      toast({
        variant: 'destructive',
        title: 'Voice Command Failed',
        description: result.error,
      });
    } else {
      if (result.action === 'navigate' && result.targetScreen) {
        const targetPath = result.targetScreen.startsWith('/')
          ? result.targetScreen
          : `/dashboard/${result.targetScreen}`;

        const pathMap: { [key: string]: string } = {
          '/dashboard/diagnose': '/dashboard/diagnose',
          '/dashboard/disease': '/dashboard/diagnose',
          '/dashboard/market': '/dashboard/market-prices',
          '/dashboard/prices': '/dashboard/market-prices',
          '/dashboard/advisory': '/dashboard/advisory',
          '/dashboard/schemes': '/dashboard/schemes',
          '/dashboard/home': '/dashboard',
        };

        const resolvedPath = pathMap[targetPath] || null;

        if (resolvedPath) {
          router.push(resolvedPath);
          setIsOpen(false);
        } else {
          toast({
            title: 'Navigation Error',
            description: `Could not find a screen named "${result.targetScreen}".`,
          });
        }
      } else {
        toast({
          title: 'Command Understood',
          description: `Action: ${result.action}. This feature is under development.`,
        });
      }
    }
    setCommand('');
    setLoading(false);
  };
  
  const toggleListening = () => {
    if (!recognitionRef.current) return;
    if (isListening) {
      recognitionRef.current.stop();
    } else {
      recognitionRef.current.start();
    }
  };

  return (
    <>
      <Button
        size="icon"
        className="fixed bottom-6 right-6 h-16 w-16 rounded-full shadow-lg"
        onClick={() => setIsOpen(true)}
      >
        <Mic className="h-8 w-8" />
      </Button>
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="font-headline flex items-center gap-2">
              <Bot /> Voice Assistant
            </DialogTitle>
            <DialogDescription>
              Speak your command or type it below. For example, "Go to disease
              diagnosis" or "Show me market prices".
            </DialogDescription>
          </DialogHeader>
          <div className="flex items-center gap-2">
            <Input
              placeholder={isListening ? 'Listening...' : 'Type your command...'}
              value={command}
              onChange={(e) => setCommand(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleCommandSubmit();
              }}
              disabled={loading || isListening}
            />
             <Button
              size="icon"
              onClick={toggleListening}
              disabled={loading}
              variant={isListening ? 'destructive' : 'default'}
            >
              {isListening ? (
                <MicOff className="h-4 w-4" />
              ) : (
                <Mic className="h-4 w-4" />
              )}
            </Button>
            <Button
              size="icon"
              onClick={() => handleCommandSubmit()}
              disabled={loading || !command.trim()}
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Send className="h-4 w-4" />
              )}
            </Button>
          </div>
          <DialogFooter>
            <p className="text-xs text-muted-foreground">
              Powered by GenAI for voice navigation.
            </p>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
