export type View = 'dashboard' | 'campaigns' | 'segments' | 'agents' | 'tool-library' | 'settings';

export interface Campaign {
  id: string;
  name: string;
  audienceSize: number;
  channel: 'WhatsApp' | 'Voice' | 'Sms' | 'Mixed';
  conversionRate: number;
  status: 'Active' | 'Paused';
}

export interface Segment {
  id: string;
  name: string;
  size: number;
  lastUpdated: string;
}

export interface VoiceAgent {
  id: string;
  name: string;
  language: string;
  status: 'Active' | 'Testing';
  lastUsed: string;
  useCase: string;
  prompt: string;
  inbound: boolean;
}

export interface Tool {
  id: string;
  name: string;
  description?: string;
  endpoint: string;
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  status: 'Active' | 'Inactive' | 'Error';
  lastUsed: string;
}
