'use client';

import { useState } from 'react';
import { useAccount } from 'wagmi';
import { UserCircleIcon } from '@heroicons/react/24/outline';

interface ProfileSetupProps {
  onProfileCreated: () => void;
}

export function ProfileSetup({ onProfileCreated }: ProfileSetupProps) {
  const { address } = useAccount();
  const [formData, setFormData] = useState({
    name: '',
    bio: '',
    interests: '',
    values: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate profile creation (in production, this would interact with smart contracts)
    await new Promise(resolve => setTimeout(resolve, 2000));

    setIsSubmitting(false);
    onProfileCreated();
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-gray-800 rounded-lg p-8 border border-gray-700">
        <div className="text-center mb-8">
          <UserCircleIcon className="h-24 w-24 text-green-500 mx-auto mb-4" />
          <h1 className="text-3xl font-bold mb-2">Create Your Embrace Profile</h1>
          <p className="text-gray-400">
            Build your on-chain verified profile to start making meaningful connections
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2">Wallet Address</label>
            <input
              type="text"
              value={address || ''}
              disabled
              className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-gray-400"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Name *</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Enter your name"
              className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-green-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Bio *</label>
            <textarea
              required
              value={formData.bio}
              onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
              placeholder="Tell us about yourself..."
              rows={4}
              className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-green-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Interests (comma-separated)</label>
            <input
              type="text"
              value={formData.interests}
              onChange={(e) => setFormData({ ...formData, interests: e.target.value })}
              placeholder="e.g., Hiking, Reading, Music"
              className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-green-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Core Values (comma-separated)</label>
            <input
              type="text"
              value={formData.values}
              onChange={(e) => setFormData({ ...formData, values: e.target.value })}
              placeholder="e.g., Honesty, Growth, Compassion"
              className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-green-500 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-green-500 text-white py-3 rounded-lg font-semibold hover:bg-green-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? 'Creating Profile...' : 'Create Profile'}
          </button>
        </form>

        <p className="text-sm text-gray-400 text-center mt-6">
          Your profile will be stored on-chain with gasless transactions powered by Abstract AGW
        </p>
      </div>
    </div>
  );
}
