import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { supabase } from '../lib/supabase';
import type { User } from '@supabase/supabase-js';

export default function Home() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    checkUser();
  }, []);

  async function checkUser() {
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      setUser(user);
    } catch (error) {
      console.error('Error fetching user:', error);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-white">Loading...</div>
      </div>
    );
  }

  if (user) {
    // User is logged in, redirect to dashboard
    router.push('/dashboard');
    return null;
  }

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4">
      <div className="text-center max-w-2xl">
        {/* Logo/Brand */}
        <h1 className="text-6xl font-bold text-white mb-4">
          Intel<span className="text-gray-400">Forge</span>
        </h1>
        
        <p className="text-xl text-gray-400 mb-8">
          Technology Intelligence Platform
        </p>

        <p className="text-gray-500 mb-12">
          AI-powered research and analysis for emerging technologies, patents, and innovation tracking.
        </p>

        {/* CTA Buttons */}
        <div className="flex gap-4 justify-center">
          <button
            onClick={() => router.push('/auth')}
            className="px-8 py-4 bg-white text-black rounded-lg font-medium hover:bg-gray-200 transition-colors text-lg"
          >
            Get Started
          </button>
          <button
            onClick={() => router.push('/auth')}
            className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-lg font-medium hover:bg-white hover:text-black transition-colors text-lg"
          >
            Sign In
          </button>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          <div className="text-center">
            <div className="text-4xl mb-4">🔍</div>
            <h3 className="text-white font-semibold mb-2">AI-Powered Search</h3>
            <p className="text-gray-500 text-sm">
              Intelligent research paper and patent discovery
            </p>
          </div>
          <div className="text-center">
            <div className="text-4xl mb-4">📊</div>
            <h3 className="text-white font-semibold mb-2">Real-Time Analysis</h3>
            <p className="text-gray-500 text-sm">
              Automated data collection and classification
            </p>
          </div>
          <div className="text-center">
            <div className="text-4xl mb-4">🚀</div>
            <h3 className="text-white font-semibold mb-2">Innovation Tracking</h3>
            <p className="text-gray-500 text-sm">
              Monitor emerging technologies and startups
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-16 text-gray-600 text-sm">
          <p>© 2025 IntelForge. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
}