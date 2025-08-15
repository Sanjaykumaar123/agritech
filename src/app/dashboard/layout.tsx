import { DashboardSidebar } from '@/components/dashboard-sidebar';
import { VoiceNavigator } from '@/components/voice-navigator';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <DashboardSidebar>
      <div className="relative flex min-h-screen flex-col">
        <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm md:px-6">
          <h1 className="font-headline text-xl font-semibold">Dashboard</h1>
        </header>
        <main className="flex-1 p-4 md:p-6">{children}</main>
        <VoiceNavigator />
      </div>
    </DashboardSidebar>
  );
}
