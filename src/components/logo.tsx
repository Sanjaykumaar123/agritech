import { Leaf } from 'lucide-react';

export function Logo() {
  return (
    <div className="flex items-center gap-2">
      <Leaf className="h-8 w-8 text-primary" />
      <h1 className="text-2xl font-bold font-headline text-primary-foreground dark:text-primary">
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
