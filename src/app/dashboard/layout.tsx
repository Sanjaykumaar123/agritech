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
        <main className="flex-1 p-4 md:p-6">{children}</main>
        <VoiceNavigator />
      </div>
    </DashboardSidebar>
  );
}
