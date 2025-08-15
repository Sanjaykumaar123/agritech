
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/logo';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="absolute top-0 left-0 w-full z-10 p-4 sm:p-6">
        <div className="container mx-auto flex items-center justify-between">
          <Logo />
          <Button asChild variant="secondary" className="hidden sm:flex">
            <Link href="/dashboard">
              Go to Dashboard
              <ArrowRight />
            </Link>
          </Button>
        </div>
      </header>
      <main className="flex-1 relative">
        <div className="absolute inset-0">
          <Image
            src="https://placehold.co/1920x1080.png"
            alt="Paddy fields"
            fill
            className="object-cover"
            data-ai-hint="paddy fields"
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>
        <div className="relative z-10 flex min-h-full items-center justify-center text-center">
          <div className="container mx-auto px-4 text-white">
            <h1 className="text-4xl font-headline font-bold drop-shadow-md sm:text-5xl md:text-7xl">
              Welcome to KisanMitra
            </h1>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-white/90 drop-shadow-sm md:text-xl">
              Your AI-powered assistant for modern, sustainable, and profitable
              farming.
            </p>
            <div className="mt-8 flex justify-center gap-4">
              <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                <Link href="/dashboard">
                  Enter Dashboard
                  <ArrowRight />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
