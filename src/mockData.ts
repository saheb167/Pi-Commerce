import { Campaign, Segment, VoiceAgent, Tool } from './types';

export const mockCampaigns: Campaign[] = [
  { id: '1', name: 'Recovery - Q1 High Value', audienceSize: 12500, channel: 'Mixed', conversionRate: 18.5, status: 'Active' },
  { id: '2', name: 'KYC Nudge - Tier 2', audienceSize: 45000, channel: 'WhatsApp', conversionRate: 12.2, status: 'Active' },
  { id: '3', name: 'Re-activation Promo', audienceSize: 8900, channel: 'Voice', conversionRate: 5.8, status: 'Paused' },
  { id: '4', name: 'Fraud Check - Urgent', audienceSize: 1200, channel: 'Sms', conversionRate: 45.0, status: 'Active' },
  { id: '5', name: 'Welcome Journey', audienceSize: 156000, channel: 'Mixed', conversionRate: 9.1, status: 'Active' },
];

export const mockSegments: Segment[] = [
  { id: 's1', name: 'High Value Merchants (GTV > $10k)', size: 1250, lastUpdated: '2 hours ago' },
  { id: 's2', name: 'Churn Risk - Inactive > 30d', size: 45200, lastUpdated: '1 day ago' },
  { id: 's3', name: 'New Signups - Last 24h', size: 3200, lastUpdated: '15 mins ago' },
  { id: 's4', name: 'Support Tickets - Pending', size: 850, lastUpdated: '4 hours ago' },
];

export const mockAgents: VoiceAgent[] = [
  { 
    id: 'a1', 
    name: 'Sarah (Support)', 
    language: 'English', 
    status: 'Active', 
    lastUsed: '5 mins ago',
    useCase: 'Customer Support',
    prompt: 'You are a helpful customer support agent for Action Engine...',
    inbound: true
  },
  { 
    id: 'a2', 
    name: 'Raj (Collections)', 
    language: 'Hindi', 
    status: 'Active', 
    lastUsed: '12 mins ago',
    useCase: 'Payment Recovery',
    prompt: 'Namaste, I am Raj from the collections department...',
    inbound: false
  },
  { 
    id: 'a3', 
    name: 'Elena (Sales)', 
    language: 'Spanish', 
    status: 'Testing', 
    lastUsed: 'Yesterday',
    useCase: 'Upselling',
    prompt: 'Hola, soy Elena. Te llamo para...',
    inbound: false
  },
];

export const mockTools: Tool[] = [
  { id: '1', name: 'Fetch User Details', description: 'Retrieve merchant profile and GTV data.', endpoint: 'https://api.actionengine.io/v1/merchants/{{id}}', method: 'GET', status: 'Active', lastUsed: '2 mins ago' },
  { id: '2', name: 'Trigger Payment Link', description: 'Generate and send a secure payment link via SMS/email.', endpoint: 'https://api.actionengine.io/v1/payouts/link', method: 'POST', status: 'Active', lastUsed: '1 hour ago' },
  { id: '3', name: 'Check KYC Status', description: 'Verify identity document submission status.', endpoint: 'https://api.actionengine.io/v1/kyc/verify', method: 'GET', status: 'Inactive', lastUsed: '3 days ago' },
  { id: '4', name: 'Inventory Lookup', description: 'Poll warehouse for product availability.', endpoint: 'https://api.actionengine.io/v1/stock/search', method: 'POST', status: 'Error', lastUsed: '5 mins ago' },
];

export const voiceTemplates = [
  { id: 't1', title: 'Payment Recovery Calls', description: 'Remind customers of pending dues and offer payment links.' },
  { id: 't2', title: 'KYC Completion Calls', description: 'Guide users through missing document uploads for KYC.' },
  { id: 't3', title: 'Fraud Verification Calls', description: 'Confirm suspicious transaction activity with the cardholder.' },
];
