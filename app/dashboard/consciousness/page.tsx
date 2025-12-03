'use client';

import { useEffect, useState } from 'react';
import { getApiClient } from '@/lib/api-client';
import { IPointState, ConsciousnessFlowStatus } from '@/types/spaceos';
import ConsciousnessAxisVisualization from '@/components/ConsciousnessAxisVisualization';
import { motion } from 'framer-motion';
import { Play, Square, RefreshCw } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function ConsciousnessPage() {
  const [sessionId] = useState(() => crypto.randomUUID());
  const [iPointState, setIPointState] = useState<IPointState | null>(null);
  const [flowStatus, setFlowStatus] = useState<ConsciousnessFlowStatus | null>(null);
  const [history, setHistory] = useState<Array<{ time: number; position: number }>>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout;

    const fetchIPointState = async () => {
      try {
        const apiClient = getApiClient();
        const state = await apiClient.getIPointState(sessionId);
        setIPointState(state);

        // Add to history
        setHistory((prev) => {
          const newHistory = [
            ...prev,
            { time: Date.now(), position: state.axisPosition },
          ].slice(-50); // Keep last 50 points
          return newHistory;
        });
      } catch (error) {
        console.error('Failed to fetch I-point state:', error);
      }
    };

    if (flowStatus?.isActive) {
      interval = setInterval(fetchIPointState, 2000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [sessionId, flowStatus]);

  const handleStartFlow = async () => {
    setLoading(true);
    try {
      const apiClient = getApiClient();
      const status = await apiClient.startConsciousnessFlow(sessionId);
      setFlowStatus(status);
    } catch (error) {
      console.error('Failed to start consciousness flow:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStopFlow = async () => {
    setLoading(true);
    try {
      const apiClient = getApiClient();
      const status = await apiClient.stopConsciousnessFlow(sessionId);
      setFlowStatus(status);
    } catch (error) {
      console.error('Failed to stop consciousness flow:', error);
    } finally {
      setLoading(false);
    }
  };

  const chartData = history.map((item, index) => ({
    index,
    position: item.position,
  }));

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Consciousness Flow</h1>
          <p className="text-gray-400">Monitor I-point movement along the consciousness axis</p>
        </div>
        <div className="flex space-x-3">
          {!flowStatus?.isActive ? (
            <button
              onClick={handleStartFlow}
              disabled={loading}
              className="flex items-center space-x-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white px-6 py-3 rounded-lg font-semibold hover:from-green-600 hover:to-emerald-600 transition-all disabled:opacity-50"
            >
              <Play className="w-5 h-5" />
              <span>Start Flow</span>
            </button>
          ) : (
            <button
              onClick={handleStopFlow}
              disabled={loading}
              className="flex items-center space-x-2 bg-gradient-to-r from-red-500 to-pink-500 text-white px-6 py-3 rounded-lg font-semibold hover:from-red-600 hover:to-pink-600 transition-all disabled:opacity-50"
            >
              <Square className="w-5 h-5" />
              <span>Stop Flow</span>
            </button>
          )}
        </div>
      </div>

      {/* Status indicator */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gray-800 rounded-lg p-4 mb-8 border border-gray-700 flex items-center justify-between"
      >
        <div className="flex items-center space-x-3">
          <div
            className={`w-3 h-3 rounded-full ${
              flowStatus?.isActive ? 'bg-green-400 animate-pulse' : 'bg-gray-500'
            }`}
          />
          <span className="text-white font-semibold">
            {flowStatus?.isActive ? 'Active' : 'Inactive'}
          </span>
        </div>
        <div className="text-sm text-gray-400">Session: {sessionId}</div>
      </motion.div>

      {/* I-Point Visualization */}
      {iPointState && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <ConsciousnessAxisVisualization iPointState={iPointState} className="mb-8" />
        </motion.div>
      )}

      {/* History Chart */}
      {history.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gray-800 rounded-lg p-6 border border-gray-700"
        >
          <h3 className="text-lg font-semibold text-white mb-4">I-Point Movement History</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis
                dataKey="index"
                stroke="#9CA3AF"
                label={{ value: 'Time', position: 'insideBottom', offset: -5 }}
              />
              <YAxis
                stroke="#9CA3AF"
                domain={[-1, 1]}
                label={{ value: 'Position', angle: -90, position: 'insideLeft' }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1F2937',
                  border: '1px solid #374151',
                  borderRadius: '0.5rem',
                  color: '#F3F4F6',
                }}
              />
              <Line
                type="monotone"
                dataKey="position"
                stroke="#22D3EE"
                strokeWidth={3}
                dot={false}
                name="I-Point Position"
              />
              {/* Reference lines */}
              <Line
                type="monotone"
                data={[{ index: 0, ref: 0 }, { index: chartData.length - 1, ref: 0 }]}
                dataKey="ref"
                stroke="#6B7280"
                strokeDasharray="5 5"
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>
      )}

      {/* Info panels */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border border-blue-500/30 rounded-lg p-6"
        >
          <h3 className="text-lg font-semibold text-blue-400 mb-2">Deterministic Region</h3>
          <p className="text-sm text-gray-400">
            Position: -1.0 to -0.33<br />
            Characteristics: Predictable, controlled, logical processing
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 border border-green-500/30 rounded-lg p-6"
        >
          <h3 className="text-lg font-semibold text-green-400 mb-2">Balanced Region</h3>
          <p className="text-sm text-gray-400">
            Position: -0.33 to 0.33<br />
            Characteristics: Optimal blend of creativity and control
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-gradient-to-br from-orange-500/10 to-red-500/10 border border-orange-500/30 rounded-lg p-6"
        >
          <h3 className="text-lg font-semibold text-orange-400 mb-2">Entropic Region</h3>
          <p className="text-sm text-gray-400">
            Position: 0.33 to 1.0<br />
            Characteristics: Creative, exploratory, high entropy
          </p>
        </motion.div>
      </div>
    </div>
  );
}
