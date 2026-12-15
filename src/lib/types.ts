export type AgentProvider = "claude-code" | "codex" | "cursor";
export type SessionStatus = "working" | "waiting" | "completed" | "offline";
export type InteractionPriority = "critical" | "high" | "medium" | "low" | "informational";
export type InteractionStatus = "pending" | "answered" | "expired" | "failed";
export type InteractionKind = "permission" | "decision" | "clarification" | "completion";

export type Connection = {
  id: string;
  name: string;
  provider: AgentProvider;
  deviceName: string;
  status: "connected" | "needs_attention" | "offline";
  lastSeenAt: string;
  version: string;
};

export type AgentSession = {
  id: string;
  provider: AgentProvider;
  title: string;
  projectName: string;
  projectPath: string;
  branch: string;
  status: SessionStatus;
  startedAt: string;
  updatedAt: string;
  connectionId: string;
  progress: string;
  summary: string;
};

export type Interaction = {
  id: string;
  sessionId: string;
  projectName: string;
  sessionTitle: string;
  kind: InteractionKind;
  priority: InteractionPriority;
  status: InteractionStatus;
  question: string;
  context: string;
  options?: string[];
  createdAt: string;
  expiresAt?: string;
  response?: string;
  respondedAt?: string;
  channel: "phone" | "push" | "in-app" | "sms";
};

export type VoiceCall = {
  id: string;
  interactionId: string;
  projectName: string;
  phone: string;
  status: "completed" | "missed" | "failed" | "in-progress";
  outcome: string;
  startedAt: string;
  durationSeconds: number;
};

export type NotificationPreferences = {
  phoneNumber: string;
  phoneVerified: boolean;
  quietHoursEnabled: boolean;
  quietHoursStart: string;
  quietHoursEnd: string;
  timezone: string;
  critical: string;
  high: string;
  medium: string;
  low: string;
};
