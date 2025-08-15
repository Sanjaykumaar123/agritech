
'use client';

import { auth } from '@/lib/firebase';
import { useAuthState } from 'react-firebase-hooks/auth';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, createContext, useContext, ReactNode } from 'react';
import type { User } from 'firebase/auth';

interface AuthContextType {
  user: User | null | undefined;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, loading] = useAuthState(auth);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (loading) return; // Wait until loading is complete

    const isAuthPage = pathname === '/';
    const isDashboardPage = pathname.startsWith('/dashboard');

    if (!user && isDashboardPage) {
      // If user is not logged in and tries to access dashboard, redirect to home
      router.push('/');
    } else if (user && isAuthPage) {
      // If user is logged in and on the home page, redirect to dashboard
      router.push('/dashboard');
    }
  }, [user, loading, router, pathname]);

  // Children are rendered regardless of loading state to prevent UI flicker
  // and allow public/protected route handling within the pages themselves.
  return (
    <AuthContext.Provider value={{ user, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
