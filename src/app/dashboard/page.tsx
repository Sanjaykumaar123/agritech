
'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { navLinks } from '@/lib/nav-links';
import Link from 'next/link';
import { useAuth } from '@/components/auth-provider';

export default function DashboardPage() {
  const { user } = useAuth();

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-headline text-3xl font-bold">
          Welcome, {user?.displayName?.split(' ')[0] || 'Farmer'}!
        </h1>
        <p className="text-muted-foreground">
          Here's your farm's command center. Access tools and insights to help
          you grow.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {navLinks
          .filter((link) => link.href !== '/dashboard')
          .map((link) => (
            <Link href={link.href} key={link.href} className="group">
              <Card className="flex h-full flex-col justify-between transition-all group-hover:border-primary group-hover:shadow-lg">
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <div className="rounded-lg bg-primary/10 p-3 text-primary">
                      <link.icon className="h-8 w-8" />
                    </div>
                    <CardTitle className="font-headline text-xl">
                      {link.label}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Access the {link.label.toLowerCase()} section.
                  </p>
                </CardContent>
              </Card>
            </Link>
          ))}
      </div>
    </div>
  );
}
