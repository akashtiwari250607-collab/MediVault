"use client";

import { useState } from "react";
import { Plus, ChevronRight, User, X } from "lucide-react";
import { mockPatients, Patient } from "@/data/mockData";
import { ViewTab } from "../layout/Sidebar";

interface Props {
  onSelectPatient: (p: Patient) => void;
  onNavigate: (view: ViewTab) => void;
}

const statusColor: Record<string, { bg: string; color: string }> = {
  Active:       { bg: "#D1FAE5", color: "#065F46" },
  "In Treatment": { bg: "#DBEAFE", color: "#1E40AF" },
  Discharged:   { bg: "#F1F5F9", color: "#475569" },
  Critical:     { bg: "#FEE2E2", color: "#991B1B" },
};

const avatarColors = [
  { bg: "#DBEAFE", color: "#1E40AF" },
  { bg: "#FEF3C7", color: "#92400E" },
  { bg: "#EDE9FE", color: "#5B21B6" },
  { bg: "#FCE7F3", color: "#831843" },
  { bg: "#D1FAE5", color: "#065F46" },
];

export default function PatientDirectoryView({ onSelectPatient, onNavigate }: Props) {
  const [genderFilter, setGenderFilter] = useState("All Genders");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [bloodFilter, setBloodFilter] = useState("All Types");
  const [showModal, setShowModal] = useState(false);
  const [patients, setPatients] = useState<Patient[]>(mockPatients);
  const [form, setForm] = useState({ name: "", age: "", gender: "Male" as const, bloodType: "O+", phone: "" });

  const filtered = patients.filter(p =>
    (genderFilter === "All Genders" || p.gender === genderFilter) &&
    (statusFilter === "All Status" || p.status === statusFilter) &&
    (bloodFilter === "All Types" || p.bloodType === bloodFilter)
  );

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name) return;
    const initials = form.name.split(" ").map(n => n[0]).join("").toUpperCase();
    setPatients([{
      id: `#PAT-${Math.floor(1000 + Math.random() * 9000)}`,
      name: form.name, initials, age: Number(form.age) || 30,
      gender: form.gender, condition: "General Consultation",
      lastVisit: "Today", nextAppointment: "Pending",
      doctor: "Dr. Sharma", status: "Active",
      bloodType: form.bloodType, phone: form.phone || "+91 98765-00000",
      email: `${form.name.toLowerCase().replace(/\s+/g, ".")}@example.com`,
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150",
    }, ...patients]);
    setShowModal(false);
    setForm({ name: "", age: "", gender: "Male", bloodType: "O+", phone: "" });
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div>
          <h1 style={{ fontSize: "24px", fontWeight: 800, color: "#1E293B", margin: 0 }}>Patient Directory</h1>
          <p style={{ fontSize: "13px", color: "#94A3B8", margin: "4px 0 0 0" }}>Manage and organize complete patient records and medical data.</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          style={{ display: "flex", alignItems: "center", gap: "6px", padding: "9px 18px", background: "#2563EB", color: "#fff", border: "none", borderRadius: "10px", fontSize: "13px", fontWeight: 700, cursor: "pointer", boxShadow: "0 4px 12px rgba(37,99,235,0.25)" }}
        >
          <Plus style={{ width: "15px", height: "15px" }} /> Add Patient
        </button>
      </div>

      {/* Filter Bar */}
      <div style={{ background: "#fff", border: "1px solid #E2E8F0", borderRadius: "14px", padding: "16px 20px", display: "flex", alignItems: "flex-end", gap: "16px", flexWrap: "wrap" }}>
        {[
          { label: "Gender", value: genderFilter, setter: setGenderFilter, options: ["All Genders", "Male", "Female"] },
          { label: "Status", value: statusFilter, setter: setStatusFilter, options: ["All Status", "Active", "In Treatment", "Discharged", "Critical"] },
          { label: "Blood Group", value: bloodFilter, setter: setBloodFilter, options: ["All Types", "O+", "B-", "A+", "O-", "AB+"] },
        ].map(f => (
          <div key={f.label} style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
            <label style={{ fontSize: "11px", fontWeight: 700, color: "#94A3B8", textTransform: "uppercase", letterSpacing: "0.06em" }}>{f.label}</label>
            <select
              value={f.value}
              onChange={e => f.setter(e.target.value)}
              style={{ padding: "8px 32px 8px 12px", border: "1px solid #E2E8F0", borderRadius: "8px", fontSize: "13px", color: "#1E293B", background: "#F8FAFC", outline: "none", cursor: "pointer", minWidth: "140px" }}
            >
              {f.options.map(o => <option key={o} value={o}>{o}</option>)}
            </select>
          </div>
        ))}
        <button
          onClick={() => { setGenderFilter("All Genders"); setStatusFilter("All Status"); setBloodFilter("All Types"); }}
          style={{ padding: "8px 16px", background: "#F1F5F9", border: "1px solid #E2E8F0", borderRadius: "8px", fontSize: "13px", fontWeight: 600, color: "#64748B", cursor: "pointer" }}
        >
          Filter Results
        </button>
      </div>

      {/* Table */}
      <div style={{ background: "#fff", border: "1px solid #E2E8F0", borderRadius: "14px", overflow: "hidden", boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "#F8FAFC", borderBottom: "1px solid #F1F5F9" }}>
                {["Patient ID", "Name", "Age / Gender", "Blood Group", "Phone", "Last Visit", "Status", ""].map((h, i) => (
                  <th key={i} style={{ padding: "12px 16px", fontSize: "11px", fontWeight: 700, color: "#94A3B8", textTransform: "uppercase", letterSpacing: "0.06em", textAlign: "left" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((p, idx) => {
                const av = avatarColors[idx % avatarColors.length];
                const sc = statusColor[p.status] || { bg: "#F1F5F9", color: "#475569" };
                return (
                  <tr
                    key={p.id}
                    onClick={() => { onSelectPatient(p); onNavigate("patients"); }}
                    style={{ borderTop: "1px solid #F8FAFC", cursor: "pointer", transition: "background 0.12s" }}
                    onMouseEnter={e => (e.currentTarget as HTMLTableRowElement).style.background = "#F0F7FF"}
                    onMouseLeave={e => (e.currentTarget as HTMLTableRowElement).style.background = "transparent"}
                  >
                    <td style={{ padding: "14px 16px", fontSize: "13px", fontWeight: 700, color: "#2563EB" }}>{p.id}</td>
                    <td style={{ padding: "14px 16px" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        <div style={{ width: "32px", height: "32px", borderRadius: "50%", background: av.bg, color: av.color, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: "12px", flexShrink: 0 }}>
                          {p.initials}
                        </div>
                        <span style={{ fontSize: "13px", fontWeight: 600, color: "#1E293B" }}>{p.name}</span>
                      </div>
                    </td>
                    <td style={{ padding: "14px 16px", fontSize: "13px", color: "#475569" }}>{p.age} / {p.gender}</td>
                    <td style={{ padding: "14px 16px" }}>
                      <span style={{ padding: "2px 8px", background: "#FEE2E2", color: "#991B1B", borderRadius: "6px", fontSize: "12px", fontWeight: 700 }}>{p.bloodType}</span>
                    </td>
                    <td style={{ padding: "14px 16px", fontSize: "12px", color: "#64748B", fontFamily: "monospace" }}>{p.phone}</td>
                    <td style={{ padding: "14px 16px", fontSize: "13px", color: "#64748B" }}>{p.lastVisit}</td>
                    <td style={{ padding: "14px 16px" }}>
                      <span style={{ padding: "4px 12px", borderRadius: "9999px", fontSize: "12px", fontWeight: 700, background: sc.bg, color: sc.color }}>
                        {p.status}
                      </span>
                    </td>
                    <td style={{ padding: "14px 16px", textAlign: "right" }}>
                      <ChevronRight style={{ width: "16px", height: "16px", color: "#94A3B8" }} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div style={{ padding: "12px 20px", borderTop: "1px solid #F1F5F9", fontSize: "12px", color: "#94A3B8" }}>
          Showing {filtered.length} of {patients.length} patients
        </div>
      </div>

      {/* Add Patient Modal */}
      {showModal && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center", padding: "16px" }}>
          <div style={{ background: "#fff", borderRadius: "16px", maxWidth: "440px", width: "100%", padding: "28px", boxShadow: "0 20px 60px rgba(0,0,0,0.2)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px", paddingBottom: "16px", borderBottom: "1px solid #F1F5F9" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <User style={{ width: "18px", height: "18px", color: "#2563EB" }} />
                <span style={{ fontSize: "16px", fontWeight: 700, color: "#1E293B" }}>Register New Patient</span>
              </div>
              <button onClick={() => setShowModal(false)} style={{ background: "none", border: "none", cursor: "pointer", color: "#94A3B8" }}>
                <X style={{ width: "18px", height: "18px" }} />
              </button>
            </div>
            <form onSubmit={handleAdd} style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              {[
                { label: "Full Name", type: "text", placeholder: "e.g. Arjun Adhikari", key: "name" },
                { label: "Age", type: "number", placeholder: "34", key: "age" },
                { label: "Phone", type: "text", placeholder: "+91 98765-43210", key: "phone" },
              ].map(f => (
                <div key={f.key}>
                  <label style={{ display: "block", fontSize: "12px", fontWeight: 700, color: "#1E293B", marginBottom: "6px" }}>{f.label}</label>
                  <input
                    type={f.type}
                    placeholder={f.placeholder}
                    value={(form as Record<string, string>)[f.key]}
                    onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                    style={{ width: "100%", padding: "9px 12px", border: "1px solid #E2E8F0", borderRadius: "8px", fontSize: "13px", outline: "none" }}
                  />
                </div>
              ))}
              <div style={{ display: "flex", gap: "10px" }}>
                <div style={{ flex: 1 }}>
                  <label style={{ display: "block", fontSize: "12px", fontWeight: 700, color: "#1E293B", marginBottom: "6px" }}>Blood Group</label>
                  <select value={form.bloodType} onChange={e => setForm({ ...form, bloodType: e.target.value })} style={{ width: "100%", padding: "9px 12px", border: "1px solid #E2E8F0", borderRadius: "8px", fontSize: "13px", background: "#fff", outline: "none" }}>
                    {["O+","B-","A+","O-","AB+"].map(b => <option key={b}>{b}</option>)}
                  </select>
                </div>
              </div>
              <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px", marginTop: "8px", paddingTop: "16px", borderTop: "1px solid #F1F5F9" }}>
                <button type="button" onClick={() => setShowModal(false)} style={{ padding: "9px 20px", background: "#F1F5F9", border: "none", borderRadius: "8px", fontSize: "13px", fontWeight: 600, color: "#64748B", cursor: "pointer" }}>Cancel</button>
                <button type="submit" style={{ padding: "9px 20px", background: "#2563EB", border: "none", borderRadius: "8px", fontSize: "13px", fontWeight: 700, color: "#fff", cursor: "pointer" }}>Save Record</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
