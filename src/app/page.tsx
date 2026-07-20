"use client";

import { useState } from "react";
import Sidebar, { ViewTab } from "../components/layout/Sidebar";
import TopHeader from "../components/layout/TopHeader";
import DashboardView from "../components/views/DashboardView";
import PatientDirectoryView from "../components/views/PatientDirectoryView";
import PatientProfileView from "../components/views/PatientProfileView";
import AppointmentsView from "../components/views/AppointmentsView";
import PrescriptionsView from "../components/views/PrescriptionsView";
import MedicalReportsView from "../components/views/MedicalReportsView";
import SettingsView from "../components/views/SettingsView";
import { Patient } from "../data/mockData";

export default function Home() {
  const [activeView, setActiveView] = useState<ViewTab>("dashboard");
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [collapsed, setCollapsed] = useState(false);

  const sidebarW = collapsed ? 72 : 220;

  const handleSelectView = (view: ViewTab) => {
    setActiveView(view);
    if (view !== "patients") setSelectedPatient(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSelectPatient = (p: Patient) => {
    setSelectedPatient(p);
    setActiveView("patients");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div style={{ minHeight: "100vh", background: "#EEF0F8", fontFamily: "'Inter', system-ui, sans-serif" }}>
      {/* Fixed Sidebar */}
      <Sidebar
        activeView={activeView}
        onSelectView={handleSelectView}
        collapsed={collapsed}
        onToggleCollapse={() => setCollapsed(!collapsed)}
      />

      {/* Fixed Top Header */}
      <TopHeader
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onToggleMobileSidebar={() => {}}
        sidebarCollapsed={collapsed}
      />

      {/* Main scrollable content, offset by sidebar + header */}
      <div style={{ marginLeft: sidebarW, paddingTop: 60, minHeight: "100vh", display: "flex", flexDirection: "column" }}>
        <main style={{ flex: 1, padding: "24px" }}>
          {activeView === "dashboard" && <DashboardView onNavigate={handleSelectView} />}
          {activeView === "patients" && !selectedPatient && (
            <PatientDirectoryView onSelectPatient={handleSelectPatient} onNavigate={handleSelectView} />
          )}
          {activeView === "patients" && selectedPatient && (
            <PatientProfileView patient={selectedPatient} onBack={() => setSelectedPatient(null)} onNavigate={handleSelectView} />
          )}
          {activeView === "appointments" && <AppointmentsView />}
          {activeView === "prescriptions" && <PrescriptionsView />}
          {activeView === "reports" && <MedicalReportsView />}
          {activeView === "settings" && <SettingsView />}
        </main>

        {/* Footer */}
        <footer style={{ borderTop: "1px solid #E2E8F0", background: "#fff", padding: "16px 24px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <span style={{ fontWeight: 800, fontSize: "13px", color: "#1E293B" }}>MediVault</span>
            <span style={{ color: "#94A3B8", fontSize: "12px" }}> · Secure Healthcare Management Solutions · © 2024</span>
          </div>
          <div style={{ display: "flex", gap: "20px", fontSize: "12px", fontWeight: 600, color: "#64748B" }}>
            <a href="#" style={{ color: "#64748B", textDecoration: "none" }}>Privacy Policy</a>
            <a href="#" style={{ color: "#64748B", textDecoration: "none" }}>Terms of Service</a>
            <a href="#" style={{ color: "#64748B", textDecoration: "none" }}>HIPAA Compliance</a>
            <a href="#" style={{ color: "#64748B", textDecoration: "none" }}>Contact Support</a>
          </div>
        </footer>
      </div>
    </div>
  );
}
