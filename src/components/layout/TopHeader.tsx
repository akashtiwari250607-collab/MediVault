"use client";

import { Search, Bell } from "lucide-react";
import { activeDoctor } from "@/data/mockData";

interface TopHeaderProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onToggleMobileSidebar: () => void;
  sidebarCollapsed: boolean;
}

export default function TopHeader({ searchQuery, onSearchChange, sidebarCollapsed }: TopHeaderProps) {
  const leftOffset = sidebarCollapsed ? "72px" : "220px";

  return (
    <header style={{
      position: "fixed", top: 0, right: 0, left: leftOffset,
      height: "60px", background: "#fff", borderBottom: "1px solid #E2E8F0",
      zIndex: 40, display: "flex", alignItems: "center",
      justifyContent: "space-between", padding: "0 20px",
      boxShadow: "0 1px 4px rgba(0,0,0,0.04)", transition: "left 0.25s ease",
    }}>
      {/* Search */}
      <div style={{ position: "relative", flex: 1, maxWidth: "440px" }}>
        <Search style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", width: "15px", height: "15px", color: "#94A3B8", pointerEvents: "none" }} />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search patients, records or symptoms..."
          style={{
            width: "100%", paddingLeft: "36px", paddingRight: "14px",
            paddingTop: "8px", paddingBottom: "8px",
            background: "#F8FAFC", border: "1px solid #E2E8F0",
            borderRadius: "20px", fontSize: "13px", color: "#1E293B",
            outline: "none",
          }}
        />
      </div>

      {/* Right controls */}
      <div style={{ display: "flex", alignItems: "center", gap: "10px", marginLeft: "16px" }}>
        {/* Bell */}
        <div style={{ position: "relative" }}>
          <button style={{ width: "36px", height: "36px", borderRadius: "10px", background: "#F8FAFC", border: "1px solid #E2E8F0", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
            <Bell style={{ width: "16px", height: "16px", color: "#64748B" }} />
          </button>
          <span style={{ position: "absolute", top: "6px", right: "7px", width: "7px", height: "7px", background: "#EF4444", borderRadius: "50%", border: "1.5px solid #fff" }} />
        </div>

        {/* Profile */}
        <div style={{ display: "flex", alignItems: "center", gap: "8px", padding: "5px 12px 5px 6px", background: "#F8FAFC", border: "1px solid #E2E8F0", borderRadius: "20px", cursor: "pointer" }}>
          <img
            src={activeDoctor.avatar}
            alt={activeDoctor.name}
            style={{ width: "28px", height: "28px", borderRadius: "50%", objectFit: "cover" }}
          />
          <span style={{ fontSize: "13px", fontWeight: 600, color: "#1E293B" }}>Profile</span>
        </div>
      </div>
    </header>
  );
}
