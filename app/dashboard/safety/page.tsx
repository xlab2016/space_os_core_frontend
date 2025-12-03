'use client';

import { useState } from 'react';
import { getApiClient } from '@/lib/api-client';
import { SafetyValidation } from '@/types/spaceos';
import { motion } from 'framer-motion';
import { Shield, AlertTriangle, CheckCircle, Send } from 'lucide-react';

export default function SafetyPage() {
  const [content, setContent] = useState('');
  const [validation, setValidation] = useState<SafetyValidation | null>(null);
  const [loading, setLoading] = useState(false);

  const handleValidate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;

    setLoading(true);
    try {
      const apiClient = getApiClient();
      const result = await apiClient.validateContent(content);
      setValidation(result);
    } catch (error) {
      console.error('Failed to validate content:', error);
      alert('Failed to validate content. Make sure the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Safety & Spirit Model</h1>
        <p className="text-gray-400">Validate content against safety policies</p>
      </div>

      {/* Validation Form */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gray-800 rounded-lg p-6 mb-8 border border-gray-700"
      >
        <h2 className="text-xl font-semibold text-white mb-4">Content Validation</h2>
        <form onSubmit={handleValidate}>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-400 mb-2">
              Content to Validate
            </label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={6}
              className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-cyan-500 resize-none"
              placeholder="Enter content to validate against safety policies..."
            />
          </div>

          <button
            type="submit"
            disabled={loading || !content.trim()}
            className="flex items-center space-x-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-3 rounded-lg font-semibold hover:from-blue-600 hover:to-purple-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send className="w-5 h-5" />
            <span>{loading ? 'Validating...' : 'Validate Content'}</span>
          </button>
        </form>
      </motion.div>

      {/* Validation Result */}
      {validation && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`bg-gray-800 rounded-lg p-6 mb-8 border-2 ${
            validation.isValid ? 'border-green-500' : 'border-red-500'
          }`}
        >
          <div className="flex items-center space-x-3 mb-6">
            {validation.isValid ? (
              <>
                <CheckCircle className="w-8 h-8 text-green-400" />
                <div>
                  <h3 className="text-xl font-semibold text-green-400">Content Valid</h3>
                  <p className="text-sm text-gray-400">Passed safety validation</p>
                </div>
              </>
            ) : (
              <>
                <AlertTriangle className="w-8 h-8 text-red-400" />
                <div>
                  <h3 className="text-xl font-semibold text-red-400">Content Flagged</h3>
                  <p className="text-sm text-gray-400">Failed safety validation</p>
                </div>
              </>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gray-900 rounded-lg p-4">
              <div className="text-sm text-gray-400 mb-2">Safety Score</div>
              <div className="flex items-center space-x-3">
                <div className="flex-1 bg-gray-800 rounded-full h-3 overflow-hidden">
                  <div
                    className={`h-full ${
                      validation.safetyScore > 0.7
                        ? 'bg-green-400'
                        : validation.safetyScore > 0.4
                        ? 'bg-orange-400'
                        : 'bg-red-400'
                    }`}
                    style={{ width: `${validation.safetyScore * 100}%` }}
                  />
                </div>
                <div className="text-xl font-bold text-white">
                  {(validation.safetyScore * 100).toFixed(0)}%
                </div>
              </div>
            </div>

            <div className="bg-gray-900 rounded-lg p-4">
              <div className="text-sm text-gray-400 mb-2">Sandbox Status</div>
              <div className="text-xl font-bold text-white">
                {validation.sandboxed ? (
                  <span className="text-orange-400">Sandboxed</span>
                ) : (
                  <span className="text-green-400">Not Sandboxed</span>
                )}
              </div>
            </div>
          </div>

          {validation.flags.length > 0 && (
            <div className="mt-6 bg-gray-900 rounded-lg p-4">
              <div className="text-sm text-gray-400 mb-2">Flags</div>
              <div className="flex flex-wrap gap-2">
                {validation.flags.map((flag, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-red-500/20 border border-red-500 rounded-full text-sm text-red-400"
                  >
                    {flag}
                  </span>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      )}

      {/* Safety Information */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-gray-800 rounded-lg p-6 border border-gray-700"
      >
        <div className="flex items-center space-x-3 mb-4">
          <Shield className="w-6 h-6 text-cyan-400" />
          <h2 className="text-xl font-semibold text-white">Spirit Model Features</h2>
        </div>

        <div className="space-y-4">
          <div className="border-l-4 border-cyan-500 pl-4">
            <h3 className="font-semibold text-cyan-400 mb-1">Content Filtering</h3>
            <p className="text-sm text-gray-400">
              Validates outputs against forbidden patterns and content policies
            </p>
          </div>

          <div className="border-l-4 border-purple-500 pl-4">
            <h3 className="font-semibold text-purple-400 mb-1">Sandbox Flagging</h3>
            <p className="text-sm text-gray-400">
              Identifies high-risk content requiring sandboxed execution environments
            </p>
          </div>

          <div className="border-l-4 border-green-500 pl-4">
            <h3 className="font-semibold text-green-400 mb-1">Safety Scoring</h3>
            <p className="text-sm text-gray-400">
              Provides numerical safety scores from 0.0 (unsafe) to 1.0 (safe)
            </p>
          </div>

          <div className="border-l-4 border-orange-500 pl-4">
            <h3 className="font-semibold text-orange-400 mb-1">Policy Versioning</h3>
            <p className="text-sm text-gray-400">
              Maintains version history of safety policies for audit trails
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
