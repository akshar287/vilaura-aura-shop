import React, { createContext, useContext, useEffect, useState } from 'react';


// import { User, Session } from '@supabase/supabase-js'; // Removed Supabase dependency
// import { supabase } from '@/integrations/supabase/client'; // Removed Supabase dependency

// Mock types to replace Supabase types
export interface User {
  id: string;
  email?: string;
  user_metadata?: {
    first_name?: string;
    last_name?: string;
  };
  created_at?: string;
}

export interface Session {
  user: User;
  access_token: string;
}

interface AuthContextType {
  user: User | null;
  session: Session | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<{ error: any }>;
  signUp: (email: string, password: string, firstName?: string, lastName?: string) => Promise<{ error: any }>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(false); // Default to false to unblock UI



  const signIn = async (email: string, password: string) => {
    try {
      const response = await fetch('/api/users/login',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password }),
        });

      const data = await response.json();

      if (!response.ok) {
        return { error: { message: data.message || 'Login failed' } };
      }

      // Login success
      const userData = {
        id: data.user.id,
        email: data.user.email,
        user_metadata: {
          first_name: data.user.firstName,
          last_name: data.user.lastName
        }
      };
      const sessionData = {
        user: userData,
        access_token: 'local-session-active', // Simplified for local dev
      };

      setUser(userData);
      setSession(sessionData);
      localStorage.setItem('user_session', JSON.stringify(sessionData));

      return { error: null };
    } catch (err) {
      console.error('Login error:', err);
      return { error: { message: 'Network error. Ensure backend is running.' } };
    }
  };

  const signUp = async (email: string, password: string, firstName?: string, lastName?: string) => {
    try {
      const response = await fetch('/api/users/signup',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password, firstName, lastName }),
        });

      const data = await response.json();

      if (!response.ok) {
        return { error: { message: data.message || 'Signup failed' } };
      }

      // Signup success - auto login
      const userData = {
        id: data.user.id,
        email: data.user.email,
        user_metadata: {
          first_name: data.user.firstName,
          last_name: data.user.lastName
        }
      };
      const sessionData = {
        user: userData,
        access_token: 'local-session-active',
      };

      setUser(userData);
      setSession(sessionData);
      localStorage.setItem('user_session', JSON.stringify(sessionData));

      return { error: null };
    } catch (err) {
      console.error('Signup error:', err);
      return { error: { message: 'Network error. Ensure backend is running.' } };
    }
  };

  const signOut = async () => {
    setUser(null);
    setSession(null);
    localStorage.removeItem('user_session');
  };

  // Restore session on load
  useEffect(() => {
    const storedSession = localStorage.getItem('user_session');
    if (storedSession) {
      try {
        const parsedSession = JSON.parse(storedSession);
        setUser(parsedSession.user);
        setSession(parsedSession);
      } catch (e) {
        console.error('Failed to parse stored session');
        localStorage.removeItem('user_session');
      }
    }
    setLoading(false);
  }, []);

  const value: AuthContextType = {
    user,
    session,
    loading,
    signIn,
    signUp,
    signOut,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};