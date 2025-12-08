import { useEffect, useState } from 'react';
import { supabase, signOut } from '../lib/supabase';
import { useRouter } from 'next/router';
import type { User } from '@supabase/supabase-js';

export default function Dashboard() {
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
      
      if (user) {
        setUser(user);
      } else {
        router.push('/auth');
      }
    } catch (error) {
      console.error('Error fetching user:', error);
      router.push('/auth');
    } finally {
      setLoading(false);
    }
  }

  async function handleSignOut() {
    try {
      await signOut();
      router.push('/auth');
    } catch (error) {
      console.error('Error signing out:', error);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <svg
            className="animate-spin h-12 w-12 text-white mx-auto mb-4"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            ></circle>
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            ></path>
          </svg>
          <p className="text-white">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <header className="border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <h1 className="text-2xl font-bold text-white">
              Intel<span className="text-gray-400">Forge</span>
            </h1>
            <button
              onClick={handleSignOut}
              className="px-4 py-2 bg-white text-black rounded-lg hover:bg-gray-200 transition-colors font-medium"
            >
              Sign Out
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid gap-6">
          {/* Welcome Card */}
          <div className="bg-white rounded-lg p-8 shadow-lg">
            <h2 className="text-3xl font-bold text-black mb-2">
              Welcome to IntelForge! 👋
            </h2>
            <p className="text-gray-600">
              You're successfully authenticated and ready to explore.
            </p>
          </div>

          {/* User Info Card */}
          <div className="bg-white rounded-lg p-8 shadow-lg">
            <h3 className="text-xl font-bold text-black mb-4">Your Account</h3>
            <div className="space-y-3">
              <div>
                <label className="text-sm font-medium text-gray-500">Email</label>
                <p className="text-black font-medium">{user?.email}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">User ID</label>
                <p className="text-black font-mono text-sm">{user?.id}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">Account Created</label>
                <p className="text-black">
                  {user?.created_at
                    ? new Date(user.created_at).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })
                    : 'N/A'}
                </p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">Last Sign In</label>
                <p className="text-black">
                  {user?.last_sign_in_at
                    ? new Date(user.last_sign_in_at).toLocaleString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })
                    : 'N/A'}
                </p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">Email Confirmed</label>
                <p className="text-black">
                  {user?.email_confirmed_at ? (
                    <span className="text-green-600 font-medium">✓ Verified</span>
                  ) : (
                    <span className="text-yellow-600 font-medium">⚠ Pending</span>
                  )}
                </p>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-lg p-6 shadow-lg">
              <div className="text-gray-500 text-sm font-medium mb-2">Projects</div>
              <div className="text-3xl font-bold text-black">0</div>
              <div className="text-gray-400 text-sm mt-1">No projects yet</div>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-lg">
              <div className="text-gray-500 text-sm font-medium mb-2">Team Members</div>
              <div className="text-3xl font-bold text-black">1</div>
              <div className="text-gray-400 text-sm mt-1">Just you for now</div>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-lg">
              <div className="text-gray-500 text-sm font-medium mb-2">Storage Used</div>
              <div className="text-3xl font-bold text-black">0 MB</div>
              <div className="text-gray-400 text-sm mt-1">Unlimited available</div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-lg p-8 shadow-lg">
            <h3 className="text-xl font-bold text-black mb-4">Quick Actions</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <button className="p-4 border-2 border-gray-200 rounded-lg hover:border-black hover:bg-gray-50 transition-all text-left">
                <div className="text-2xl mb-2">📊</div>
                <div className="font-medium text-black">View Analytics</div>
                <div className="text-sm text-gray-500">Track your progress</div>
              </button>
              <button className="p-4 border-2 border-gray-200 rounded-lg hover:border-black hover:bg-gray-50 transition-all text-left">
                <div className="text-2xl mb-2">⚙️</div>
                <div className="font-medium text-black">Settings</div>
                <div className="text-sm text-gray-500">Manage preferences</div>
              </button>
              <button className="p-4 border-2 border-gray-200 rounded-lg hover:border-black hover:bg-gray-50 transition-all text-left">
                <div className="text-2xl mb-2">👥</div>
                <div className="font-medium text-black">Team</div>
                <div className="text-sm text-gray-500">Invite members</div>
              </button>
              <button className="p-4 border-2 border-gray-200 rounded-lg hover:border-black hover:bg-gray-50 transition-all text-left">
                <div className="text-2xl mb-2">📚</div>
                <div className="font-medium text-black">Documentation</div>
                <div className="text-sm text-gray-500">Learn more</div>
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}