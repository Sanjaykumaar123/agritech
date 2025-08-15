import { Leaf } from 'lucide-react';

export function Logo() {
  return (
    <div className="flex items-center gap-2">
      <div className="bg-white/20 p-2 rounded-lg border border-white/30">
        <Leaf className="h-8 w-8 text-accent" />
      </div>
      <h1 className="text-2xl font-bold font-headline text-white drop-shadow-md">
        KisanMitra
      </h1>
    </div>
  );
}

export function SidebarLogo() {
  return (
    <div className="flex items-center gap-2">
      <Leaf className="h-6 w-6 text-primary" />
      <h1 className="text-xl font-bold font-headline text-primary">
        KisanMitra
      </h1>
    </div>
  );
}
