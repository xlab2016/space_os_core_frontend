'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Settings, Server, Cpu, Database, Save } from 'lucide-react';

export default function SettingsPage() {
  const [apiUrl, setApiUrl] = useState(
    process.env.NEXT_PUBLIC_SPACEOS_API_URL || 'https://localhost:5001'
  );
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [refreshInterval, setRefreshInterval] = useState(5);
  const [theme, setTheme] = useState('dark');

  const handleSave = () => {
    // In a real app, this would save to local storage or backend
    alert('Settings saved successfully!');
  };

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Settings</h1>
        <p className="text-gray-400">Configure your SpaceOS frontend</p>
      </div>

      {/* API Settings */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gray-800 rounded-lg p-6 mb-6 border border-gray-700"
      >
        <div className="flex items-center space-x-3 mb-4">
          <Server className="w-6 h-6 text-cyan-400" />
          <h2 className="text-xl font-semibold text-white">API Configuration</h2>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">
              Backend API URL
            </label>
            <input
              type="text"
              value={apiUrl}
              onChange={(e) => setApiUrl(e.target.value)}
              className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-cyan-500"
              placeholder="https://localhost:5001"
            />
            <p className="text-xs text-gray-500 mt-1">
              URL of the SpaceOS Core backend API
            </p>
          </div>
        </div>
      </motion.div>

      {/* Display Settings */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-gray-800 rounded-lg p-6 mb-6 border border-gray-700"
      >
        <div className="flex items-center space-x-3 mb-4">
          <Cpu className="w-6 h-6 text-purple-400" />
          <h2 className="text-xl font-semibold text-white">Display Settings</h2>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-white font-medium">Auto Refresh</div>
              <div className="text-sm text-gray-400">
                Automatically refresh data at regular intervals
              </div>
            </div>
            <button
              onClick={() => setAutoRefresh(!autoRefresh)}
              className={`w-12 h-6 rounded-full transition-colors ${
                autoRefresh ? 'bg-cyan-500' : 'bg-gray-700'
              }`}
            >
              <div
                className={`w-5 h-5 bg-white rounded-full transition-transform ${
                  autoRefresh ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          {autoRefresh && (
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">
                Refresh Interval (seconds)
              </label>
              <input
                type="number"
                value={refreshInterval}
                onChange={(e) => setRefreshInterval(parseInt(e.target.value))}
                min="1"
                max="60"
                className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-cyan-500"
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">
              Theme
            </label>
            <select
              value={theme}
              onChange={(e) => setTheme(e.target.value)}
              className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-cyan-500"
            >
              <option value="dark">Dark</option>
              <option value="light">Light (Coming Soon)</option>
            </select>
          </div>
        </div>
      </motion.div>

      {/* Data Settings */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-gray-800 rounded-lg p-6 mb-6 border border-gray-700"
      >
        <div className="flex items-center space-x-3 mb-4">
          <Database className="w-6 h-6 text-green-400" />
          <h2 className="text-xl font-semibold text-white">Data Settings</h2>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-white font-medium">History Limit</div>
              <div className="text-sm text-gray-400">
                Maximum number of historical data points to keep
              </div>
            </div>
            <input
              type="number"
              defaultValue={50}
              className="w-24 bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-cyan-500"
            />
          </div>

          <button className="w-full bg-red-500/20 border border-red-500 text-red-400 px-4 py-2 rounded-lg hover:bg-red-500/30 transition-colors">
            Clear All Local Data
          </button>
        </div>
      </motion.div>

      {/* Save Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <button
          onClick={handleSave}
          className="flex items-center space-x-2 bg-gradient-to-r from-cyan-500 to-purple-500 text-white px-8 py-3 rounded-lg font-semibold hover:from-cyan-600 hover:to-purple-600 transition-all"
        >
          <Save className="w-5 h-5" />
          <span>Save Settings</span>
        </button>
      </motion.div>

      {/* System Info */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mt-8 bg-gray-800 rounded-lg p-6 border border-gray-700"
      >
        <div className="flex items-center space-x-3 mb-4">
          <Settings className="w-6 h-6 text-orange-400" />
          <h2 className="text-xl font-semibold text-white">About</h2>
        </div>

        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-400">Frontend Version</span>
            <span className="text-white font-mono">0.1.0</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Framework</span>
            <span className="text-white">Next.js 15 + React 18</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Backend</span>
            <span className="text-white">SpaceOS Core (C# .NET 8)</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
