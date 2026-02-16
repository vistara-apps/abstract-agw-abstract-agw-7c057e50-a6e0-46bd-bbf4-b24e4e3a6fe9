'use client';

import { useState } from 'react';
import { useAccount, useDisconnect } from 'wagmi';
import { 
  HeartIcon, 
  UserCircleIcon, 
  BookOpenIcon, 
  ChatBubbleLeftRightIcon,
  ArrowRightOnRectangleIcon,
  PlusCircleIcon
} from '@heroicons/react/24/outline';
import { ProfileSetup } from './ProfileSetup';
import { ProfileView } from './ProfileView';
import { RelationshipFeed } from './RelationshipFeed';
import { ModulesView } from './ModulesView';
import { JournalView } from './JournalView';

type View = 'profile-setup' | 'profile' | 'discover' | 'relationships' | 'modules' | 'journal';

export function Dashboard() {
  const { address } = useAccount();
  const { disconnect } = useDisconnect();
  const [currentView, setCurrentView] = useState<View>('profile-setup');
  const [hasProfile, setHasProfile] = useState(false);

  const handleProfileCreated = () => {
    setHasProfile(true);
    setCurrentView('discover');
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <header className="bg-gray-800 border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <HeartIcon className="h-8 w-8 text-green-500" />
              <span className="text-2xl font-bold">Embrace</span>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="text-sm text-gray-400">
                {address?.slice(0, 6)}...{address?.slice(-4)}
              </div>
              <button
                onClick={() => disconnect()}
                className="flex items-center space-x-2 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-all"
              >
                <ArrowRightOnRectangleIcon className="h-5 w-5" />
                <span>Disconnect</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="flex max-w-7xl mx-auto">
        {/* Sidebar Navigation */}
        {hasProfile && (
          <aside className="w-64 bg-gray-800 min-h-screen border-r border-gray-700 p-6">
            <nav className="space-y-2">
              <NavItem
                icon={<UserCircleIcon className="h-6 w-6" />}
                label="My Profile"
                active={currentView === 'profile'}
                onClick={() => setCurrentView('profile')}
              />
              <NavItem
                icon={<PlusCircleIcon className="h-6 w-6" />}
                label="Discover"
                active={currentView === 'discover'}
                onClick={() => setCurrentView('discover')}
              />
              <NavItem
                icon={<HeartIcon className="h-6 w-6" />}
                label="Relationships"
                active={currentView === 'relationships'}
                onClick={() => setCurrentView('relationships')}
              />
              <NavItem
                icon={<ChatBubbleLeftRightIcon className="h-6 w-6" />}
                label="Fortification"
                active={currentView === 'modules'}
                onClick={() => setCurrentView('modules')}
              />
              <NavItem
                icon={<BookOpenIcon className="h-6 w-6" />}
                label="Journal"
                active={currentView === 'journal'}
                onClick={() => setCurrentView('journal')}
              />
            </nav>
          </aside>
        )}

        {/* Main Content */}
        <main className="flex-1 p-6">
          {currentView === 'profile-setup' && !hasProfile && (
            <ProfileSetup onProfileCreated={handleProfileCreated} />
          )}
          {currentView === 'profile' && hasProfile && <ProfileView />}
          {currentView === 'discover' && hasProfile && <DiscoverView />}
          {currentView === 'relationships' && hasProfile && <RelationshipFeed />}
          {currentView === 'modules' && hasProfile && <ModulesView />}
          {currentView === 'journal' && hasProfile && <JournalView />}
        </main>
      </div>
    </div>
  );
}

function NavItem({ 
  icon, 
  label, 
  active, 
  onClick 
}: { 
  icon: React.ReactNode; 
  label: string; 
  active: boolean; 
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${
        active 
          ? 'bg-green-500 text-white' 
          : 'text-gray-400 hover:bg-gray-700 hover:text-white'
      }`}
    >
      {icon}
      <span className="font-medium">{label}</span>
    </button>
  );
}

function DiscoverView() {
  const mockProfiles = [
    { id: 1, name: 'Alex Chen', bio: 'Love hiking and philosophy', interests: ['Hiking', 'Reading', 'Meditation'] },
    { id: 2, name: 'Sarah Johnson', bio: 'Artist and coffee enthusiast', interests: ['Art', 'Coffee', 'Travel'] },
    { id: 3, name: 'Michael Brown', bio: 'Tech entrepreneur seeking meaningful connections', interests: ['Tech', 'Startups', 'Fitness'] },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Discover Connections</h1>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockProfiles.map((profile) => (
          <div key={profile.id} className="bg-gray-800 rounded-lg p-6 border border-gray-700 hover:border-green-500 transition-all">
            <div className="flex items-center space-x-4 mb-4">
              <div className="w-16 h-16 bg-gray-700 rounded-full flex items-center justify-center">
                <UserCircleIcon className="h-12 w-12 text-gray-500" />
              </div>
              <div>
                <h3 className="text-xl font-semibold">{profile.name}</h3>
                <p className="text-sm text-gray-400">Verified Profile</p>
              </div>
            </div>
            
            <p className="text-gray-300 mb-4">{profile.bio}</p>
            
            <div className="flex flex-wrap gap-2 mb-4">
              {profile.interests.map((interest) => (
                <span key={interest} className="bg-gray-700 text-gray-300 px-3 py-1 rounded-full text-sm">
                  {interest}
                </span>
              ))}
            </div>
            
            <button className="w-full bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition-all">
              Send Connection Request
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
