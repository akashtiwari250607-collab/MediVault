"use client";

import { useState } from "react";
import { Plus, Clock, Check, X, Calendar, UserPlus } from "lucide-react";
import { todaysSchedule, Appointment, mockPatients } from "@/data/mockData";

export default function AppointmentsView() {
  const [appointments, setAppointments] = useState<Appointment[]>(todaysSchedule);
  const [filter, setFilter] = useState("ALL");
  const [showModal, setShowModal] = useState(false);
  const [newPatientMode, setNewPatientMode] = useState(false);
  const [form, setForm] = useState({ patientName: mockPatients[0].name, type: "Routine Consultation", time: "03:30 PM" });
  const [newPatientForm, setNewPatientForm] = useState({ name: "", age: "", phone: "", gender: "Male" });

  const filtered = appointments.filter(a => filter === "ALL" || a.status === filter);

  const statusColor: Record<string, { bg: string; color: string }> = {
    Completed:    { bg: "#D1FAE5", color: "#065F46" },
    Scheduled:    { bg: "#DBEAFE", color: "#1E40AF" },
    "In Progress": { bg: "#FEF3C7", color: "#92400E" },
  };

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    const patientName = newPatientMode ? newPatientForm.name || "New Patient" : form.patientName;
    const newId = `APT-${Math.floor(100 + Math.random() * 900)}`;
    const newPatId = newPatientMode ? `#PAT-NW${Math.floor(100 + Math.random() * 900)}` : "#PAT-NEW";
    setAppointments([...appointments, {
      id: newId,
      time: form.time,
      patientName,
      patientId: newPatId,
      type: form.type,
      doctor: "Dr. Sharma",
      status: "Scheduled",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150",
    }]);
    setShowModal(false);
    setNewPatientMode(false);
    setNewPatientForm({ name: "", age: "", phone: "", gender: "Male" });
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div>
          <h1 style={{ fontSize: "24px", fontWeight: 800, color: "#1E293B", margin: 0 }}>Appointments & Consultations</h1>
          <p style={{ fontSize: "13px", color: "#94A3B8", margin: "4px 0 0 0" }}>Manage daily schedules, patient appointments and consultation queues.</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          style={{ display: "flex", alignItems: "center", gap: "6px", padding: "9px 18px", background: "#2563EB", color: "#fff", border: "none", borderRadius: "10px", fontSize: "13px", fontWeight: 700, cursor: "pointer", boxShadow: "0 4px 12px rgba(37,99,235,0.25)" }}
        >
          <Plus style={{ width: "15px", height: "15px" }} /> Schedule Appointment
        </button>
      </div>

      {/* Filter bar */}
      <div style={{ background: "#fff", border: "1px solid #E2E8F0", borderRadius: "14px", padding: "14px 20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", gap: "8px" }}>
          {["ALL", "Scheduled", "Completed", "In Progress"].map(s => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              style={{ padding: "7px 16px", borderRadius: "8px", border: "none", fontSize: "13px", fontWeight: 700, cursor: "pointer", background: filter === s ? "#2563EB" : "#F1F5F9", color: filter === s ? "#fff" : "#64748B" }}
            >
              {s}
            </button>
          ))}
        </div>
        <span style={{ fontSize: "12px", color: "#94A3B8" }}>Showing {filtered.length} appointment(s) today</span>
      </div>

      {/* Appointment Cards Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "16px" }}>
        {filtered.map(apt => {
          const sc = statusColor[apt.status] || { bg: "#F1F5F9", color: "#475569" };
          return (
            <div key={apt.id} style={{ background: "#fff", border: "1px solid #E2E8F0", borderRadius: "14px", padding: "20px", display: "flex", flexDirection: "column", gap: "14px", boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}>
              {/* Patient + status */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <img src={apt.avatar} alt={apt.patientName} style={{ width: "40px", height: "40px", borderRadius: "10px", objectFit: "cover" }} />
                  <div>
                    <p style={{ fontSize: "14px", fontWeight: 700, color: "#1E293B", margin: 0 }}>{apt.patientName}</p>
                    <p style={{ fontSize: "12px", color: "#94A3B8", margin: "2px 0 0 0" }}>{apt.patientId}</p>
                  </div>
                </div>
                <span style={{ padding: "3px 10px", borderRadius: "9999px", fontSize: "11px", fontWeight: 700, background: sc.bg, color: sc.color }}>{apt.status}</span>
              </div>

              {/* Type + time */}
              <div style={{ background: "#F8FAFC", border: "1px solid #F1F5F9", borderRadius: "10px", padding: "12px 14px" }}>
                <p style={{ fontSize: "13px", fontWeight: 700, color: "#1E293B", margin: 0 }}>{apt.type}</p>
                <p style={{ fontSize: "12px", color: "#2563EB", fontWeight: 600, margin: "4px 0 0 0", display: "flex", alignItems: "center", gap: "5px" }}>
                  <Clock style={{ width: "12px", height: "12px" }} />
                  {apt.time} · {apt.doctor}
                </p>
              </div>

              {/* Toggle button */}
              <div style={{ borderTop: "1px solid #F1F5F9", paddingTop: "12px" }}>
                <button
                  onClick={() => setAppointments(prev => prev.map(a => a.id === apt.id ? { ...a, status: a.status === "Completed" ? "Scheduled" : "Completed" } : a))}
                  style={{ display: "flex", alignItems: "center", gap: "6px", padding: "7px 14px", borderRadius: "8px", border: "none", fontSize: "12px", fontWeight: 700, cursor: "pointer", background: apt.status === "Completed" ? "#F1F5F9" : "#ECFDF5", color: apt.status === "Completed" ? "#64748B" : "#059669" }}
                >
                  <Check style={{ width: "13px", height: "13px" }} />
                  {apt.status === "Completed" ? "Mark Scheduled" : "Mark Completed"}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal */}
      {showModal && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center", padding: "16px" }}>
          <div style={{ background: "#fff", borderRadius: "16px", maxWidth: "420px", width: "100%", padding: "28px", boxShadow: "0 20px 60px rgba(0,0,0,0.2)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px", paddingBottom: "16px", borderBottom: "1px solid #F1F5F9" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <Calendar style={{ width: "18px", height: "18px", color: "#2563EB" }} />
                <span style={{ fontSize: "16px", fontWeight: 700, color: "#1E293B" }}>Schedule Consultation</span>
              </div>
              <button onClick={() => setShowModal(false)} style={{ background: "none", border: "none", cursor: "pointer", color: "#94A3B8" }}>
                <X style={{ width: "18px", height: "18px" }} />
              </button>
            </div>
            <form onSubmit={handleBook} style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px" }}>
                  <label style={{ fontSize: "12px", fontWeight: 700, color: "#1E293B" }}>{newPatientMode ? "New Patient Details" : "Select Patient"}</label>
                  <button
                    type="button"
                    onClick={() => setNewPatientMode(!newPatientMode)}
                    style={{ display: "flex", alignItems: "center", gap: "5px", fontSize: "11px", fontWeight: 700, color: newPatientMode ? "#64748B" : "#2563EB", background: newPatientMode ? "#F1F5F9" : "#EFF6FF", border: "none", borderRadius: "6px", padding: "4px 10px", cursor: "pointer" }}
                  >
                    <UserPlus style={{ width: "12px", height: "12px" }} />
                    {newPatientMode ? "Select Existing" : "+ Add New Patient"}
                  </button>
                </div>
                {newPatientMode ? (
                  <div style={{ display: "flex", flexDirection: "column", gap: "8px", padding: "12px", background: "#F8FAFC", borderRadius: "8px", border: "1px solid #E2E8F0" }}>
                    <input
                      required
                      placeholder="Full Name *"
                      value={newPatientForm.name}
                      onChange={e => setNewPatientForm({ ...newPatientForm, name: e.target.value })}
                      style={{ padding: "8px 10px", border: "1px solid #E2E8F0", borderRadius: "6px", fontSize: "13px", outline: "none" }}
                    />
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
                      <input
                        required
                        placeholder="Age *"
                        type="number"
                        min="0" max="120"
                        value={newPatientForm.age}
                        onChange={e => setNewPatientForm({ ...newPatientForm, age: e.target.value })}
                        style={{ padding: "8px 10px", border: "1px solid #E2E8F0", borderRadius: "6px", fontSize: "13px", outline: "none" }}
                      />
                      <select
                        value={newPatientForm.gender}
                        onChange={e => setNewPatientForm({ ...newPatientForm, gender: e.target.value })}
                        style={{ padding: "8px 10px", border: "1px solid #E2E8F0", borderRadius: "6px", fontSize: "13px", background: "#fff", outline: "none" }}
                      >
                        <option>Male</option>
                        <option>Female</option>
                        <option>Other</option>
                      </select>
                    </div>
                    <input
                      required
                      placeholder="Phone (+91 XXXXX-XXXXX) *"
                      value={newPatientForm.phone}
                      onChange={e => setNewPatientForm({ ...newPatientForm, phone: e.target.value })}
                      style={{ padding: "8px 10px", border: "1px solid #E2E8F0", borderRadius: "6px", fontSize: "13px", outline: "none" }}
                    />
                  </div>
                ) : (
                  <select value={form.patientName} onChange={e => setForm({ ...form, patientName: e.target.value })} style={{ width: "100%", padding: "9px 12px", border: "1px solid #E2E8F0", borderRadius: "8px", fontSize: "13px", background: "#fff", outline: "none" }}>
                    {mockPatients.map(p => <option key={p.id} value={p.name}>{p.name} ({p.id})</option>)}
                  </select>
                )}
              </div>
              <div>
                <label style={{ display: "block", fontSize: "12px", fontWeight: 700, color: "#1E293B", marginBottom: "6px" }}>Consultation Type</label>
                <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })} style={{ width: "100%", padding: "9px 12px", border: "1px solid #E2E8F0", borderRadius: "8px", fontSize: "13px", background: "#fff", outline: "none" }}>
                  {["Routine Consultation", "Cardiology Follow-up", "Diagnostic Review", "Emergency Evaluation"].map(t => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label style={{ display: "block", fontSize: "12px", fontWeight: 700, color: "#1E293B", marginBottom: "6px" }}>Time Slot</label>
                <input type="text" value={form.time} onChange={e => setForm({ ...form, time: e.target.value })} placeholder="03:30 PM" style={{ width: "100%", padding: "9px 12px", border: "1px solid #E2E8F0", borderRadius: "8px", fontSize: "13px", outline: "none" }} />
              </div>
              <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px", marginTop: "8px", paddingTop: "16px", borderTop: "1px solid #F1F5F9" }}>
                <button type="button" onClick={() => setShowModal(false)} style={{ padding: "9px 20px", background: "#F1F5F9", border: "none", borderRadius: "8px", fontSize: "13px", fontWeight: 600, color: "#64748B", cursor: "pointer" }}>Cancel</button>
                <button type="submit" style={{ padding: "9px 20px", background: "#2563EB", border: "none", borderRadius: "8px", fontSize: "13px", fontWeight: 700, color: "#fff", cursor: "pointer" }}>Confirm Appointment</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
