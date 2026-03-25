import React, { createContext, useContext, useEffect, useState } from 'react';
import { createClient } from '@supabase/supabase-js';
import { User } from '../types';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('❌ Missing Supabase environment variables');
}

const supabase = createClient(supabaseUrl, supabaseAnonKey);

interface AuthContextType {
  user: User | null;
  loading: boolean;
  error: string | null;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, firstName: string, lastName: string, role: string) => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Just check if there's a session, don't load profile on init
    const checkSession = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        console.log('✅ Session check complete', session?.user?.email ? 'logged in' : 'not logged in');
      } catch (err) {
        console.error('Session check error:', err);
      }
    };

    checkSession();

    // Subscribe to auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (_event, session) => {
      if (session?.user?.id) {
        try {
          // Safely try to fetch user profile
          const { data: userRecord, error: fetchError } = await supabase
            .from('users')
            .select('id, email, role, profiles(first_name, last_name, avatar_url)')
            .eq('id', session.user.id)
            .single();

          if (!fetchError && userRecord) {
            const profiles = Array.isArray(userRecord.profiles) ? userRecord.profiles[0] : userRecord.profiles || {};
            setUser({
              id: userRecord.id,
              email: userRecord.email,
              role: userRecord.role,
              profile: {
                firstName: profiles.first_name || '',
                lastName: profiles.last_name || '',
                avatar: profiles.avatar_url,
              },
            });
            console.log('✅ User loaded:', userRecord.email);
          } else {
            // Tables might not exist yet, just set user from session
            setUser({
              id: session.user.id,
              email: session.user.email || '',
              role: 'student',
              profile: { firstName: '', lastName: '', avatar: undefined },
            });
          }
        } catch (err) {
          console.error('Profile load error:', err);
          // Fall back to session data
          setUser({
            id: session.user.id,
            email: session.user.email || '',
            role: 'student',
            profile: { firstName: '', lastName: '', avatar: undefined },
          });
        }
      } else {
        setUser(null);
      }
    });

    return () => subscription?.unsubscribe();
  }, []);

  const signIn = async (email: string, password: string) => {
    try {
      setError(null);
      setLoading(true);
      console.log('🔑 Signing in:', email);
      
      const { data, error: signInError } = await supabase.auth.signInWithPassword({ email, password });

      if (signInError) {
        throw new Error(signInError.message || 'Invalid email or password');
      }

      if (!data.session) {
        throw new Error('Sign in failed - no session');
      }

      console.log('✅ Signed in');
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Sign in failed';
      console.error('❌ Sign in error:', msg);
      setError(msg);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const signUp = async (email: string, password: string, firstName: string, lastName: string, role: string) => {
    try {
      setError(null);
      console.log('📝 Creating account:', email);
      
      const { data: authData, error: signUpError } = await supabase.auth.signUp({ email, password });

      if (signUpError) {
        const msg = signUpError.message || 'Failed to create account';
        setError(msg);
        throw new Error(msg);
      }

      if (!authData.user?.id) {
        throw new Error('Account creation failed');
      }

      console.log('✅ Account created, creating profile...');

      const { error: userError } = await supabase
        .from('users')
        .insert({ id: authData.user.id, email, role, is_active: true });

      if (userError) throw new Error('Failed to create user record');

      const { error: profileError } = await supabase
        .from('profiles')
        .insert({ id: authData.user.id, first_name: firstName, last_name: lastName });

      if (profileError) throw new Error('Failed to create profile');

      console.log(' Profile created successfully');
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Sign up failed';
      setError(msg);
      throw err;
    }
  };

  const signOut = async () => {
    try {
      setError(null);
      console.log('👋 Signing out...');
      
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      
      setUser(null);
      console.log('✅ Signed out');
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Sign out failed';
      setError(msg);
      throw err;
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, error, signIn, signUp, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};