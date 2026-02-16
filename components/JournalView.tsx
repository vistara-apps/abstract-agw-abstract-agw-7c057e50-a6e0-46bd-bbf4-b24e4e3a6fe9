'use client';

import { useState } from 'react';
import { BookOpenIcon, PlusCircleIcon } from '@heroicons/react/24/outline';

export function JournalView() {
  const [isCreating, setIsCreating] = useState(false);
  const [newEntry, setNewEntry] = useState('');

  const entries = [
    {
      id: 1,
      content: 'Had a wonderful conversation today about our future goals. Feeling grateful for this connection.',
      createdAt: '2024-03-15T10:30:00Z',
      type: 'personal',
    },
    {
      id: 2,
      content: 'Completed the Communication Deep Dive module. Learned so much about active listening.',
      createdAt: '2024-03-14T15:45:00Z',
      type: 'milestone',
    },
  ];

  const handleCreateEntry = async () => {
    if (!newEntry.trim()) return;
    
    // Simulate gasless transaction
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setNewEntry('');
    setIsCreating(false);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">My Journal</h1>
        <button
          onClick={() => setIsCreating(true)}
          className="flex items-center space-x-2 bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 transition-all"
        >
          <PlusCircleIcon className="h-5 w-5" />
          <span>New Entry</span>
        </button>
      </div>

      {isCreating && (
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 mb-6">
          <h3 className="text-xl font-semibold mb-4">Create New Entry</h3>
          <textarea
            value={newEntry}
            onChange={(e) => setNewEntry(e.target.value)}
            placeholder="Write your thoughts and reflections..."
            rows={6}
            className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-green-500 focus:outline-none mb-4"
          />
          <div className="flex items-center space-x-3">
            <button
              onClick={handleCreateEntry}
              className="bg-green-500 text-white px-6 py-2 rounded-lg hover:bg-green-600 transition-all"
            >
              Save Entry (Gasless)
            </button>
            <button
              onClick={() => {
                setIsCreating(false);
                setNewEntry('');
              }}
              className="bg-gray-700 text-white px-6 py-2 rounded-lg hover:bg-gray-600 transition-all"
            >
              Cancel
            </button>
          </div>
          <p className="text-sm text-gray-400 mt-3">
            Your entry will be stored on-chain with zero transaction fees
          </p>
        </div>
      )}

      <div className="space-y-4">
        {entries.map((entry) => (
          <div key={entry.id} className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <div className="flex items-start space-x-4">
              <BookOpenIcon className="h-6 w-6 text-green-500 mt-1" />
              <div className="flex-1">
                <p className="text-gray-300 leading-relaxed mb-3">{entry.content}</p>
                <div className="flex items-center space-x-4 text-sm text-gray-400">
                  <span>{new Date(entry.createdAt).toLocaleDateString()}</span>
                  <span>&bull;</span>
                  <span className="capitalize">{entry.type}</span>
                  <span>&bull;</span>
                  <span className="text-green-500">On-chain verified</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {entries.length === 0 && !isCreating && (
        <div className="text-center py-12 bg-gray-800 rounded-lg border border-gray-700">
          <BookOpenIcon className="h-16 w-16 text-gray-600 mx-auto mb-4" />
          <h3 className="text-xl font-semibold mb-2">No Journal Entries Yet</h3>
          <p className="text-gray-400 mb-4">Start documenting your relationship journey</p>
          <button
            onClick={() => setIsCreating(true)}
            className="bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 transition-all"
          >
            Create First Entry
          </button>
        </div>
      )}
    </div>
  );
}
