'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { onAuthChange, getUserProfile } from '@/lib/firebase/auth';
import type { User as FirebaseUser } from 'firebase/auth';
import type { User, UserRole } from '@/types';
import { useRouter } from 'next/navigation';

interface AuthContextType {
  firebaseUser: FirebaseUser | null;
  user: User | null;
  role: UserRole | null;
  loading: boolean;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  firebaseUser: null,
  user: null,
  role: null,
  loading: true,
  signOut: async () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthChange(async (fUser) => {
      setFirebaseUser(fUser);
      if (fUser) {
        try {
          const profile = await getUserProfile(fUser.uid);
          setUser(profile);
        } catch (error) {
          console.error('Error fetching user profile:', error);
          setUser(null);
        }
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const signOut = async () => {
    const { signOut: firebaseSignOut } = await import('@/lib/firebase/auth');
    await firebaseSignOut();
    router.push('/login');
  };

  return (
    <AuthContext.Provider value={{ firebaseUser, user, role: user?.role ?? null, loading, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
