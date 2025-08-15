import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Logo } from '@/components/logo';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center p-4">
      <div className="absolute inset-0 z-0">
        <Image
          src="https://placehold.co/1920x1080.png"
          alt="Lush green fields"
          fill
          className="object-cover"
          data-ai-hint="tea plantation"
        />
        <div className="absolute inset-0 bg-black/30" />
      </div>
      <Card className="relative z-10 w-full max-w-md bg-white/10 text-white backdrop-blur-sm border-white/20">
        <CardContent className="flex flex-col items-center justify-center p-8 text-center">
          <Logo />
          <h1 className="mt-6 text-4xl font-headline font-bold drop-shadow-md sm:text-5xl">
            Welcome to KisanMitra
          </h1>
          <p className="mt-4 max-w-xs text-lg text-white/90 drop-shadow-sm">
            Your AI-powered assistant for modern, sustainable, and profitable
            farming.
          </p>
          <Button
            asChild
            size="lg"
            className="mt-8 bg-accent hover:bg-accent/90 text-accent-foreground"
          >
            <Link href="/dashboard">
              Enter Dashboard
              <ArrowRight />
            </Link>
          </Button>
        </CardContent>
      </Card>
    </main>
  );
}
