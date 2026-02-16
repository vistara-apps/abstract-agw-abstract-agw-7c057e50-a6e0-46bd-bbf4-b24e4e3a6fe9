'use client';

import { useAccount } from 'wagmi';
import { LandingPage } from '@/components/LandingPage';
import { Dashboard } from '@/components/Dashboard';

export default function Home() {
  const { isConnected } = useAccount();

  return (
    <main className="min-h-screen bg-gray-900">
      {!isConnected ? <LandingPage /> : <Dashboard />}
    </main>
  );
}
