"use client";

import { LayoutDashboard, Users, Calendar, FileText, BarChart2, Settings, Shield, ChevronLeft, ChevronRight } from "lucide-react";
import { activeDoctor } from "@/data/mockData";

export type ViewTab = "dashboard" | "patients" | "appointments" | "prescriptions" | "reports" | "settings";

interface SidebarProps {
  activeView: ViewTab;
  onSelectView: (view: ViewTab) => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
}

const navItems: { id: ViewTab; label: string; icon: React.ElementType }[] = [
  { id: "dashboard",      label: "Dashboard",         icon: LayoutDashboard },
  { id: "patients",       label: "Patient Directory",  icon: Users },
  { id: "appointments",   label: "Appointments",       icon: Calendar },
  { id: "prescriptions",  label: "Prescriptions",      icon: FileText },
  { id: "reports",        label: "Reports",            icon: BarChart2 },
  { id: "settings",       label: "Settings",           icon: Settings },
];

export default function Sidebar({ activeView, onSelectView, collapsed, onToggleCollapse }: SidebarProps) {
  const W = collapsed ? "72px" : "220px";

  return (
    <aside style={{
      position: "fixed", left: 0, top: 0, height: "100vh",
      width: W, background: "#fff", borderRight: "1px solid #E2E8F0",
      zIndex: 50, display: "flex", flexDirection: "column",
      transition: "width 0.25s ease", boxShadow: "2px 0 8px rgba(0,0,0,0.04)"
    }}>
      {/* Brand */}
      <div
        onClick={() => onSelectView("dashboard")}
        style={{
          display: "flex", alignItems: "center", gap: "10px",
          padding: collapsed ? "0 16px" : "0 20px",
          height: "60px", borderBottom: "1px solid #F1F5F9",
          cursor: "pointer", justifyContent: collapsed ? "center" : "flex-start",
          flexShrink: 0,
        }}
      >
        <div style={{ width: "32px", height: "32px", borderRadius: "9px", background: "#2563EB", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <Shield style={{ width: "17px", height: "17px", color: "#fff" }} />
        </div>
        {!collapsed && (
          <span style={{ fontWeight: 800, fontSize: "17px", color: "#2563EB", letterSpacing: "-0.5px", whiteSpace: "nowrap" }}>MediVault</span>
        )}
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: "12px 10px", overflowY: "auto", display: "flex", flexDirection: "column", gap: "2px" }}>
        {navItems.map(({ id, label, icon: Icon }) => {
          const isActive = activeView === id;
          return (
            <button
              key={id}
              onClick={() => onSelectView(id)}
              style={{
                display: "flex", alignItems: "center", gap: "10px",
                padding: collapsed ? "10px" : "9px 12px",
                borderRadius: "10px", border: "none", cursor: "pointer",
                width: "100%", textAlign: "left",
                background: isActive ? "#2563EB" : "transparent",
                color: isActive ? "#fff" : "#64748B",
                fontSize: "13px", fontWeight: isActive ? 700 : 500,
                transition: "all 0.15s",
                justifyContent: collapsed ? "center" : "flex-start",
              }}
              onMouseEnter={(e) => { if (!isActive) (e.currentTarget as HTMLButtonElement).style.background = "#F1F5F9"; }}
              onMouseLeave={(e) => { if (!isActive) (e.currentTarget as HTMLButtonElement).style.background = "transparent"; }}
            >
              <Icon style={{ width: "17px", height: "17px", flexShrink: 0, color: isActive ? "#fff" : "#94A3B8" }} />
              {!collapsed && <span style={{ whiteSpace: "nowrap" }}>{label}</span>}
            </button>
          );
        })}
      </nav>

      {/* Doctor Profile */}
      <div style={{ padding: "12px 10px", borderTop: "1px solid #F1F5F9", flexShrink: 0 }}>
        <button
          onClick={() => onSelectView("settings")}
          style={{
            display: "flex", alignItems: "center", gap: "10px",
            padding: collapsed ? "8px" : "8px 10px", borderRadius: "10px",
            border: "none", cursor: "pointer", width: "100%",
            background: "transparent", transition: "background 0.15s",
            justifyContent: collapsed ? "center" : "flex-start",
          }}
          onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "#F8FAFC"; }}
          onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "transparent"; }}
        >
          <div style={{ position: "relative", flexShrink: 0 }}>
            <img
              src={activeDoctor.avatar}
              alt={activeDoctor.name}
              style={{ width: "34px", height: "34px", borderRadius: "50%", objectFit: "cover", border: "2px solid #E2E8F0" }}
            />
            <span style={{ position: "absolute", bottom: 0, right: 0, width: "9px", height: "9px", background: "#10B981", borderRadius: "50%", border: "2px solid #fff" }} />
          </div>
          {!collapsed && (
            <div style={{ overflow: "hidden", textAlign: "left" }}>
              <p style={{ fontSize: "13px", fontWeight: 700, color: "#1E293B", margin: 0, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                {activeDoctor.name}
              </p>
              <p style={{ fontSize: "11px", color: "#94A3B8", margin: 0, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                {activeDoctor.title}
              </p>
            </div>
          )}
        </button>
      </div>

      {/* Collapse Toggle */}
      <button
        onClick={onToggleCollapse}
        style={{
          display: "flex", position: "absolute", right: "-12px", top: "72px",
          width: "24px", height: "24px", borderRadius: "50%",
          background: "#fff", border: "1px solid #E2E8F0",
          alignItems: "center", justifyContent: "center",
          cursor: "pointer", boxShadow: "0 1px 4px rgba(0,0,0,0.1)",
          color: "#94A3B8", zIndex: 10,
        }}
      >
        {collapsed
          ? <ChevronRight style={{ width: "12px", height: "12px" }} />
          : <ChevronLeft style={{ width: "12px", height: "12px" }} />
        }
      </button>
    </aside>
  );
}
