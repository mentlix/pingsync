import type { AgentSession, Connection, Interaction, NotificationPreferences, VoiceCall } from "@/lib/types";

export const connections: Connection[] = [
  { id: "conn_macbook", name: "Claude Code", provider: "claude-code", deviceName: "Manish’s MacBook Pro", status: "connected", lastSeenAt: "Just now", version: "Companion 0.1.0" },
  { id: "conn_studio", name: "Claude Code", provider: "claude-code", deviceName: "Studio Mac", status: "offline", lastSeenAt: "2 days ago", version: "Companion 0.1.0" },
];

export const sessions: AgentSession[] = [
  { id: "ses_checkout", provider: "claude-code", title: "Refactor checkout state machine", projectName: "acme-store", projectPath: "~/work/acme-store", branch: "feat/checkout-reliability", status: "waiting", startedAt: "Today, 9:42 PM", updatedAt: "12 sec ago", connectionId: "conn_macbook", progress: "Waiting for approval", summary: "Claude has completed the state transition audit and needs approval before replacing the legacy reducer." },
  { id: "ses_mobile", provider: "claude-code", title: "Build mobile notification inbox", projectName: "pingsync-mobile", projectPath: "~/work/pingsync-mobile", branch: "main", status: "working", startedAt: "Today, 8:18 PM", updatedAt: "1 min ago", connectionId: "conn_macbook", progress: "Running unit tests", summary: "Implementing grouped notifications and validating offline recovery behavior." },
  { id: "ses_billing", provider: "claude-code", title: "Fix duplicate invoice webhook", projectName: "billing-api", projectPath: "~/work/billing-api", branch: "fix/idempotency", status: "working", startedAt: "Today, 7:55 PM", updatedAt: "3 min ago", connectionId: "conn_macbook", progress: "Investigating logs", summary: "Tracing provider webhook retries through the idempotency middleware." },
  { id: "ses_docs", provider: "claude-code", title: "Refresh API quickstart", projectName: "developer-docs", projectPath: "~/work/developer-docs", branch: "docs/quickstart", status: "completed", startedAt: "Yesterday, 4:10 PM", updatedAt: "Yesterday", connectionId: "conn_macbook", progress: "Completed", summary: "Updated the quickstart and verified all code samples." },
];

export const interactions: Interaction[] = [
  { id: "int_approve", sessionId: "ses_checkout", projectName: "acme-store", sessionTitle: "Refactor checkout state machine", kind: "permission", priority: "high", status: "pending", question: "May I replace the legacy checkout reducer and delete the three obsolete reducer files?", context: "The new state machine passes 48 tests. This removes 612 lines and changes the public CheckoutState type. Git can recover the deleted files.", options: ["Approve and continue", "Keep the legacy files", "Stop and show me the diff"], createdAt: "12 sec ago", expiresAt: "in 29 min", channel: "phone" },
  { id: "int_auth", sessionId: "ses_mobile", projectName: "pingsync-mobile", sessionTitle: "Build mobile notification inbox", kind: "clarification", priority: "medium", status: "pending", question: "Should notification previews be visible on the lock screen before device authentication?", context: "The current design shows the project name and question excerpt. Hiding previews improves privacy but adds a tap before developers can triage requests.", options: ["Hide all previews", "Show project only", "Show full preview"], createdAt: "6 min ago", expiresAt: "in 54 min", channel: "push" },
  { id: "int_schema", sessionId: "ses_billing", projectName: "billing-api", sessionTitle: "Fix duplicate invoice webhook", kind: "decision", priority: "medium", status: "answered", question: "Use the existing webhook_events table or introduce a dedicated invoice idempotency table?", context: "Both approaches preserve idempotency. The shared table requires no migration.", createdAt: "Today, 8:03 PM", response: "Use the existing webhook_events table and add the provider event ID index.", respondedAt: "Today, 8:08 PM", channel: "in-app" },
  { id: "int_complete", sessionId: "ses_docs", projectName: "developer-docs", sessionTitle: "Refresh API quickstart", kind: "completion", priority: "low", status: "answered", question: "Task completed: API quickstart refreshed and all links validated.", context: "12 pages changed. Link checker completed with no failures.", createdAt: "Yesterday, 5:24 PM", response: "Acknowledged", respondedAt: "Yesterday, 5:31 PM", channel: "push" },
];

export const calls: VoiceCall[] = [
  { id: "call_104", interactionId: "int_approve", projectName: "acme-store", phone: "+91 ••••• ••482", status: "missed", outcome: "No answer — push fallback sent", startedAt: "Today, 10:03 PM", durationSeconds: 18 },
  { id: "call_103", interactionId: "int_schema", projectName: "billing-api", phone: "+91 ••••• ••482", status: "completed", outcome: "Response captured and delivered", startedAt: "Today, 8:05 PM", durationSeconds: 74 },
  { id: "call_102", interactionId: "int_complete", projectName: "developer-docs", phone: "+91 ••••• ••482", status: "completed", outcome: "Completion summary delivered", startedAt: "Yesterday, 5:25 PM", durationSeconds: 39 },
  { id: "call_101", interactionId: "int_auth", projectName: "pingsync-mobile", phone: "+91 ••••• ••482", status: "failed", outcome: "Provider timeout — retried by push", startedAt: "Dec 13, 3:40 PM", durationSeconds: 0 },
];

export const preferences: NotificationPreferences = {
  phoneNumber: "+91 98765 43482", phoneVerified: true, quietHoursEnabled: true,
  quietHoursStart: "22:30", quietHoursEnd: "07:30", timezone: "Asia/Kolkata",
  critical: "phone", high: "phone", medium: "push", low: "push",
};
