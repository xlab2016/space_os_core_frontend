import axios, { AxiosInstance } from 'axios';
import type {
  Percept,
  AgentContext,
  ProcessingResult,
  IPointState,
  ContextState,
  EntropyQuality,
  SafetyValidation,
  SystemInfo,
  ConsciousnessFlowStatus,
} from '@/types/spaceos';

export class SpaceOSApiClient {
  private client: AxiosInstance;
  private baseURL: string;

  constructor(baseURL: string = process.env.NEXT_PUBLIC_SPACEOS_API_URL || 'https://localhost:5001') {
    this.baseURL = baseURL;
    this.client = axios.create({
      baseURL: this.baseURL,
      timeout: 30000,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }

  // Consciousness Processing
  async processPercept(percept: Percept, context: AgentContext): Promise<ProcessingResult> {
    const response = await this.client.post('/api/spacecore/percepts', {
      percept,
      context,
    });
    return response.data;
  }

  async getIPointState(sessionId: string): Promise<IPointState> {
    const response = await this.client.get(`/api/spacecore/state/${sessionId}`);
    return response.data;
  }

  async getContextState(sessionId: string): Promise<ContextState> {
    const response = await this.client.get(`/api/spacecore/context/${sessionId}`);
    return response.data;
  }

  async startConsciousnessFlow(sessionId: string): Promise<ConsciousnessFlowStatus> {
    const response = await this.client.post(`/api/spacecore/flow/start/${sessionId}`);
    return response.data;
  }

  async stopConsciousnessFlow(sessionId: string): Promise<ConsciousnessFlowStatus> {
    const response = await this.client.post(`/api/spacecore/flow/stop/${sessionId}`);
    return response.data;
  }

  // Entropy
  async getEntropySample(): Promise<number[]> {
    const response = await this.client.get('/api/spacecore/entropy/sample');
    return response.data;
  }

  async getEntropyQuality(): Promise<EntropyQuality> {
    const response = await this.client.get('/api/spacecore/entropy/quality');
    return response.data;
  }

  // Safety
  async validateContent(content: string): Promise<SafetyValidation> {
    const response = await this.client.post('/api/spacecore/safety/validate', {
      content,
    });
    return response.data;
  }

  // System
  async getSystemInfo(): Promise<SystemInfo> {
    const response = await this.client.get('/api/spacecore/info');
    return response.data;
  }

  async checkHealth(): Promise<{ status: string }> {
    const response = await this.client.get('/health');
    return response.data;
  }
}

// Singleton instance
let apiClient: SpaceOSApiClient | null = null;

export function getApiClient(): SpaceOSApiClient {
  if (!apiClient) {
    apiClient = new SpaceOSApiClient();
  }
  return apiClient;
}
