import type { InteractionPriority, InteractionStatus, SessionStatus } from "@/lib/types";

export function StatusDot({ status }: { status: SessionStatus }) {
  return <span className={`status-dot is-${status}`} aria-hidden="true" />;
}

export function PriorityBadge({ priority }: { priority: InteractionPriority }) {
  return <span className={`badge priority is-${priority}`}>{priority}</span>;
}

export function InteractionStatusBadge({ status }: { status: InteractionStatus }) {
  return <span className={`badge is-${status}`}>{status}</span>;
}
