'use client';

import { useAccount } from 'wagmi';
import { UserCircleIcon, PencilIcon } from '@heroicons/react/24/outline';

export function ProfileView() {
  const { address } = useAccount();

  // Mock profile data (in production, fetch from blockchain/IPFS)
  const profile = {
    name: 'John Doe',
    bio: 'Passionate about building meaningful connections and personal growth. Love hiking, reading philosophy, and deep conversations.',
    interests: ['Hiking', 'Philosophy', 'Meditation', 'Coffee'],
    values: ['Authenticity', 'Growth', 'Compassion', 'Honesty'],
    onChainScore: 85,
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-gray-800 rounded-lg p-8 border border-gray-700">
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center space-x-6">
            <div className="w-24 h-24 bg-gray-700 rounded-full flex items-center justify-center">
              <UserCircleIcon className="h-20 w-20 text-gray-500" />
            </div>
            <div>
              <h1 className="text-3xl font-bold mb-2">{profile.name}</h1>
              <p className="text-gray-400 text-sm">
                {address?.slice(0, 8)}...{address?.slice(-6)}
              </p>
              <div className="mt-2 flex items-center space-x-2">
                <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  Verified
                </span>
                <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm">
                  Score: {profile.onChainScore}
                </span>
              </div>
            </div>
          </div>
          
          <button className="flex items-center space-x-2 bg-gray-700 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition-all">
            <PencilIcon className="h-5 w-5" />
            <span>Edit Profile</span>
          </button>
        </div>

        <div className="space-y-6">
          <div>
            <h2 className="text-xl font-semibold mb-3">About Me</h2>
            <p className="text-gray-300 leading-relaxed">{profile.bio}</p>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-3">Interests</h2>
            <div className="flex flex-wrap gap-2">
              {profile.interests.map((interest) => (
                <span key={interest} className="bg-gray-700 text-gray-300 px-4 py-2 rounded-lg">
                  {interest}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-3">Core Values</h2>
            <div className="flex flex-wrap gap-2">
              {profile.values.map((value) => (
                <span key={value} className="bg-green-500 text-white px-4 py-2 rounded-lg">
                  {value}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 grid md:grid-cols-3 gap-6">
        <StatCard title="Connections" value="12" />
        <StatCard title="Journal Entries" value="45" />
        <StatCard title="Modules Completed" value="8" />
      </div>
    </div>
  );
}

function StatCard({ title, value }: { title: string; value: string }) {
  return (
    <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 text-center">
      <div className="text-3xl font-bold text-green-500 mb-2">{value}</div>
      <div className="text-gray-400">{title}</div>
    </div>
  );
}
