export interface ProtocolTroubleshooting {
  problem: string;
  reason: string;
  solution: string;
}

export interface Protocol {
  id: string;
  title: string;
  authorId: string;
  authorName: string;
  description: string;
  materials: string[];
  steps: ProtocolStep[];
  troubleshooting?: ProtocolTroubleshooting[];
  category: string;
  createdAt: number;
  updatedAt: number;
}

export interface ProtocolStep {
  stepNumber: number;
  instruction: string;
  timerDurationSecs?: number;
}

export interface ForumPost {
  id: string;
  title: string;
  body: string;
  authorId: string;
  authorName: string;
  category: string;
  createdAt: number;
  updatedAt: number;
  repliesCount: number;
}

export interface ExperimentNote {
  id: string;
  title: string;
  protocolId?: string | null;
  notes: string;
  createdAt: number;
  updatedAt: number;
}
