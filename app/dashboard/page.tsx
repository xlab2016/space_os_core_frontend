'use client';

import { useEffect, useState } from 'react';
import { getApiClient } from '@/lib/api-client';
import { SystemInfo } from '@/types/spaceos';
import { Activity, Brain, Database, Zap, TrendingUp, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

export default function DashboardPage() {
  const [systemInfo, setSystemInfo] = useState<SystemInfo | null>(null);
  const [isHealthy, setIsHealthy] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const apiClient = getApiClient();
        const [health, info] = await Promise.all([
          apiClient.checkHealth(),
          apiClient.getSystemInfo(),
        ]);
        setIsHealthy(health.status === 'Healthy' || health.status === 'healthy');
        setSystemInfo(info);
      } catch (error) {
        console.error('Failed to fetch system info:', error);
        setIsHealthy(false);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 10000); // Update every 10 seconds
    return () => clearInterval(interval);
  }, []);

  const stats = [
    {
      name: 'System Status',
      value: isHealthy ? 'Healthy' : 'Offline',
      icon: Activity,
      color: isHealthy ? 'text-green-400' : 'text-red-400',
      bgColor: isHealthy ? 'bg-green-500/20' : 'bg-red-500/20',
    },
    {
      name: 'Active Sessions',
      value: systemInfo?.sessionsActive ?? 0,
      icon: Brain,
      color: 'text-cyan-400',
      bgColor: 'bg-cyan-500/20',
    },
    {
      name: 'System Version',
      value: systemInfo?.version ?? 'N/A',
      icon: Database,
      color: 'text-purple-400',
      bgColor: 'bg-purple-500/20',
    },
    {
      name: 'Uptime',
      value: systemInfo ? `${Math.floor(systemInfo.uptime / 3600)}h` : 'N/A',
      icon: Clock,
      color: 'text-orange-400',
      bgColor: 'bg-orange-500/20',
    },
  ];

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Dashboard Overview</h1>
        <p className="text-gray-400">Monitor your SpaceOS consciousness engine</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-gray-800 rounded-lg p-6 border border-gray-700"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 ${stat.bgColor} rounded-lg flex items-center justify-center`}>
                  <Icon className={`w-6 h-6 ${stat.color}`} />
                </div>
              </div>
              <div className={`text-2xl font-bold ${stat.color} mb-1`}>
                {stat.value}
              </div>
              <div className="text-sm text-gray-400">{stat.name}</div>
            </motion.div>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="bg-gray-800 rounded-lg p-6 mb-8 border border-gray-700">
        <h2 className="text-xl font-semibold text-white mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <a
            href="/dashboard/consciousness"
            className="bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-500/30 rounded-lg p-4 hover:border-cyan-500 transition-colors"
          >
            <div className="flex items-center space-x-3">
              <Brain className="w-6 h-6 text-cyan-400" />
              <div>
                <div className="text-white font-semibold">Consciousness Flow</div>
                <div className="text-sm text-gray-400">Monitor I-point movement</div>
              </div>
            </div>
          </a>

          <a
            href="/dashboard/processes"
            className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/30 rounded-lg p-4 hover:border-green-500 transition-colors"
          >
            <div className="flex items-center space-x-3">
              <Activity className="w-6 h-6 text-green-400" />
              <div>
                <div className="text-white font-semibold">Process Percepts</div>
                <div className="text-sm text-gray-400">Submit new perceptions</div>
              </div>
            </div>
          </a>

          <a
            href="/dashboard/knowledge"
            className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 rounded-lg p-4 hover:border-purple-500 transition-colors"
          >
            <div className="flex items-center space-x-3">
              <Database className="w-6 h-6 text-purple-400" />
              <div>
                <div className="text-white font-semibold">Knowledge Base</div>
                <div className="text-sm text-gray-400">Browse stored data</div>
              </div>
            </div>
          </a>
        </div>
      </div>

      {/* System Architecture Diagram */}
      <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
        <h2 className="text-xl font-semibold text-white mb-4">System Architecture</h2>
        <div className="flex flex-col space-y-4 text-gray-300">
          <div className="flex items-center space-x-4">
            <div className="w-40 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg p-3 text-center text-white font-semibold">
              Perception Input
            </div>
            <div className="text-gray-400">→</div>
            <div className="w-40 bg-gradient-to-r from-cyan-500 to-teal-500 rounded-lg p-3 text-center text-white font-semibold">
              Entropy Gen
            </div>
            <div className="text-gray-400">→</div>
            <div className="w-40 bg-gradient-to-r from-teal-500 to-green-500 rounded-lg p-3 text-center text-white font-semibold">
              Projector
            </div>
          </div>
          <div className="flex items-center justify-center">
            <div className="text-gray-400">↓</div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="w-40 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg p-3 text-center text-white font-semibold">
              State Engine
            </div>
            <div className="text-gray-400">→</div>
            <div className="w-40 bg-gradient-to-r from-emerald-500 to-purple-500 rounded-lg p-3 text-center text-white font-semibold">
              Semantic Proc
            </div>
            <div className="text-gray-400">→</div>
            <div className="w-40 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg p-3 text-center text-white font-semibold">
              LLM / Output
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
