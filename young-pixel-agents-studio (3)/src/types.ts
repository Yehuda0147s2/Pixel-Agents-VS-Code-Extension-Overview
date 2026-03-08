import { LucideIcon } from 'lucide-react';

export type AgentSkill = 'API' | 'Web' | 'React' | 'TS' | 'DB' | 'Auth' | 'Flask' | 'Python' | 'UI' | 'Testing' | 'IDE' | 'Config';

export interface Agent {
  id: string;
  name: string;
  level: number;
  avatar: string;
  skills: AgentSkill[];
  progress: number;
  status: 'Idle' | 'Building' | 'Testing' | 'UI Design' | 'Database';
  color: string;
  model?: string;
}

export interface ChatMessage {
  id: string;
  sender: string;
  text: string;
  timestamp: Date;
  isAgent: boolean;
  agentId?: string;
}

export interface FileNode {
  id: string;
  name: string;
  type: 'file' | 'directory';
  children?: FileNode[];
  content?: string;
  language?: string;
}

export interface WorkflowStep {
  id: string;
  title: string;
  assignedTo: string;
  model: string;
  status: 'pending' | 'running' | 'completed' | 'failed';
}

export interface APIKey {
  id: string;
  name: string;
  provider: 'Gemini' | 'OpenAI' | 'Anthropic';
  key: string;
  isDefault: boolean;
}

export interface ProjectGenerationRequest {
  prompt: string;
  techStack: string[];
  complexity: 'Simple' | 'Medium' | 'Advanced';
}
