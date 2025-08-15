import { Button } from '@/components/ui/button';
import { Logo } from '@/components/logo';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <div className="relative min-h-screen w-full">
      <Image
        src="https://placehold.co/1920x1080.png"
        data-ai-hint="farm field sunrise"
        alt="Farm background"
        fill
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-black/20" />
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center p-4 text-center text-white">
        <div className="mb-8">
          <Logo />
        </div>
        <h1 className="font-headline text-4xl font-bold md:text-6xl">
          Empowering Farmers with AI
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-slate-200 md:text-xl">
          Your voice-first, hyperlocal farming assistant for disease diagnosis,
          market prices, and personalized advice.
        </p>
        <Button asChild size="lg" className="mt-8">
          <Link href="/dashboard">
            Get Started
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </Button>
      </div>
    </div>
  );
}
