import '../styles/globals.css';
import type { AppProps } from 'next/app';
import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { supabase } from '../lib/supabase';

export default function App({ Component, pageProps }: AppProps) {
  const router = useRouter();

  useEffect(() => {
    // Check active sessions and sets the user
    const { data: authListener } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'SIGNED_IN') {
        // User signed in
        console.log('User signed in');
      }
      
      if (event === 'SIGNED_OUT') {
        // User signed out
        console.log('User signed out');
        router.push('/auth');
      }
      
      if (event === 'PASSWORD_RECOVERY') {
        // Handle password recovery
        router.push('/reset-password');
      }
    });

    return () => {
      authListener?.subscription.unsubscribe();
    };
  }, [router]);

  return <Component {...pageProps} />;
}