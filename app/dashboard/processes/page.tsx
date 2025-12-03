'use client';

import { useState } from 'react';
import { getApiClient } from '@/lib/api-client';
import { ProcessingResult, Percept } from '@/types/spaceos';
import PerceptionProcessCard from '@/components/PerceptionProcessCard';
import StateChart from '@/components/StateChart';
import { Send, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ProcessesPage() {
  const [sessionId] = useState(() => crypto.randomUUID());
  const [userId] = useState(() => 'user-' + Math.random().toString(36).substr(2, 9));
  const [results, setResults] = useState<ProcessingResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    source: 'web-interface',
    type: 'text',
    content: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.content.trim()) return;

    setLoading(true);
    try {
      const apiClient = getApiClient();
      const percept: Percept = {
        source: formData.source,
        type: formData.type,
        content: formData.content,
        timestamp: new Date().toISOString(),
      };

      const result = await apiClient.processPercept(percept, {
        sessionId,
        userId,
      });

      setResults((prev) => [result, ...prev]);
      setFormData({ ...formData, content: '' });
    } catch (error) {
      console.error('Failed to process percept:', error);
      alert('Failed to process percept. Make sure the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  const allStates = results.flatMap((r) => r.states);

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Perception Processes</h1>
        <p className="text-gray-400">Submit perceptions and view processing results</p>
      </div>

      {/* Input Form */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gray-800 rounded-lg p-6 mb-8 border border-gray-700"
      >
        <h2 className="text-xl font-semibold text-white mb-4">Submit Percept</h2>
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">
                Source
              </label>
              <input
                type="text"
                value={formData.source}
                onChange={(e) => setFormData({ ...formData, source: e.target.value })}
                className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-cyan-500"
                placeholder="e.g., keyboard, camera, sensor"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">
                Type
              </label>
              <select
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-cyan-500"
              >
                <option value="text">Text</option>
                <option value="image">Image</option>
                <option value="audio">Audio</option>
                <option value="sensor">Sensor</option>
              </select>
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-400 mb-2">
              Content
            </label>
            <textarea
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              rows={4}
              className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-cyan-500 resize-none"
              placeholder="Enter your perception content here..."
            />
          </div>

          <button
            type="submit"
            disabled={loading || !formData.content.trim()}
            className="flex items-center space-x-2 bg-gradient-to-r from-cyan-500 to-purple-500 text-white px-6 py-3 rounded-lg font-semibold hover:from-cyan-600 hover:to-purple-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Processing...</span>
              </>
            ) : (
              <>
                <Send className="w-5 h-5" />
                <span>Process Percept</span>
              </>
            )}
          </button>
        </form>
      </motion.div>

      {/* Session Info */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-gray-800 rounded-lg p-4 mb-8 border border-gray-700"
      >
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-gray-400">Session ID:</span>{' '}
            <span className="text-white font-mono">{sessionId}</span>
          </div>
          <div>
            <span className="text-gray-400">User ID:</span>{' '}
            <span className="text-white font-mono">{userId}</span>
          </div>
        </div>
      </motion.div>

      {/* State Chart */}
      {allStates.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <StateChart states={allStates} />
        </motion.div>
      )}

      {/* Results List */}
      {results.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h2 className="text-xl font-semibold text-white mb-4">Processing Results</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {results.map((result, index) => (
              <PerceptionProcessCard key={index} result={result} index={index} />
            ))}
          </div>
        </motion.div>
      )}

      {results.length === 0 && !loading && (
        <div className="text-center py-12">
          <div className="text-gray-500 mb-2">No perception processes yet</div>
          <div className="text-sm text-gray-600">
            Submit a percept above to start processing
          </div>
        </div>
      )}
    </div>
  );
}
