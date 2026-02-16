'use client';

import { ChatBubbleLeftRightIcon, CheckCircleIcon, PlayCircleIcon } from '@heroicons/react/24/outline';

export function ModulesView() {
  const modules = [
    {
      id: 1,
      title: 'Communication Deep Dive',
      description: 'Learn effective communication strategies for deeper connections',
      progress: 75,
      status: 'in-progress',
      steps: 8,
      completedSteps: 6,
    },
    {
      id: 2,
      title: 'Conflict Resolution Mastery',
      description: 'Navigate disagreements constructively and strengthen your bond',
      progress: 100,
      status: 'completed',
      steps: 10,
      completedSteps: 10,
    },
    {
      id: 3,
      title: 'Building Trust & Vulnerability',
      description: 'Create safe spaces for authentic emotional expression',
      progress: 0,
      status: 'not-started',
      steps: 12,
      completedSteps: 0,
    },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Relationship Fortification</h1>
      
      <div className="grid md:grid-cols-2 gap-6">
        {modules.map((module) => (
          <div key={module.id} className="bg-gray-800 rounded-lg p-6 border border-gray-700 hover:border-green-500 transition-all">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h3 className="text-xl font-semibold mb-2">{module.title}</h3>
                <p className="text-gray-400 text-sm mb-4">{module.description}</p>
              </div>
              <ChatBubbleLeftRightIcon className="h-8 w-8 text-green-500 ml-4" />
            </div>

            <div className="mb-4">
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-gray-400">Progress</span>
                <span className="text-white font-semibold">{module.progress}%</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div 
                  className="bg-green-500 h-2 rounded-full transition-all"
                  style={{ width: `${module.progress}%` }}
                />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-400">
                {module.completedSteps} of {module.steps} steps
              </span>
              
              {module.status === 'completed' ? (
                <button className="flex items-center space-x-2 bg-gray-700 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition-all">
                  <CheckCircleIcon className="h-5 w-5 text-green-500" />
                  <span>Review</span>
                </button>
              ) : (
                <button className="flex items-center space-x-2 bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-all">
                  <PlayCircleIcon className="h-5 w-5" />
                  <span>{module.status === 'in-progress' ? 'Continue' : 'Start'}</span>
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
