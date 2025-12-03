'use client';

import { useState, useEffect } from 'react';
import { getApiClient } from '@/lib/api-client';
import { ContextState } from '@/types/spaceos';
import { motion } from 'framer-motion';
import { Database, Search, BookOpen, Brain, Hash } from 'lucide-react';

export default function KnowledgePage() {
  const [sessionId] = useState(() => crypto.randomUUID());
  const [contextState, setContextState] = useState<ContextState | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const fetchContext = async () => {
      try {
        const apiClient = getApiClient();
        const context = await apiClient.getContextState(sessionId);
        setContextState(context);
      } catch (error) {
        console.error('Failed to fetch context state:', error);
      }
    };

    fetchContext();
  }, [sessionId]);

  const knowledgeCategories = [
    {
      name: 'Semantic Memory',
      icon: Brain,
      color: 'from-purple-500 to-pink-500',
      description: 'Thoughts and semantic associations',
      count: 0,
    },
    {
      name: 'Episodic Memory',
      icon: BookOpen,
      color: 'from-cyan-500 to-blue-500',
      description: 'Sequential experiences and events',
      count: 0,
    },
    {
      name: 'Procedural Knowledge',
      icon: Hash,
      color: 'from-green-500 to-emerald-500',
      description: 'Learned patterns and solutions',
      count: 0,
    },
    {
      name: 'Context State',
      icon: Database,
      color: 'from-orange-500 to-red-500',
      description: 'Current session context',
      count: contextState ? 1 : 0,
    },
  ];

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Knowledge Base</h1>
        <p className="text-gray-400">Browse and search stored knowledge and memories</p>
      </div>

      {/* Search Bar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gray-800 rounded-lg p-6 mb-8 border border-gray-700"
      >
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search knowledge base..."
            className="w-full bg-gray-900 border border-gray-700 rounded-lg pl-12 pr-4 py-3 text-white focus:outline-none focus:border-cyan-500"
          />
        </div>
      </motion.div>

      {/* Knowledge Categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {knowledgeCategories.map((category, index) => {
          const Icon = category.icon;
          return (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-gray-800 rounded-lg p-6 border border-gray-700 hover:border-cyan-500/50 transition-colors cursor-pointer"
            >
              <div className={`w-12 h-12 bg-gradient-to-br ${category.color} rounded-lg flex items-center justify-center mb-4`}>
                <Icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{category.name}</h3>
              <p className="text-sm text-gray-400 mb-3">{category.description}</p>
              <div className="text-2xl font-bold text-cyan-400">{category.count}</div>
            </motion.div>
          );
        })}
      </div>

      {/* Context State Details */}
      {contextState && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-gray-800 rounded-lg p-6 border border-gray-700"
        >
          <h2 className="text-xl font-semibold text-white mb-4">Current Context State</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <div className="text-sm text-gray-400 mb-1">Session ID</div>
                <div className="text-white font-mono text-sm">{contextState.sessionId}</div>
              </div>
              <div>
                <div className="text-sm text-gray-400 mb-1">User ID</div>
                <div className="text-white font-mono text-sm">{contextState.userId}</div>
              </div>
              <div>
                <div className="text-sm text-gray-400 mb-1">Last Updated</div>
                <div className="text-white">{new Date(contextState.lastUpdated).toLocaleString()}</div>
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <div className="text-sm text-gray-400 mb-1">I-Point Position</div>
                <div className="text-2xl font-bold text-cyan-400">{contextState.iPointPosition.toFixed(3)}</div>
              </div>
              <div>
                <div className="text-sm text-gray-400 mb-1">Percepts Processed</div>
                <div className="text-2xl font-bold text-purple-400">{contextState.perceptsProcessed}</div>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Storage Architecture */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mt-8 bg-gray-800 rounded-lg p-6 border border-gray-700"
      >
        <h2 className="text-xl font-semibold text-white mb-4">Storage Architecture</h2>
        <div className="space-y-4 text-gray-300">
          <div className="border-l-4 border-purple-500 pl-4">
            <h3 className="font-semibold text-purple-400 mb-1">Graph-Based Storage</h3>
            <p className="text-sm text-gray-400">
              Emergent hooks build temporal, semantic, and causal edges between concepts
            </p>
          </div>
          <div className="border-l-4 border-cyan-500 pl-4">
            <h3 className="font-semibold text-cyan-400 mb-1">Activation Propagation</h3>
            <p className="text-sm text-gray-400">
              Neural-like activation spreads through the knowledge graph to detect patterns
            </p>
          </div>
          <div className="border-l-4 border-green-500 pl-4">
            <h3 className="font-semibold text-green-400 mb-1">Dimensional Reduction</h3>
            <p className="text-sm text-gray-400">
              PCA-based compression maps high-dimensional clusters to manageable vectors
            </p>
          </div>
          <div className="border-l-4 border-orange-500 pl-4">
            <h3 className="font-semibold text-orange-400 mb-1">Deterministic Traces</h3>
            <p className="text-sm text-gray-400">
              Every processing run generates reproducible keys for auditing and replay
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
