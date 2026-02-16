'use client';

import { HeartIcon, UserGroupIcon, ClockIcon } from '@heroicons/react/24/outline';

export function RelationshipFeed() {
  const relationships = [
    {
      id: 1,
      name: 'Sarah Johnson',
      type: 'romantic',
      status: 'active',
      startedAt: '2024-01-15',
      lastActivity: '2 hours ago',
    },
    {
      id: 2,
      name: 'Michael Chen',
      type: 'platonic',
      status: 'active',
      startedAt: '2024-02-01',
      lastActivity: '1 day ago',
    },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">My Relationships</h1>
        <button className="bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 transition-all">
          New Connection Request
        </button>
      </div>

      <div className="space-y-4">
        {relationships.map((relationship) => (
          <div key={relationship.id} className="bg-gray-800 rounded-lg p-6 border border-gray-700 hover:border-green-500 transition-all">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-gray-700 rounded-full flex items-center justify-center">
                  {relationship.type === 'romantic' ? (
                    <HeartIcon className="h-10 w-10 text-green-500" />
                  ) : (
                    <UserGroupIcon className="h-10 w-10 text-blue-500" />
                  )}
                </div>
                <div>
                  <h3 className="text-xl font-semibold">{relationship.name}</h3>
                  <div className="flex items-center space-x-3 mt-1">
                    <span className={`px-3 py-1 rounded-full text-sm ${
                      relationship.type === 'romantic' 
                        ? 'bg-green-500 text-white' 
                        : 'bg-blue-500 text-white'
                    }`}>
                      {relationship.type === 'romantic' ? 'Romantic' : 'Platonic'}
                    </span>
                    <span className="text-gray-400 text-sm">
                      Since {new Date(relationship.startedAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </div>

              <div className="text-right">
                <div className="flex items-center space-x-2 text-gray-400 text-sm mb-2">
                  <ClockIcon className="h-4 w-4" />
                  <span>{relationship.lastActivity}</span>
                </div>
                <button className="bg-gray-700 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition-all">
                  View Details
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {relationships.length === 0 && (
        <div className="text-center py-12 bg-gray-800 rounded-lg border border-gray-700">
          <HeartIcon className="h-16 w-16 text-gray-600 mx-auto mb-4" />
          <h3 className="text-xl font-semibold mb-2">No Relationships Yet</h3>
          <p className="text-gray-400 mb-4">Start discovering connections to build meaningful relationships</p>
          <button className="bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 transition-all">
            Discover Connections
          </button>
        </div>
      )}
    </div>
  );
}
