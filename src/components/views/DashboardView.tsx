"use client";

import { Users, Calendar, FileText, Bell, Plus, MoreVertical, RotateCw, TrendingUp, PhoneCall } from "lucide-react";
import { activeDoctor, todaysScheduleData, recentActivityFeed } from "@/data/mockData";
import { ViewTab } from "../layout/Sidebar";

interface DashboardViewProps { onNavigate: (view: ViewTab) => void; }

const S = {
  page: { padding: 0 } as React.CSSProperties,
  heading: { fontSize: "24px", fontWeight: 800, color: "#1E293B", margin: 0 } as React.CSSProperties,
  sub: { fontSize: "13px", color: "#94A3B8", margin: "4px 0 0 0" } as React.CSSProperties,
  card: { background: "#fff", border: "1px solid #E2E8F0", borderRadius: "14px", boxShadow: "0 1px 3px rgba(0,0,0,0.06)" } as React.CSSProperties,
  label: { fontSize: "11px", fontWeight: 700, color: "#94A3B8", textTransform: "uppercase" as const, letterSpacing: "0.08em", margin: 0 },
  num: { fontSize: "30px", fontWeight: 900, color: "#1E293B", margin: "4px 0 2px 0", lineHeight: 1 } as React.CSSProperties,
  thCell: { padding: "10px 16px", fontSize: "11px", fontWeight: 700, color: "#94A3B8", textTransform: "uppercase" as const, letterSpacing: "0.06em", background: "#F8FAFC", textAlign: "left" as const },
};

const statusColors: Record<string, { bg: string; color: string }> = {
  Completed:   { bg: "#D1FAE5", color: "#065F46" },
  "In Progress": { bg: "#DBEAFE", color: "#1E40AF" },
  Upcoming:    { bg: "#F1F5F9", color: "#475569" },
  Delayed:     { bg: "#FEE2E2", color: "#991B1B" },
};

const bars = [
  { day: "Mon", a: 68, b: 50 },
  { day: "Tue", a: 82, b: 60 },
  { day: "Wed", a: 45, b: 75 },
  { day: "Thu", a: 92, b: 55 },
  { day: "Fri", a: 65, b: 80 },
  { day: "Sat", a: 30, b: 28 },
];

