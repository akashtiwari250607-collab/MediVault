"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Shield, Mail, Lock, Eye, EyeOff, ArrowRight, CheckCircle2 } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [role, setRole] = useState<"Doctor" | "Receptionist" | "Admin">("Doctor");
  const [email, setEmail] = useState("sharma.surgeon@medivault.com");
  const [password, setPassword] = useState("password123");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/");
  };

  return (
    <div style={{ minHeight: "100vh", background: "#EEF0F8", display: "flex", alignItems: "center", justifyContent: "center", padding: "24px", fontFamily: "'Inter', system-ui, sans-serif" }}>
      {/* Outer Card */}
      <div style={{ background: "#fff", borderRadius: "20px", boxShadow: "0 8px 40px rgba(0,0,0,0.10)", overflow: "hidden", display: "flex", width: "100%", maxWidth: "900px", minHeight: "560px" }}>

        {/* ── LEFT PANEL ── */}
        <div style={{ flex: "1 1 55%", background: "linear-gradient(135deg, #EEF2FF 0%, #E0E7FF 50%, #EFF6FF 100%)", padding: "40px", display: "flex", flexDirection: "column", justifyContent: "space-between", minWidth: 0 }}>
          {/* Logo */}
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div style={{ width: "34px", height: "34px", borderRadius: "10px", background: "#2563EB", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Shield style={{ width: "18px", height: "18px", color: "#fff" }} />
            </div>
            <span style={{ fontWeight: 800, fontSize: "18px", color: "#2563EB", letterSpacing: "-0.5px" }}>MediVault</span>
          </div>

          {/* Hero Image + Text */}
          <div style={{ textAlign: "center" }}>
            <div style={{ borderRadius: "16px", overflow: "hidden", boxShadow: "0 12px 36px rgba(37,99,235,0.18)", marginBottom: "24px", position: "relative" }}>
              <img
                src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=700"
                alt="MediVault Dashboard"
                style={{ width: "100%", height: "220px", objectFit: "cover", display: "block" }}
              />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(30,41,59,0.55), transparent)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <div style={{ width: "56px", height: "56px", borderRadius: "16px", background: "rgba(255,255,255,0.18)", backdropFilter: "blur(8px)", border: "1px solid rgba(255,255,255,0.3)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Shield style={{ width: "30px", height: "30px", color: "#fff" }} />
                </div>
              </div>
            </div>
            <h1 style={{ fontSize: "22px", fontWeight: 800, color: "#1E293B", lineHeight: 1.3, marginBottom: "10px" }}>
              Secure, HIPAA–compliant patient<br />management.
            </h1>
            <p style={{ fontSize: "13px", color: "#64748B", lineHeight: 1.6, maxWidth: "340px", margin: "0 auto" }}>
              Empowering clinicians with enterprise-grade security and intuitive data visualization for better patient outcomes.
            </p>
          </div>

          {/* Security Badges */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "20px", fontSize: "12px", fontWeight: 600, color: "#64748B" }}>
            <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <Shield style={{ width: "14px", height: "14px", color: "#2563EB" }} />
              HIPAA SECURE
            </span>
            <span style={{ color: "#CBD5E1" }}>•</span>
            <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <Lock style={{ width: "14px", height: "14px", color: "#2563EB" }} />
              AES-256 ENCRYPTED
            </span>
          </div>
        </div>

        {/* ── RIGHT PANEL ── */}
        <div style={{ flex: "1 1 45%", background: "#fff", padding: "48px 40px", display: "flex", flexDirection: "column", justifyContent: "center", minWidth: 0 }}>
          <div style={{ maxWidth: "340px", width: "100%", margin: "0 auto" }}>
            {/* Heading */}
            <h2 style={{ fontSize: "24px", fontWeight: 800, color: "#1E293B", marginBottom: "6px" }}>Welcome back</h2>
            <p style={{ fontSize: "13px", color: "#64748B", marginBottom: "24px" }}>Please enter your credentials to access your workspace.</p>

            {/* Role Selector */}
            <div style={{ marginBottom: "20px" }}>
              <label style={{ display: "block", fontSize: "12px", fontWeight: 700, color: "#1E293B", marginBottom: "8px" }}>Access Role</label>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "4px", padding: "4px", background: "#F1F5F9", borderRadius: "12px", border: "1px solid #E2E8F0" }}>
                {(["Doctor", "Receptionist", "Admin"] as const).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRole(r)}
                    style={{
                      padding: "8px 4px",
                      fontSize: "12px",
                      fontWeight: 700,
                      borderRadius: "8px",
                      border: "none",
                      cursor: "pointer",
                      transition: "all 0.15s",
                      background: role === r ? "#2563EB" : "transparent",
                      color: role === r ? "#fff" : "#64748B",
                      boxShadow: role === r ? "0 2px 8px rgba(37,99,235,0.25)" : "none",
                    }}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleLogin}>
              {/* Email */}
              <div style={{ marginBottom: "16px" }}>
                <label style={{ display: "block", fontSize: "12px", fontWeight: 700, color: "#1E293B", marginBottom: "6px" }}>Work Email</label>
                <div style={{ position: "relative" }}>
                  <Mail style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", width: "16px", height: "16px", color: "#94A3B8", pointerEvents: "none" }} />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@hospital.com"
                    style={{ width: "100%", paddingLeft: "38px", paddingRight: "14px", paddingTop: "10px", paddingBottom: "10px", border: "1px solid #E2E8F0", borderRadius: "10px", fontSize: "13px", color: "#1E293B", outline: "none", background: "#fff" }}
                  />
                </div>
              </div>

              {/* Password */}
              <div style={{ marginBottom: "16px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px" }}>
                  <label style={{ fontSize: "12px", fontWeight: 700, color: "#1E293B" }}>Password</label>
                  <a href="#" style={{ fontSize: "12px", fontWeight: 600, color: "#2563EB", textDecoration: "none" }}>Forgot password?</a>
                </div>
                <div style={{ position: "relative" }}>
                  <Lock style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", width: "16px", height: "16px", color: "#94A3B8", pointerEvents: "none" }} />
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    style={{ width: "100%", paddingLeft: "38px", paddingRight: "40px", paddingTop: "10px", paddingBottom: "10px", border: "1px solid #E2E8F0", borderRadius: "10px", fontSize: "13px", color: "#1E293B", outline: "none", background: "#fff" }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    style={{ position: "absolute", right: "10px", top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: "#94A3B8", padding: "4px" }}
                  >
                    {showPassword ? <EyeOff style={{ width: "16px", height: "16px" }} /> : <Eye style={{ width: "16px", height: "16px" }} />}
                  </button>
                </div>
              </div>

              {/* Remember Me */}
              <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "20px" }}>
                <input
                  type="checkbox"
                  id="remember"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  style={{ width: "15px", height: "15px", accentColor: "#2563EB" }}
                />
                <label htmlFor="remember" style={{ fontSize: "12px", color: "#64748B", cursor: "pointer" }}>
                  Remember me for 30 days
                </label>
              </div>

              {/* Submit */}
              <button
                type="submit"
                style={{ width: "100%", padding: "12px", background: "#2563EB", color: "#fff", fontWeight: 800, fontSize: "14px", borderRadius: "10px", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", boxShadow: "0 4px 16px rgba(37,99,235,0.3)" }}
              >
                Log in to Dashboard
                <ArrowRight style={{ width: "16px", height: "16px" }} />
              </button>
            </form>

            <p style={{ textAlign: "center", fontSize: "12px", color: "#64748B", marginTop: "16px" }}>
              Not a member?{" "}
              <a href="#" style={{ fontWeight: 700, color: "#2563EB", textDecoration: "none" }}>Get IT Support</a>
            </p>

            {/* Trust Badge */}
            <div style={{ textAlign: "center", marginTop: "20px" }}>
              <span style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "12px", fontWeight: 700, color: "#047857", background: "#D1FAE5", padding: "6px 14px", borderRadius: "9999px", border: "1px solid #A7F3D0" }}>
                <CheckCircle2 style={{ width: "14px", height: "14px" }} />
                Trusted by 500+ Healthcare Providers
              </span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
