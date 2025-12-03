'use client';

import { motion } from 'framer-motion';
import { Activity, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import { ProcessingResult } from '@/types/spaceos';

interface PerceptionProcessCardProps {
  result: ProcessingResult;
  index: number;
}

export default function PerceptionProcessCard({ result, index }: PerceptionProcessCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="bg-gray-800 rounded-lg p-6 border border-gray-700 hover:border-cyan-500/50 transition-colors"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-purple-600 rounded-lg flex items-center justify-center">
            <Activity className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-white font-semibold">Process #{index + 1}</h3>
            <div className="flex items-center space-x-2 text-xs text-gray-400">
              <Clock className="w-3 h-3" />
              <span>{new Date(result.iPointState.timestamp).toLocaleString()}</span>
            </div>
          </div>
        </div>
        <CheckCircle className="w-5 h-5 text-green-400" />
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="bg-gray-900 rounded-lg p-3">
          <div className="text-xs text-gray-400 mb-1">States Generated</div>
          <div className="text-xl font-bold text-cyan-400">{result.states.length}</div>
        </div>
        <div className="bg-gray-900 rounded-lg p-3">
          <div className="text-xs text-gray-400 mb-1">Thoughts</div>
          <div className="text-xl font-bold text-purple-400">{result.thoughts.length}</div>
        </div>
        <div className="bg-gray-900 rounded-lg p-3">
          <div className="text-xs text-gray-400 mb-1">Solutions</div>
          <div className="text-xl font-bold text-green-400">{result.solutions.length}</div>
        </div>
        <div className="bg-gray-900 rounded-lg p-3">
          <div className="text-xs text-gray-400 mb-1">I-Point</div>
          <div className="text-xl font-bold text-orange-400">
            {result.iPointState.axisPosition.toFixed(2)}
          </div>
        </div>
      </div>

      {/* Deterministic Key */}
      <div className="bg-gray-900 rounded-lg p-3">
        <div className="text-xs text-gray-400 mb-1 flex items-center space-x-1">
          <AlertCircle className="w-3 h-3" />
          <span>Deterministic Key</span>
        </div>
        <div className="text-xs font-mono text-gray-500 truncate">
          {result.trace.deterministicKey}
        </div>
      </div>

      {/* Top Thought */}
      {result.thoughts.length > 0 && (
        <div className="mt-4 p-3 bg-gray-900/50 rounded-lg border border-gray-700">
          <div className="text-xs text-gray-400 mb-1">Top Thought</div>
          <div className="text-sm text-gray-300">
            {result.thoughts[0].content}
          </div>
          <div className="text-xs text-gray-500 mt-1">
            Confidence: {(result.thoughts[0].confidence * 100).toFixed(0)}%
          </div>
        </div>
      )}
    </motion.div>
  );
}
