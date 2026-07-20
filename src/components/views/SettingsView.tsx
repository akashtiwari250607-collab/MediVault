"use client";

import { useState } from "react";
import { User, Bell, Shield, Key, Save, CheckCircle2, Camera } from "lucide-react";
import { activeDoctor } from "@/data/mockData";

const tabs = [
  { id: "profile", label: "Profile", icon: User },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security", label: "Security", icon: Key },
  { id: "hipaa", label: "HIPAA & Privacy", icon: Shield },
];

export default function SettingsView() {
  const [activeTab, setActiveTab] = useState("profile");
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState({ name: activeDoctor.name, title: activeDoctor.title, email: activeDoctor.email, department: activeDoctor.department, hospital: activeDoctor.hospital });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      {/* Header */}
      <div>
        <h1 style={{ fontSize: "24px", fontWeight: 800, color: "#1E293B", margin: 0 }}>Settings</h1>
        <p style={{ fontSize: "13px", color: "#94A3B8", margin: "4px 0 0 0" }}>Manage your account, clinic preferences, and security settings.</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "200px 1fr", gap: "20px", alignItems: "start" }}>
        {/* Left Nav */}
        <div style={{ background: "#fff", border: "1px solid #E2E8F0", borderRadius: "14px", padding: "10px", boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}>
          {tabs.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              style={{ display: "flex", alignItems: "center", gap: "10px", width: "100%", padding: "10px 12px", borderRadius: "10px", border: "none", cursor: "pointer", fontSize: "13px", fontWeight: activeTab === id ? 700 : 500, background: activeTab === id ? "#EFF6FF" : "transparent", color: activeTab === id ? "#2563EB" : "#64748B", transition: "all 0.12s" }}
            >
              <Icon style={{ width: "16px", height: "16px" }} />
              {label}
            </button>
          ))}
        </div>

        {/* Right Content */}
        <div style={{ background: "#fff", border: "1px solid #E2E8F0", borderRadius: "14px", padding: "28px", boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}>
          {activeTab === "profile" && (
            <form onSubmit={handleSave} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              <h2 style={{ fontSize: "18px", fontWeight: 700, color: "#1E293B", margin: 0 }}>Profile Settings</h2>

              {/* Avatar */}
              <div style={{ display: "flex", alignItems: "center", gap: "16px", paddingBottom: "20px", borderBottom: "1px solid #F1F5F9" }}>
                <div style={{ position: "relative" }}>
                  <img src={activeDoctor.avatar} alt={activeDoctor.name} style={{ width: "72px", height: "72px", borderRadius: "50%", objectFit: "cover", border: "3px solid #E2E8F0" }} />
                  <div style={{ position: "absolute", bottom: 0, right: 0, width: "24px", height: "24px", background: "#2563EB", borderRadius: "50%", border: "2px solid #fff", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
                    <Camera style={{ width: "12px", height: "12px", color: "#fff" }} />
                  </div>
                </div>
                <div>
                  <p style={{ fontSize: "15px", fontWeight: 700, color: "#1E293B", margin: 0 }}>{form.name}</p>
                  <p style={{ fontSize: "12px", color: "#94A3B8", margin: "2px 0" }}>{form.title} · {form.department}</p>
                  <button type="button" style={{ fontSize: "12px", fontWeight: 600, color: "#2563EB", background: "none", border: "none", cursor: "pointer", padding: 0 }}>Change Photo</button>
                </div>
              </div>

              {/* Form Fields */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                {[
                  { label: "Full Name", key: "name", type: "text" },
                  { label: "Professional Title", key: "title", type: "text" },
                  { label: "Email Address", key: "email", type: "email" },
                  { label: "Department", key: "department", type: "text" },
                  { label: "Hospital / Clinic", key: "hospital", type: "text" },
                ].map(f => (
                  <div key={f.key} style={{ gridColumn: f.key === "hospital" ? "1 / -1" : undefined }}>
                    <label style={{ display: "block", fontSize: "12px", fontWeight: 700, color: "#64748B", marginBottom: "6px" }}>{f.label}</label>
                    <input
                      type={f.type}
                      value={(form as Record<string, string>)[f.key]}
                      onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                      style={{ width: "100%", padding: "10px 14px", border: "1px solid #E2E8F0", borderRadius: "10px", fontSize: "14px", color: "#1E293B", outline: "none", background: "#F8FAFC" }}
                    />
                  </div>
                ))}
              </div>

              <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px" }}>
                {saved && (
                  <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "13px", fontWeight: 600, color: "#059669" }}>
                    <CheckCircle2 style={{ width: "16px", height: "16px" }} />
                    Changes saved successfully!
                  </div>
                )}
                <button type="submit" style={{ display: "flex", alignItems: "center", gap: "6px", padding: "10px 24px", background: "#2563EB", color: "#fff", border: "none", borderRadius: "10px", fontSize: "14px", fontWeight: 700, cursor: "pointer", boxShadow: "0 4px 12px rgba(37,99,235,0.25)" }}>
                  <Save style={{ width: "15px", height: "15px" }} />
                  Save Profile Changes
                </button>
              </div>
            </form>
          )}

          {activeTab === "notifications" && (
            <div>
              <h2 style={{ fontSize: "18px", fontWeight: 700, color: "#1E293B", margin: "0 0 20px 0" }}>Notification Preferences</h2>
              {[
                { label: "New Patient Registered", desc: "Receive alerts when a new patient is added" },
                { label: "Appointment Reminders", desc: "Get reminders 30 minutes before appointments" },
                { label: "Critical Lab Results", desc: "Immediate alerts for urgent diagnostic reports" },
                { label: "Prescription Renewals", desc: "Notifications for prescription refill requests" },
              ].map((n, i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 0", borderBottom: "1px solid #F1F5F9" }}>
                  <div>
                    <p style={{ fontSize: "14px", fontWeight: 600, color: "#1E293B", margin: 0 }}>{n.label}</p>
                    <p style={{ fontSize: "12px", color: "#94A3B8", margin: "2px 0 0 0" }}>{n.desc}</p>
                  </div>
                  <input type="checkbox" defaultChecked={i < 3} style={{ width: "18px", height: "18px", accentColor: "#2563EB", cursor: "pointer" }} />
                </div>
              ))}
            </div>
          )}

          {activeTab === "security" && (
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              <h2 style={{ fontSize: "18px", fontWeight: 700, color: "#1E293B", margin: 0 }}>Security Settings</h2>
              {[
                { label: "Current Password", placeholder: "Enter current password" },
                { label: "New Password", placeholder: "Enter new password" },
                { label: "Confirm New Password", placeholder: "Confirm new password" },
              ].map(f => (
                <div key={f.label}>
                  <label style={{ display: "block", fontSize: "12px", fontWeight: 700, color: "#64748B", marginBottom: "6px" }}>{f.label}</label>
                  <input type="password" placeholder={f.placeholder} style={{ width: "100%", padding: "10px 14px", border: "1px solid #E2E8F0", borderRadius: "10px", fontSize: "14px", outline: "none" }} />
                </div>
              ))}
              <div style={{ display: "flex", justifyContent: "flex-end" }}>
                <button style={{ padding: "10px 24px", background: "#2563EB", color: "#fff", border: "none", borderRadius: "10px", fontSize: "14px", fontWeight: 700, cursor: "pointer" }}>Update Password</button>
              </div>
            </div>
          )}

          {activeTab === "hipaa" && (
            <div>
              <h2 style={{ fontSize: "18px", fontWeight: 700, color: "#1E293B", margin: "0 0 16px 0" }}>HIPAA & Privacy Settings</h2>
              <div style={{ padding: "16px", background: "#ECFDF5", borderRadius: "12px", border: "1px solid #A7F3D0", marginBottom: "20px", display: "flex", alignItems: "center", gap: "10px" }}>
                <Shield style={{ width: "20px", height: "20px", color: "#059669" }} />
                <div>
                  <p style={{ fontSize: "14px", fontWeight: 700, color: "#065F46", margin: 0 }}>HIPAA Compliance Active</p>
                  <p style={{ fontSize: "12px", color: "#059669", margin: "2px 0 0 0" }}>All patient data is encrypted and HIPAA-compliant</p>
                </div>
              </div>
              {["Enable Audit Logging", "Auto-logout after 30 minutes", "Two-factor Authentication", "Data Anonymization for Research"].map((item, i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 0", borderBottom: "1px solid #F1F5F9" }}>
                  <span style={{ fontSize: "14px", fontWeight: 600, color: "#1E293B" }}>{item}</span>
                  <input type="checkbox" defaultChecked={i < 2} style={{ width: "18px", height: "18px", accentColor: "#2563EB", cursor: "pointer" }} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
