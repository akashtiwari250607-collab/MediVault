"use client";

import { useState } from "react";
import { Printer, Download, Send, MoreVertical, ShieldCheck, ChevronRight, ArrowLeft, Clock, FileText } from "lucide-react";
import { patientPrescriptionHistories, activeDoctor, PatientPrescriptionHistory } from "@/data/mockData";

// ─── Patient List (default view) ────────────────────────────────────────────
function PatientList({ onSelect }: { onSelect: (p: PatientPrescriptionHistory) => void }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      {/* Header */}
      <div>
        <h1 style={{ fontSize: "24px", fontWeight: 800, color: "#1E293B", margin: 0 }}>Prescriptions</h1>
        <p style={{ fontSize: "13px", color: "#94A3B8", margin: "4px 0 0 0" }}>Select a patient to view their prescription history.</p>
      </div>

      {/* Patient Cards */}
      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        {patientPrescriptionHistories.map((p) => (
          <button
            key={p.patientId}
            onClick={() => onSelect(p)}
            style={{ background: "#fff", border: "1px solid #E2E8F0", borderRadius: "14px", padding: "16px 20px", display: "flex", alignItems: "center", gap: "14px", cursor: "pointer", textAlign: "left", transition: "box-shadow 0.15s, border-color 0.15s", width: "100%" }}
            onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 4px 16px rgba(37,99,235,0.10)"; (e.currentTarget as HTMLButtonElement).style.borderColor = "#BFDBFE"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.boxShadow = "none"; (e.currentTarget as HTMLButtonElement).style.borderColor = "#E2E8F0"; }}
          >
            <img src={p.avatar} alt={p.patientName} style={{ width: "46px", height: "46px", borderRadius: "12px", objectFit: "cover", flexShrink: 0 }} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "4px" }}>
                <span style={{ fontSize: "15px", fontWeight: 700, color: "#1E293B" }}>{p.patientName}</span>
                <span style={{ fontSize: "11px", fontFamily: "monospace", color: "#94A3B8" }}>{p.patientId}</span>
              </div>
              <div style={{ display: "flex", gap: "16px", fontSize: "12px", color: "#64748B" }}>
                <span>{p.age}Y / {p.gender}</span>
                <span>•</span>
                <span style={{ fontWeight: 600, color: "#2563EB" }}>{p.bloodType}</span>
                <span>•</span>
                <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{p.diagnosis}</span>
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", flexShrink: 0 }}>
              <div style={{ display: "flex", alignItems: "center", gap: "4px", padding: "3px 10px", background: "#EFF6FF", borderRadius: "9999px", fontSize: "11px", fontWeight: 700, color: "#2563EB" }}>
                <FileText style={{ width: "11px", height: "11px" }} />
                {p.prescriptions.length} Rx
              </div>
              <ChevronRight style={{ width: "18px", height: "18px", color: "#CBD5E1" }} />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

// ─── Prescription History for one patient ────────────────────────────────────
function PatientPrescriptionHistoryView({ patient, onBack }: { patient: PatientPrescriptionHistory; onBack: () => void }) {
  const [activeRxId, setActiveRxId] = useState(patient.prescriptions[0]?.id ?? "");
  const [downloading, setDownloading] = useState(false);
  const [sent, setSent] = useState(false);

  const activeRx = patient.prescriptions.find(r => r.id === activeRxId) ?? patient.prescriptions[0];

  const handleDownload = () => {
    setDownloading(true);
    setTimeout(() => {
      setDownloading(false);
      const meds = activeRx.medications.map((m, i) => `${i + 1}. ${m.medication} - ${m.frequency} - ${m.duration}`).join("\n");
      const txt = `MediVault E-Prescription\n========================\n${activeDoctor.fullTitle}\nLicense: ${activeDoctor.licenseNo}\n\nPatient: ${patient.patientName} (${patient.patientId})\nDate: ${activeRx.date}\nDiagnosis: ${patient.diagnosis}\n\nMedications:\n${meds}`;
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([txt], { type: "text/plain" }));
      a.download = `Prescription_${patient.patientName.replace(/\s+/g, "_")}_${activeRx.id}.txt`;
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
    }, 1000);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      {/* Back + breadcrumb */}
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <button
          onClick={onBack}
          style={{ display: "flex", alignItems: "center", gap: "6px", padding: "7px 14px", background: "#fff", border: "1px solid #E2E8F0", borderRadius: "8px", fontSize: "13px", fontWeight: 600, color: "#64748B", cursor: "pointer" }}
        >
          <ArrowLeft style={{ width: "14px", height: "14px" }} /> All Patients
        </button>
        <span style={{ color: "#CBD5E1" }}>›</span>
        <span style={{ fontSize: "13px", fontWeight: 700, color: "#1E293B" }}>{patient.patientName}</span>
        <span style={{ fontSize: "12px", fontFamily: "monospace", color: "#94A3B8" }}>{patient.patientId}</span>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "220px 1fr", gap: "20px", alignItems: "start" }}>
        {/* Left: Rx history list */}
        <div style={{ background: "#fff", border: "1px solid #E2E8F0", borderRadius: "14px", padding: "14px", display: "flex", flexDirection: "column", gap: "6px" }}>
          <p style={{ fontSize: "11px", fontWeight: 700, color: "#94A3B8", textTransform: "uppercase", letterSpacing: "0.08em", margin: "0 0 6px 4px" }}>Prescription History</p>
          {patient.prescriptions.map(rx => (
            <button
              key={rx.id}
              onClick={() => setActiveRxId(rx.id)}
              style={{ display: "flex", flexDirection: "column", gap: "2px", padding: "10px 12px", borderRadius: "10px", border: "none", cursor: "pointer", textAlign: "left", background: activeRxId === rx.id ? "#EFF6FF" : "transparent", transition: "background 0.12s" }}
              onMouseEnter={e => { if (activeRxId !== rx.id) (e.currentTarget as HTMLButtonElement).style.background = "#F8FAFC"; }}
              onMouseLeave={e => { if (activeRxId !== rx.id) (e.currentTarget as HTMLButtonElement).style.background = "transparent"; }}
            >
              <span style={{ fontSize: "12px", fontFamily: "monospace", fontWeight: 700, color: activeRxId === rx.id ? "#2563EB" : "#1E293B" }}>{rx.id}</span>
              <span style={{ display: "flex", alignItems: "center", gap: "4px", fontSize: "11px", color: "#94A3B8" }}>
                <Clock style={{ width: "10px", height: "10px" }} /> {rx.date}
              </span>
              <span style={{ fontSize: "11px", color: "#64748B" }}>{rx.medications.length} medication{rx.medications.length > 1 ? "s" : ""}</span>
            </button>
          ))}
        </div>

        {/* Right: Prescription sheet */}
        <div style={{ maxWidth: "700px" }}>
          {/* Action Bar */}
          <div style={{ background: "#fff", border: "1px solid #E2E8F0", borderRadius: "14px", padding: "12px 18px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", flexWrap: "wrap", marginBottom: "16px" }}>
            <div>
              <span style={{ fontSize: "14px", fontWeight: 700, color: "#1E293B" }}>Official Prescription Sheet</span>
              <span style={{ fontSize: "12px", color: "#94A3B8", marginLeft: "8px" }}>• {activeRx.id} · {activeRx.date}</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <button onClick={() => window.print()} style={{ display: "flex", alignItems: "center", gap: "6px", padding: "7px 14px", background: "#2563EB", color: "#fff", border: "none", borderRadius: "8px", fontSize: "12px", fontWeight: 700, cursor: "pointer" }}>
                <Printer style={{ width: "13px", height: "13px" }} /> Print
              </button>
              <button onClick={handleDownload} disabled={downloading} style={{ display: "flex", alignItems: "center", gap: "6px", padding: "7px 14px", background: "#fff", color: "#1E293B", border: "1px solid #E2E8F0", borderRadius: "8px", fontSize: "12px", fontWeight: 600, cursor: "pointer" }}>
                {downloading
                  ? <span style={{ width: "12px", height: "12px", border: "2px solid #2563EB", borderTopColor: "transparent", borderRadius: "50%", display: "inline-block", animation: "spin 0.7s linear infinite" }} />
                  : <Download style={{ width: "13px", height: "13px", color: "#64748B" }} />
                }
                Download
              </button>
              <button onClick={() => { setSent(true); setTimeout(() => setSent(false), 2500); }} style={{ display: "flex", alignItems: "center", gap: "6px", padding: "7px 14px", background: "#fff", color: "#1E293B", border: "1px solid #E2E8F0", borderRadius: "8px", fontSize: "12px", fontWeight: 600, cursor: "pointer" }}>
                <Send style={{ width: "13px", height: "13px", color: "#64748B" }} />
                {sent ? "✓ Sent!" : "Send to Pharmacy"}
              </button>
              <button style={{ padding: "7px", background: "#fff", border: "1px solid #E2E8F0", borderRadius: "8px", cursor: "pointer" }}>
                <MoreVertical style={{ width: "14px", height: "14px", color: "#94A3B8" }} />
              </button>
            </div>
          </div>

          {/* Sheet */}
          <div style={{ background: "#fff", border: "1px solid #E2E8F0", borderRadius: "14px", padding: "36px 44px", boxShadow: "0 2px 12px rgba(0,0,0,0.06)", position: "relative", overflow: "hidden" }}>
            {/* Watermark */}
            <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", fontSize: "180px", fontWeight: 900, color: "#F1F5F9", fontFamily: "serif", userSelect: "none", pointerEvents: "none", zIndex: 0, lineHeight: 1 }}>Rx</div>

            {/* Clinic Header */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", paddingBottom: "20px", borderBottom: "2px solid #2563EB", position: "relative", zIndex: 1, gap: "20px" }}>
              <div>
                <h2 style={{ fontSize: "18px", fontWeight: 800, color: "#2563EB", margin: 0 }}>MediVault Health</h2>
                <p style={{ fontSize: "11px", color: "#64748B", margin: "3px 0 0" }}>452 Medical Parkway, Suite 200</p>
                <p style={{ fontSize: "11px", color: "#64748B", margin: "1px 0" }}>New Delhi, DL 110001</p>
                <p style={{ fontSize: "11px", fontWeight: 600, color: "#1E293B", margin: "3px 0 0" }}>+91 98765-43210</p>
              </div>
              <div style={{ textAlign: "right" }}>
                <p style={{ fontSize: "14px", fontWeight: 700, color: "#1E293B", margin: 0 }}>{activeDoctor.fullTitle}</p>
                <p style={{ fontSize: "11px", fontWeight: 700, color: "#2563EB", textTransform: "uppercase", letterSpacing: "0.08em", margin: "2px 0" }}>CHIEF SURGEON | CARDIOLOGY</p>
                <p style={{ fontSize: "10px", fontFamily: "monospace", color: "#94A3B8", margin: 0 }}>License: {activeDoctor.licenseNo}</p>
                <span style={{ display: "inline-flex", alignItems: "center", gap: "4px", marginTop: "6px", padding: "3px 8px", background: "#2563EB", color: "#fff", borderRadius: "9999px", fontSize: "10px", fontWeight: 700 }}>
                  <ShieldCheck style={{ width: "11px", height: "11px" }} /> DIGITALLY VERIFIED
                </span>
              </div>
            </div>

            {/* Patient Info */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", padding: "16px", background: "#EFF6FF", borderRadius: "12px", border: "1px solid #BFDBFE", margin: "20px 0", position: "relative", zIndex: 1 }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                <div>
                  <span style={{ fontSize: "9px", fontWeight: 700, color: "#94A3B8", textTransform: "uppercase", letterSpacing: "0.08em", display: "block" }}>PATIENT NAME</span>
                  <p style={{ fontSize: "15px", fontWeight: 800, color: "#1E293B", margin: "2px 0 0" }}>{patient.patientName}</p>
                </div>
                <div style={{ display: "flex", gap: "20px" }}>
                  <div>
                    <span style={{ fontSize: "9px", fontWeight: 700, color: "#94A3B8", textTransform: "uppercase", letterSpacing: "0.08em", display: "block" }}>AGE / GENDER</span>
                    <p style={{ fontSize: "12px", fontWeight: 600, color: "#1E293B", margin: "2px 0 0" }}>{patient.age}Y / {patient.gender}</p>
                  </div>
                  <div>
                    <span style={{ fontSize: "9px", fontWeight: 700, color: "#94A3B8", textTransform: "uppercase", letterSpacing: "0.08em", display: "block" }}>PATIENT ID</span>
                    <p style={{ fontSize: "12px", fontWeight: 600, color: "#1E293B", margin: "2px 0 0" }}>{patient.patientId}</p>
                  </div>
                </div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px", textAlign: "right" }}>
                <div>
                  <span style={{ fontSize: "9px", fontWeight: 700, color: "#94A3B8", textTransform: "uppercase", letterSpacing: "0.08em", display: "block" }}>PRESCRIPTION DATE</span>
                  <p style={{ fontSize: "13px", fontWeight: 700, color: "#1E293B", margin: "2px 0 0" }}>{activeRx.date}</p>
                </div>
                <div>
                  <span style={{ fontSize: "9px", fontWeight: 700, color: "#94A3B8", textTransform: "uppercase", letterSpacing: "0.08em", display: "block" }}>DIAGNOSIS / SYMPTOMS</span>
                  <p style={{ fontSize: "12px", fontWeight: 600, color: "#1D4ED8", margin: "2px 0 0" }}>{patient.diagnosis}</p>
                </div>
              </div>
            </div>

            {/* Rx Symbol */}
            <div style={{ fontSize: "26px", fontWeight: 900, color: "#2563EB", fontFamily: "serif", marginBottom: "14px", position: "relative", zIndex: 1 }}>Rₓ</div>

            {/* Medication Table */}
            <div style={{ border: "1px solid #E2E8F0", borderRadius: "12px", overflow: "hidden", position: "relative", zIndex: 1 }}>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                  <tr style={{ background: "#F8FAFC" }}>
                    {["MEDICINE NAME & STRENGTH", "DOSAGE", "FREQUENCY", "DURATION"].map(h => (
                      <th key={h} style={{ padding: "10px 14px", fontSize: "10px", fontWeight: 700, color: "#94A3B8", textTransform: "uppercase", letterSpacing: "0.06em", textAlign: "left", borderBottom: "1px solid #E2E8F0" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {activeRx.medications.map((m, i) => (
                    <tr key={i} style={{ borderTop: i === 0 ? "none" : "1px solid #F1F5F9" }}>
                      <td style={{ padding: "12px 14px" }}>
                        <p style={{ fontSize: "13px", fontWeight: 700, color: "#1E293B", margin: 0 }}>{m.medication}</p>
                        <p style={{ fontSize: "11px", color: "#94A3B8", fontStyle: "italic", margin: "2px 0 0" }}>{m.instructions}</p>
                      </td>
                      <td style={{ padding: "12px 14px", fontSize: "12px", color: "#475569" }}>{m.dosage}</td>
                      <td style={{ padding: "12px 14px" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                          <span style={{ fontSize: "12px", fontFamily: "monospace", fontWeight: 700, color: "#1E293B" }}>{m.frequency}</span>
                          <span style={{ padding: "2px 7px", borderRadius: "9999px", fontSize: "10px", fontWeight: 700, letterSpacing: "0.06em", background: m.badgeColor.includes("emerald") ? "#D1FAE5" : m.badgeColor.includes("amber") ? "#FEF3C7" : "#DBEAFE", color: m.badgeColor.includes("emerald") ? "#065F46" : m.badgeColor.includes("amber") ? "#92400E" : "#1E40AF" }}>
                            {m.timeBadge}
                          </span>
                        </div>
                      </td>
                      <td style={{ padding: "12px 14px", fontSize: "12px", fontWeight: 600, color: "#475569" }}>{m.duration}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Main exported component ─────────────────────────────────────────────────
export default function PrescriptionsView() {
  const [selected, setSelected] = useState<PatientPrescriptionHistory | null>(null);

  if (selected) {
    return <PatientPrescriptionHistoryView patient={selected} onBack={() => setSelected(null)} />;
  }
  return <PatientList onSelect={setSelected} />;
}
