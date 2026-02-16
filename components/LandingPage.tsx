'use client';

import { useConnect } from 'wagmi';
import { HeartIcon, ShieldCheckIcon, SparklesIcon, UserGroupIcon } from '@heroicons/react/24/outline';

export function LandingPage() {
  const { connect, connectors, isPending } = useConnect();

  const handleConnect = () => {
    const connector = connectors[0];
    if (connector) {
      connect({ connector });
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-green-500 to-blue-500 opacity-10"></div>
        
        <nav className="relative z-10 px-6 py-6 max-w-7xl mx-auto">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <HeartIcon className="h-8 w-8 text-green-500" />
              <span className="text-2xl font-bold">Embrace</span>
            </div>
            <button
              onClick={handleConnect}
              disabled={isPending}
              className="bg-green-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-600 transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isPending ? 'Connecting...' : 'Connect Wallet'}
            </button>
          </div>
        </nav>

        <div className="relative z-10 px-6 py-20 max-w-7xl mx-auto">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
              Nurturing Genuine Connections On-Chain
            </h1>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Build meaningful relationships with blockchain-verified authenticity, relationship fortification tools, and emotional well-being support powered by Abstract Global Wallet.
            </p>
            <button
              onClick={handleConnect}
              disabled={isPending}
              className="bg-green-500 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-green-600 transition-all shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isPending ? 'Connecting...' : 'Get Started Free'}
            </button>
            <p className="text-sm text-gray-400 mt-4">
              No seed phrases. Sign up with email, social, or passkeys.
            </p>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="px-6 py-20 max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">Why Choose Embrace?</h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <FeatureCard
            icon={<ShieldCheckIcon className="h-12 w-12 text-green-500" />}
            title="Verified Profiles"
            description="On-chain authenticated profiles linked to your Abstract Global Wallet for genuine connections."
          />
          <FeatureCard
            icon={<HeartIcon className="h-12 w-12 text-green-500" />}
            title="Relationship Tools"
            description="Interactive modules and guided exercises to deepen connections and build stronger bonds."
          />
          <FeatureCard
            icon={<SparklesIcon className="h-12 w-12 text-green-500" />}
            title="Gasless Journaling"
            description="Record relationship milestones and reflections on-chain without transaction fees."
          />
          <FeatureCard
            icon={<UserGroupIcon className="h-12 w-12 text-green-500" />}
            title="Emotional Support"
            description="Personalized content and community support for emotional resilience and self-love."
          />
        </div>
      </div>

      {/* How It Works */}
      <div className="px-6 py-20 bg-gray-800">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <StepCard
              number="1"
              title="Connect Your Wallet"
              description="Sign up instantly with email, social accounts, or passkeys using Abstract Global Wallet."
            />
            <StepCard
              number="2"
              title="Create Your Profile"
              description="Build an authentic profile with verified on-chain reputation and shared interests."
            />
            <StepCard
              number="3"
              title="Start Connecting"
              description="Discover meaningful matches, engage with relationship tools, and grow together."
            />
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="px-6 py-20 max-w-7xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-6">Ready to Build Meaningful Connections?</h2>
        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
          Join Embrace today and experience relationship building powered by blockchain technology.
        </p>
        <button
          onClick={handleConnect}
          disabled={isPending}
          className="bg-green-500 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-green-600 transition-all shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isPending ? 'Connecting...' : 'Connect Wallet & Start'}
        </button>
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-800 px-6 py-8">
        <div className="max-w-7xl mx-auto text-center text-gray-400">
          <p>&copy; 2024 Embrace. Built on Abstract Testnet (Chain ID: 11124)</p>
          <p className="mt-2 text-sm">
            Powered by Abstract Global Wallet | <a href="https://explorer.testnet.abs.xyz" target="_blank" rel="noopener noreferrer" className="text-green-500 hover:text-green-400">Block Explorer</a>
          </p>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="bg-gray-800 p-6 rounded-lg border border-gray-700 hover:border-green-500 transition-all">
      <div className="mb-4">{icon}</div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-400">{description}</p>
    </div>
  );
}

function StepCard({ number, title, description }: { number: string; title: string; description: string }) {
  return (
    <div className="text-center">
      <div className="inline-flex items-center justify-center w-16 h-16 bg-green-500 text-white rounded-full text-2xl font-bold mb-4">
        {number}
      </div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-400">{description}</p>
    </div>
  );
}
