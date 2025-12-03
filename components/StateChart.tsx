'use client';

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { SubjectiveState } from '@/types/spaceos';

interface StateChartProps {
  states: SubjectiveState[];
  className?: string;
}

export default function StateChart({ states, className = '' }: StateChartProps) {
  // Add timestamps for visualization
  const data = states.map((state, index) => ({
    index,
    valence: state.valence,
    arousal: state.arousal,
    intensity: state.intensity,
  }));

  return (
    <div className={`bg-gray-800 rounded-lg p-6 ${className}`}>
      <h3 className="text-lg font-semibold text-white mb-4">Subjective States Timeline</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
          <XAxis
            dataKey="index"
            stroke="#9CA3AF"
            label={{ value: 'Time', position: 'insideBottom', offset: -5 }}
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
          <Legend />
          <Line
            type="monotone"
            dataKey="valence"
            stroke="#10B981"
            strokeWidth={2}
            dot={{ fill: '#10B981', r: 3 }}
            name="Valence"
          />
          <Line
            type="monotone"
            dataKey="arousal"
            stroke="#3B82F6"
            strokeWidth={2}
            dot={{ fill: '#3B82F6', r: 3 }}
            name="Arousal"
          />
          <Line
            type="monotone"
            dataKey="intensity"
            stroke="#F59E0B"
            strokeWidth={2}
            dot={{ fill: '#F59E0B', r: 3 }}
            name="Intensity"
          />
        </LineChart>
      </ResponsiveContainer>

      {/* Current state cards */}
      {states.length > 0 && (
        <div className="mt-6 grid grid-cols-3 gap-4">
          <div className="bg-gray-900 rounded-lg p-4">
            <div className="text-sm text-gray-400 mb-1">Valence</div>
            <div className="text-2xl font-bold text-green-400">
              {states[states.length - 1].valence.toFixed(3)}
            </div>
          </div>
          <div className="bg-gray-900 rounded-lg p-4">
            <div className="text-sm text-gray-400 mb-1">Arousal</div>
            <div className="text-2xl font-bold text-blue-400">
              {states[states.length - 1].arousal.toFixed(3)}
            </div>
          </div>
          <div className="bg-gray-900 rounded-lg p-4">
            <div className="text-sm text-gray-400 mb-1">Intensity</div>
            <div className="text-2xl font-bold text-orange-400">
              {states[states.length - 1].intensity.toFixed(3)}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
