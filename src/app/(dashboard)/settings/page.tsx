import { BellRing, Check, Clock3, Phone, Save, ShieldCheck, Smartphone } from "lucide-react";
import { getPreferences } from "@/lib/repository";

export const dynamic = "force-dynamic";

export default async function SettingsPage() {
  const preferences = await getPreferences();
  return <div className="page settings-page"><header className="studio-head"><div><p className="eyebrow">Preferences</p><h1>Settings</h1><p>Control how and when PingSync brings agent interactions to you.</p></div><button className="button button-primary"><Save />Save changes</button></header>
    <div className="settings-layout"><nav className="settings-nav"><a className="active"><BellRing />Notifications</a><a><Phone />Voice & calling</a><a><Smartphone />Devices</a><a><ShieldCheck />Security</a></nav><main className="settings-main">
      <section className="studio-card settings-section"><header className="studio-card-head"><div><h2>Phone number</h2><p>Used for high-priority agent calls.</p></div></header><div className="settings-body"><label className="field"><span>Mobile number</span><div className="verified-input"><input defaultValue={preferences.phoneNumber} /><span><Check />Verified</span></div></label><p className="field-hint">PingSync will only call for priorities you select below.</p></div></section>
      <section className="studio-card settings-section"><header className="studio-card-head"><div><h2>Notification routing</h2><p>Choose the default channel for each interaction priority.</p></div></header><div className="routing-table"><div className="routing-head"><span>Priority</span><span>Example</span><span>Notify with</span></div>{[
        ["Critical", "Destructive operation", preferences.critical], ["High", "Agent blocked", preferences.high], ["Medium", "Clarification", preferences.medium], ["Low", "Task completed", preferences.low],
      ].map(([priority, example, channel]) => <label key={priority}><span><i className={`priority-dot is-${priority.toLowerCase()}`} /><strong>{priority}</strong></span><span>{example}</span><select defaultValue={channel}><option value="phone">Phone call</option><option value="push">Push notification</option><option value="sms">Text message</option><option value="in-app">Dashboard only</option></select></label>)}</div></section>
      <section className="studio-card settings-section"><header className="studio-card-head"><div><h2>Quiet hours</h2><p>Silence non-critical calls and notifications overnight.</p></div><label className="switch"><input type="checkbox" defaultChecked={preferences.quietHoursEnabled} /><span /></label></header><div className="settings-body quiet-grid"><label className="field"><span>From</span><input type="time" defaultValue={preferences.quietHoursStart} /></label><label className="field"><span>Until</span><input type="time" defaultValue={preferences.quietHoursEnd} /></label><label className="field"><span>Timezone</span><select defaultValue={preferences.timezone}><option>Asia/Kolkata</option><option>America/Los_Angeles</option><option>Europe/London</option></select></label><div className="quiet-note"><Clock3 /><span><strong>Critical approvals still ring</strong><p>PingSync never suppresses a destructive-operation approval unless you explicitly disable calling.</p></span></div></div></section>
    </main></div>
  </div>;
}
