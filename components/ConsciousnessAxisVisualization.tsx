'use client';

import { motion } from 'framer-motion';
import { IPointState } from '@/types/spaceos';

interface ConsciousnessAxisVisualizationProps {
  iPointState: IPointState;
  className?: string;
}

export default function ConsciousnessAxisVisualization({
  iPointState,
  className = '',
}: ConsciousnessAxisVisualizationProps) {
  // Convert -1.0 to 1.0 range to 0-100% for positioning
  const position = ((iPointState.axisPosition + 1) / 2) * 100;

  const getRegionColor = (pos: number): string => {
    if (pos < -0.33) return 'from-blue-500 to-cyan-500';
    if (pos > 0.33) return 'from-orange-500 to-red-500';
    return 'from-green-500 to-emerald-500';
  };

  const getRegionLabel = (pos: number): string => {
    if (pos < -0.33) return 'Deterministic';
    if (pos > 0.33) return 'Entropic';
    return 'Balanced';
  };

  return (
    <div className={`bg-gray-800 rounded-lg p-6 ${className}`}>
      <h3 className="text-lg font-semibold text-white mb-4">Consciousness Axis</h3>

      {/* Axis visualization */}
      <div className="relative">
        {/* Background gradient bar */}
        <div className="h-12 rounded-full bg-gradient-to-r from-blue-500 via-green-500 to-red-500 relative overflow-hidden">
          {/* Labels */}
          <div className="absolute inset-0 flex items-center justify-between px-4 text-xs font-medium text-white">
            <span>Deterministic</span>
            <span>Balanced</span>
            <span>Entropic</span>
          </div>
        </div>

        {/* I-Point indicator */}
        <motion.div
          className="absolute top-0 w-16 h-16 -mt-2"
          style={{ left: `calc(${position}% - 2rem)` }}
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="relative">
            {/* Glow effect */}
            <motion.div
              className="absolute inset-0 bg-white rounded-full"
              animate={{
                opacity: [0.5, 0.8, 0.5],
                scale: [1, 1.2, 1],
              }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
            {/* Main point */}
            <div className="absolute inset-2 bg-white rounded-full shadow-lg flex items-center justify-center">
              <span className="text-xs font-bold text-gray-900">I</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Stats */}
      <div className="mt-12 grid grid-cols-3 gap-4">
        <div className="text-center">
          <div className="text-2xl font-bold text-blue-400">
            {iPointState.axisPosition.toFixed(3)}
          </div>
          <div className="text-xs text-gray-400 mt-1">Position</div>
        </div>
        <div className="text-center">
          <div className={`text-2xl font-bold bg-gradient-to-r ${getRegionColor(iPointState.axisPosition)} bg-clip-text text-transparent`}>
            {getRegionLabel(iPointState.axisPosition)}
          </div>
          <div className="text-xs text-gray-400 mt-1">Region</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-purple-400">
            {Math.abs(iPointState.axisPosition * 100).toFixed(0)}%
          </div>
          <div className="text-xs text-gray-400 mt-1">Intensity</div>
        </div>
      </div>
    </div>
  );
}
