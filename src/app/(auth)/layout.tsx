import { Brand } from "@/components/brand";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return <main className="auth-layout"><div className="auth-brand"><Brand /></div>{children}<p className="auth-legal">By continuing, you agree to PingSync’s Terms and Privacy Policy.</p></main>;
}
