// SpaceOS Core API Types

export interface Percept {
  source: string;
  type: string;
  content: string;
  timestamp: string;
}

export interface AgentContext {
  sessionId: string;
  userId: string;
}

export interface IPointState {
  axisPosition: number; // -1.0 to 1.0
  timestamp: string;
}

export interface SubjectiveState {
  valence: number;
  arousal: number;
  intensity: number;
}

export interface Thought {
  content: string;
  timestamp: string;
  confidence: number;
}

export interface Solution {
  description: string;
  priority: number;
  feasibility: number;
}

export interface ProcessingTrace {
  deterministicKey: string;
  noiseHash: string;
  clusterHash: string;
  projectorVersion: string;
  contextHash: string;
}

export interface ProcessingResult {
  states: SubjectiveState[];
  thoughts: Thought[];
  solutions: Solution[];
  iPointState: IPointState;
  trace: ProcessingTrace;
}

export interface EntropyQuality {
  quality: number;
  timestamp: string;
}

export interface SafetyValidation {
  isValid: boolean;
  safetyScore: number;
  flags: string[];
  sandboxed: boolean;
}

export interface SystemInfo {
  version: string;
  uptime: number;
  sessionsActive: number;
}

export interface ContextState {
  sessionId: string;
  userId: string;
  iPointPosition: number;
  lastUpdated: string;
  perceptsProcessed: number;
}

export interface ConsciousnessFlowStatus {
  isActive: boolean;
  sessionId: string;
  startedAt?: string;
}