export default function DashboardView({ onNavigate }: DashboardViewProps) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>

      {/* ── Title row ── */}
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "16px" }}>
        <div>
          <h1 style={S.heading}>Welcome back, {activeDoctor.name}</h1>
          <p style={S.sub}>My Clinic, October 24, 2023 · Have a great day!</p>
        </div>
        <div style={{ display: "flex", gap: "10px", flexShrink: 0 }}>
          <button
            onClick={() => onNavigate("appointments")}
            style={{ display: "flex", alignItems: "center", gap: "6px", padding: "9px 16px", background: "#fff", border: "1px solid #E2E8F0", borderRadius: "10px", fontSize: "13px", fontWeight: 600, color: "#1E293B", cursor: "pointer", boxShadow: "0 1px 2px rgba(0,0,0,0.05)" }}
          >
            <Calendar style={{ width: "15px", height: "15px", color: "#94A3B8" }} />
            Schedule Appointment
          </button>
          <button
            onClick={() => onNavigate("patients")}
            style={{ display: "flex", alignItems: "center", gap: "6px", padding: "9px 16px", background: "#2563EB", border: "none", borderRadius: "10px", fontSize: "13px", fontWeight: 700, color: "#fff", cursor: "pointer", boxShadow: "0 4px 12px rgba(37,99,235,0.25)" }}
          >
            <Plus style={{ width: "15px", height: "15px" }} />
            Add New Patient
          </button>
        </div>
      </div>

      {/* ── 4 KPI Cards ── */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px" }}>
        {/* Total Patients */}
        <div onClick={() => onNavigate("patients")} style={{ ...S.card, padding: "20px", cursor: "pointer" }}>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
            <div>
              <p style={S.label}>Total Patients</p>
              <p style={S.num}>1,240</p>
              <p style={{ fontSize: "12px", color: "#10B981", fontWeight: 700, margin: 0, display: "flex", alignItems: "center", gap: "4px" }}>
                <TrendingUp style={{ width: "12px", height: "12px" }} /> +12% this month
              </p>
            </div>
            <div style={{ width: "42px", height: "42px", borderRadius: "12px", background: "#EFF6FF", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Users style={{ width: "22px", height: "22px", color: "#3B82F6" }} />
            </div>
          </div>
        </div>

        {/* Appointments */}
        <div onClick={() => onNavigate("appointments")} style={{ ...S.card, padding: "20px", cursor: "pointer" }}>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
            <div>
              <p style={S.label}>Today&apos;s Appointments</p>
              <p style={S.num}>12</p>
              <p style={{ fontSize: "12px", color: "#94A3B8", fontWeight: 500, margin: 0 }}>Next at 10:30 AM</p>
            </div>
            <div style={{ width: "42px", height: "42px", borderRadius: "12px", background: "#ECFDF5", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Calendar style={{ width: "22px", height: "22px", color: "#10B981" }} />
            </div>
          </div>
        </div>

        {/* Medical Records */}
        <div onClick={() => onNavigate("reports")} style={{ ...S.card, padding: "20px", cursor: "pointer" }}>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
            <div>
              <p style={S.label}>Medical Records</p>
              <p style={S.num}>850</p>
              <p style={{ fontSize: "12px", color: "#94A3B8", fontWeight: 500, margin: 0 }}>✓ All verified</p>
            </div>
            <div style={{ width: "42px", height: "42px", borderRadius: "12px", background: "#EFF6FF", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <FileText style={{ width: "22px", height: "22px", color: "#3B82F6" }} />
            </div>
          </div>
        </div>

        {/* Follow-ups */}
        <div onClick={() => onNavigate("appointments")} style={{ ...S.card, padding: "20px", cursor: "pointer" }}>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
            <div>
              <p style={S.label}>Follow-ups</p>
              <p style={S.num}>5</p>
              <p style={{ fontSize: "12px", color: "#EF4444", fontWeight: 700, margin: 0, display: "flex", alignItems: "center", gap: "4px" }}>
                <Bell style={{ width: "12px", height: "12px" }} /> 2 High Priority
              </p>
            </div>
            <div style={{ width: "42px", height: "42px", borderRadius: "12px", background: "#FEF2F2", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Bell style={{ width: "22px", height: "22px", color: "#EF4444" }} />
            </div>
          </div>
        </div>
      </div>

      {/* ── Main Grid ── */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 300px", gap: "16px", alignItems: "start" }}>
        {/* Left Column */}
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {/* Schedule Table */}
          <div style={S.card}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 20px", borderBottom: "1px solid #F1F5F9" }}>
              <span style={{ fontSize: "15px", fontWeight: 700, color: "#1E293B" }}>Today&apos;s Schedule</span>
              <button onClick={() => onNavigate("appointments")} style={{ background: "none", border: "none", fontSize: "13px", fontWeight: 700, color: "#2563EB", cursor: "pointer" }}>View All</button>
            </div>
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                  <tr>
                    {["Time", "Patient", "Condition", "Status", ""].map((h, i) => (
                      <th key={i} style={{ ...S.thCell, textAlign: i === 4 ? "right" : "left" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {todaysScheduleData.map((row, i) => {
                    const sc = statusColors[row.status] || { bg: "#F1F5F9", color: "#475569" };
                    return (
                      <tr key={row.id} style={{ borderTop: i === 0 ? "none" : "1px solid #F1F5F9" }}>
                        <td style={{ padding: "12px 16px", fontSize: "13px", fontWeight: 600, color: "#475569" }}>{row.time}</td>
                        <td style={{ padding: "12px 16px" }}>
                          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                            <div style={{ width: "32px", height: "32px", borderRadius: "50%", background: row.avatarBg.includes("blue") ? "#DBEAFE" : row.avatarBg.includes("amber") ? "#FEF3C7" : row.avatarBg.includes("purple") ? "#EDE9FE" : "#FEE2E2", color: row.avatarBg.includes("blue") ? "#1E40AF" : row.avatarBg.includes("amber") ? "#92400E" : row.avatarBg.includes("purple") ? "#5B21B6" : "#991B1B", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: "12px", flexShrink: 0 }}>
                              {row.patientInitials}
                            </div>
                            <span style={{ fontSize: "13px", fontWeight: 600, color: "#1E293B" }}>{row.patientName}</span>
                          </div>
                        </td>
                        <td style={{ padding: "12px 16px", fontSize: "13px", color: "#64748B" }}>{row.condition}</td>
                        <td style={{ padding: "12px 16px" }}>
                          <span style={{ padding: "3px 10px", borderRadius: "9999px", fontSize: "11px", fontWeight: 700, background: sc.bg, color: sc.color }}>
                            {row.status}
                          </span>
                        </td>
                        <td style={{ padding: "12px 16px", textAlign: "right" }}>
                          <button style={{ background: "none", border: "none", cursor: "pointer", color: "#94A3B8" }}><MoreVertical style={{ width: "15px", height: "15px" }} /></button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Appointment Trends Chart */}
          <div style={{ ...S.card, padding: "20px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
              <span style={{ fontSize: "15px", fontWeight: 700, color: "#1E293B" }}>Appointment Trends</span>
              <div style={{ display: "flex", gap: "16px", fontSize: "12px", fontWeight: 600 }}>
                <span style={{ display: "flex", alignItems: "center", gap: "6px", color: "#1E3A5F" }}>
                  <span style={{ width: "10px", height: "10px", borderRadius: "3px", background: "#1E3A5F", display: "inline-block" }} /> This Week
                </span>
                <span style={{ display: "flex", alignItems: "center", gap: "6px", color: "#CBD5E1" }}>
                  <span style={{ width: "10px", height: "10px", borderRadius: "3px", background: "#CBD5E1", display: "inline-block" }} /> Last Week
                </span>
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: "10px", height: "120px", padding: "0 4px" }}>
              {bars.map((d) => (
                <div key={d.day} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: "4px" }}>
                  <div style={{ width: "100%", display: "flex", alignItems: "flex-end", justifyContent: "center", gap: "3px", height: "100px" }}>
                    <div style={{ flex: 1, background: "#1E3A5F", borderRadius: "4px 4px 0 0", height: `${d.a}%` }} />
                    <div style={{ flex: 1, background: "#E2E8F0", borderRadius: "4px 4px 0 0", height: `${d.b}%` }} />
                  </div>
                  <span style={{ fontSize: "11px", fontWeight: 600, color: "#94A3B8" }}>{d.day}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Activity Feed */}
        <div style={{ ...S.card, padding: "20px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
            <span style={{ fontSize: "15px", fontWeight: 700, color: "#1E293B" }}>Recent Patient Activity</span>
            <button style={{ background: "none", border: "none", cursor: "pointer", color: "#94A3B8" }}>
              <RotateCw style={{ width: "14px", height: "14px" }} />
            </button>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
            {recentActivityFeed.map((act, idx) => {
              const dotColor = act.type === "report" ? "#3B82F6" : act.type === "patient" ? "#F59E0B" : act.type === "missed" ? "#EF4444" : "#10B981";
              return (
                <div key={act.id} style={{ display: "flex", gap: "12px", paddingBottom: idx === recentActivityFeed.length - 1 ? 0 : "16px" }}>
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flexShrink: 0 }}>
                    <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: dotColor, marginTop: "3px", flexShrink: 0 }} />
                    {idx < recentActivityFeed.length - 1 && (
                      <span style={{ width: "1px", flex: 1, background: "#F1F5F9", marginTop: "4px" }} />
                    )}
                  </div>
                  <div style={{ flex: 1, paddingBottom: "4px" }}>
                    <p style={{ fontSize: "11px", color: "#94A3B8", margin: 0 }}>{act.time}</p>
                    <p style={{ fontSize: "13px", fontWeight: 700, color: "#1E293B", margin: "2px 0" }}>{act.title}</p>
                    <p style={{ fontSize: "12px", color: "#64748B", margin: 0, lineHeight: 1.4 }}>{act.description}</p>
                    {act.attachment && (
                      <div style={{ marginTop: "6px", display: "inline-flex", alignItems: "center", gap: "6px", background: "#EFF6FF", border: "1px solid #BFDBFE", borderRadius: "8px", padding: "4px 10px", fontSize: "12px", fontWeight: 600, color: "#1D4ED8" }}>
                        <FileText style={{ width: "12px", height: "12px" }} />
                        {act.attachment}
                      </div>
                    )}
                    {act.actionText && (
                      <button style={{ marginTop: "6px", display: "inline-flex", alignItems: "center", gap: "4px", background: "none", border: "none", fontSize: "12px", fontWeight: 700, color: "#EF4444", cursor: "pointer", padding: 0 }}>
                        <PhoneCall style={{ width: "12px", height: "12px" }} /> {act.actionText}
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
