'use client';

import { useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { Mic, Loader2, Send, Bot, AlertTriangle, X } from 'lucide-react';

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
  const router = useRouter();
  const pathname = usePathname();
  const { toast } = useToast();

  const handleCommandSubmit = async () => {
    if (!command.trim()) return;
    setLoading(true);

    const result = await getVoiceNavigationAction({
      voiceCommand: command,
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

        // A simple map to handle variations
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
              placeholder="Type your command..."
              value={command}
              onChange={(e) => setCommand(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleCommandSubmit();
              }}
              disabled={loading}
            />
            <Button
              size="icon"
              onClick={handleCommandSubmit}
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
