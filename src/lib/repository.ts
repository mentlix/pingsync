import "server-only";
import { calls as demoCalls, connections as demoConnections, interactions as demoInteractions, preferences as demoPreferences, sessions as demoSessions } from "@/lib/fixtures";
import { hasDatabase, query } from "@/lib/db";
import { requireCurrentUser } from "@/lib/auth";
import type { AgentSession, Connection, Interaction, NotificationPreferences, VoiceCall } from "@/lib/types";

export async function listConnections(): Promise<Connection[]> {
  if (!hasDatabase()) return demoConnections;
  const user = await requireCurrentUser();
  const { rows } = await query<Connection>(`select id::text, name, provider, device_name as "deviceName", status, last_seen_at::text as "lastSeenAt", version from agent_connections where user_id=$1 order by last_seen_at desc`, [user.id]);
  return rows;
}

export async function listSessions(): Promise<AgentSession[]> {
  if (!hasDatabase()) return demoSessions;
  const user = await requireCurrentUser();
  const { rows } = await query<AgentSession>(`select id::text, provider, title, project_name as "projectName", project_path as "projectPath", branch, status, started_at::text as "startedAt", updated_at::text as "updatedAt", connection_id::text as "connectionId", progress, summary from agent_sessions where user_id=$1 order by updated_at desc`, [user.id]);
  return rows;
}

export async function getSession(id: string) {
  return (await listSessions()).find((session) => session.id === id) ?? null;
}

export async function listInteractions(): Promise<Interaction[]> {
  if (!hasDatabase()) return demoInteractions;
  const user = await requireCurrentUser();
  const { rows } = await query<Interaction>(`select i.id::text, i.session_id::text as "sessionId", s.project_name as "projectName", s.title as "sessionTitle", i.kind, i.priority, i.status, i.question, i.context, i.options, i.created_at::text as "createdAt", i.expires_at::text as "expiresAt", r.response, r.created_at::text as "respondedAt", i.notification_channel as channel from pending_interactions i join agent_sessions s on s.id=i.session_id left join lateral (select response, created_at from interaction_responses where interaction_id=i.id order by created_at desc limit 1) r on true where s.user_id=$1 order by i.created_at desc`, [user.id]);
  return rows;
}

export async function listCalls(): Promise<VoiceCall[]> {
  if (!hasDatabase()) return demoCalls;
  const user = await requireCurrentUser();
  const { rows } = await query<VoiceCall>(`select v.id::text, v.interaction_id::text as "interactionId", s.project_name as "projectName", v.phone, v.status, v.outcome, v.started_at::text as "startedAt", v.duration_seconds as "durationSeconds" from voice_calls v join pending_interactions i on i.id=v.interaction_id join agent_sessions s on s.id=i.session_id where s.user_id=$1 order by v.started_at desc`, [user.id]);
  return rows;
}

export async function getPreferences(): Promise<NotificationPreferences> {
  if (!hasDatabase()) return demoPreferences;
  const user = await requireCurrentUser();
  const { rows } = await query<NotificationPreferences>(`select phone_number as "phoneNumber", phone_verified as "phoneVerified", quiet_hours_enabled as "quietHoursEnabled", quiet_hours_start::text as "quietHoursStart", quiet_hours_end::text as "quietHoursEnd", timezone, critical_channel as critical, high_channel as high, medium_channel as medium, low_channel as low from notification_preferences where user_id=$1 limit 1`, [user.id]);
  return rows[0] ?? demoPreferences;
}

export async function saveInteractionResponse(interactionId: string, response: string) {
  if (!hasDatabase()) return { delivered: true, demo: true };
  const user = await requireCurrentUser();
  await query(`with owned as (
    select i.id from pending_interactions i join agent_sessions s on s.id=i.session_id
    where i.id=$1 and i.status='pending' and s.user_id=$3
  ), response as (
    insert into interaction_responses (interaction_id, response, source, delivery_status)
    select id, $2, 'web', 'queued' from owned returning interaction_id
  ) update pending_interactions set status='answered', answered_at=now()
    where id in (select interaction_id from response)`, [interactionId, response, user.id]);
  return { delivered: true, demo: false };
}
