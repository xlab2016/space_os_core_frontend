'use client';

import { useState, useEffect } from 'react';
import { getApiClient } from '@/lib/api-client';
import { EntropyQuality } from '@/types/spaceos';
import { motion } from 'framer-motion';
import { Zap, RefreshCw, Activity, TrendingUp } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

export default function EntropyPage() {
  const [entropyQuality, setEntropyQuality] = useState<EntropyQuality | null>(null);
  const [entropySample, setEntropySample] = useState<number[]>([]);
  const [qualityHistory, setQualityHistory] = useState<Array<{ time: number; quality: number }>>([]);
  const [loading, setLoading] = useState(false);

  const fetchEntropyData = async () => {
    setLoading(true);
    try {
      const apiClient = getApiClient();
      const [quality, sample] = await Promise.all([
        apiClient.getEntropyQuality(),
        apiClient.getEntropySample(),
      ]);

      setEntropyQuality(quality);
      setEntropySample(sample.slice(0, 50)); // Show first 50 values

      setQualityHistory((prev) => {
        const newHistory = [...prev, { time: Date.now(), quality: quality.quality }].slice(-30);
        return newHistory;
      });
    } catch (error) {
      console.error('Failed to fetch entropy data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEntropyData();
    const interval = setInterval(fetchEntropyData, 5000);
    return () => clearInterval(interval);
  }, []);

  const sampleChartData = entropySample.map((value, index) => ({
    index,
    value,
  }));

  const qualityChartData = qualityHistory.map((item, index) => ({
    index,
    quality: item.quality,
  }));

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Entropy Monitor</h1>
          <p className="text-gray-400">Monitor random noise generation and quality</p>
        </div>
        <button
          onClick={fetchEntropyData}
          disabled={loading}
          className="flex items-center space-x-2 bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-3 rounded-lg font-semibold hover:from-orange-600 hover:to-red-600 transition-all disabled:opacity-50"
        >
          <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
          <span>Refresh</span>
        </button>
      </div>

      {/* Stats Cards */}
      {entropyQuality && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gray-800 rounded-lg p-6 border border-gray-700"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-lg flex items-center justify-center">
                <Zap className="w-6 h-6 text-white" />
              </div>
            </div>
            <div className="text-3xl font-bold text-orange-400 mb-1">
              {(entropyQuality.quality * 100).toFixed(1)}%
            </div>
            <div className="text-sm text-gray-400">Entropy Quality</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-gray-800 rounded-lg p-6 border border-gray-700"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-lg flex items-center justify-center">
                <Activity className="w-6 h-6 text-white" />
              </div>
            </div>
            <div className="text-3xl font-bold text-cyan-400 mb-1">
              {entropySample.length}
            </div>
            <div className="text-sm text-gray-400">Sample Size</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-gray-800 rounded-lg p-6 border border-gray-700"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
            </div>
            <div className="text-3xl font-bold text-green-400 mb-1">CSPRNG</div>
            <div className="text-sm text-gray-400">Source Type</div>
          </motion.div>
        </div>
      )}

      {/* Quality History Chart */}
      {qualityHistory.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-gray-800 rounded-lg p-6 mb-8 border border-gray-700"
        >
          <h3 className="text-lg font-semibold text-white mb-4">Entropy Quality Over Time</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={qualityChartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis
                dataKey="index"
                stroke="#9CA3AF"
                label={{ value: 'Time', position: 'insideBottom', offset: -5 }}
              />
              <YAxis
                stroke="#9CA3AF"
                domain={[0, 1]}
                label={{ value: 'Quality', angle: -90, position: 'insideLeft' }}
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
                dataKey="quality"
                stroke="#F97316"
                strokeWidth={3}
                dot={{ fill: '#F97316', r: 4 }}
                name="Quality"
              />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>
      )}

      {/* Entropy Sample Distribution */}
      {entropySample.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-gray-800 rounded-lg p-6 border border-gray-700"
        >
          <h3 className="text-lg font-semibold text-white mb-4">Current Entropy Sample</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={sampleChartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis
                dataKey="index"
                stroke="#9CA3AF"
                label={{ value: 'Sample Index', position: 'insideBottom', offset: -5 }}
              />
              <YAxis
                stroke="#9CA3AF"
                label={{ value: 'Value', angle: -90, position: 'insideLeft' }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1F2937',
                  border: '1px solid #374151',
                  borderRadius: '0.5rem',
                  color: '#F3F4F6',
                }}
              />
              <Bar dataKey="value" fill="#8B5CF6" />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      )}

      {/* Information Panel */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mt-8 bg-gray-800 rounded-lg p-6 border border-gray-700"
      >
        <h2 className="text-xl font-semibold text-white mb-4">About Entropy Generation</h2>
        <div className="space-y-4 text-gray-300">
          <p>
            <strong className="text-white">CSPRNG:</strong> Cryptographically Secure Pseudo-Random Number Generator
            provides high-quality random noise for consciousness processing.
          </p>
          <p>
            <strong className="text-white">Deterministic Seeding:</strong> Each processing session uses deterministic
            seeds to ensure reproducibility while maintaining randomness within sessions.
          </p>
          <p>
            <strong className="text-white">Entropy → Clusters:</strong> Random noise is transformed into structured
            clusters through online k-means projection, converting chaos into controllable state transitions.
          </p>
        </div>
      </motion.div>
    </div>
  );
}
