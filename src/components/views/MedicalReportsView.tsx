"use client";

import { UploadCloud, Download, Eye, ArrowUpDown, AlertTriangle } from "lucide-react";
import { urgentReports, routineReports, MedicalReportItem } from "@/data/mockData";

function ReportCard({ report, onDownload }: { report: MedicalReportItem; onDownload: (r: MedicalReportItem) => void }) {
  return (
    <div style={{ background: "#fff", border: "1px solid #E2E8F0", borderRadius: "14px", padding: "20px", boxShadow: "0 1px 3px rgba(0,0,0,0.06)", display: "flex", flexDirection: "column", gap: "12px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <span style={{ padding: "3px 10px", borderRadius: "9999px", fontSize: "11px", fontWeight: 700, background: report.tagColor.split(" ")[0].includes("red") ? "#FEE2E2" : report.tagColor.includes("emerald") ? "#D1FAE5" : "#DBEAFE", color: report.tagColor.includes("red") ? "#991B1B" : report.tagColor.includes("emerald") ? "#065F46" : "#1E40AF" }}>
          {report.tag}
        </span>
        <div style={{ display: "flex", gap: "4px" }}>
          <button onClick={() => onDownload(report)} style={{ padding: "6px", background: "#F8FAFC", border: "1px solid #E2E8F0", borderRadius: "6px", cursor: "pointer", color: "#64748B" }}>
            <Download style={{ width: "14px", height: "14px" }} />
          </button>
          <button style={{ padding: "6px", background: "#F8FAFC", border: "1px solid #E2E8F0", borderRadius: "6px", cursor: "pointer", color: "#64748B" }}>
            <Eye style={{ width: "14px", height: "14px" }} />
          </button>
        </div>
      </div>
      <div>
        <h4 style={{ fontSize: "14px", fontWeight: 700, color: "#1E293B", margin: 0 }}>{report.title}</h4>
        <p style={{ fontSize: "12px", color: "#64748B", margin: "3px 0 0 0" }}>{report.description}</p>
      </div>
      <div style={{ borderTop: "1px solid #F1F5F9", paddingTop: "12px", display: "flex", flexDirection: "column", gap: "4px" }}>
        {[["Patient", report.patientName], ["Doctor", report.doctorName], ["Upload Date", report.uploadDate]].map(([k, v]) => (
          <div key={k} style={{ display: "flex", justifyContent: "space-between", fontSize: "12px" }}>
            <span style={{ color: "#94A3B8" }}>{k}:</span>
            <span style={{ fontWeight: 600, color: "#1E293B" }}>{v}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function MedicalReportsView() {
  const handleDownload = (r: MedicalReportItem) => {
    const txt = `MediVault Report\n================\nID: ${r.id}\nTitle: ${r.title}\nCategory: ${r.tag}\nDescription: ${r.description}\nPatient: ${r.patientName}\nDoctor: ${r.doctorName}\nDate: ${r.uploadDate}`;
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([txt], { type: "text/plain" }));
    a.download = `${r.title.replace(/\s+/g, "_")}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div>
          <h1 style={{ fontSize: "24px", fontWeight: 800, color: "#1E293B", margin: 0 }}>Medical Reports</h1>
          <p style={{ fontSize: "13px", color: "#94A3B8", margin: "4px 0 0 0" }}>Manage and review diagnostic results across all departments.</p>
        </div>
        <div style={{ display: "flex", gap: "10px" }}>
          <button style={{ display: "flex", alignItems: "center", gap: "6px", padding: "8px 14px", background: "#fff", border: "1px solid #E2E8F0", borderRadius: "8px", fontSize: "13px", fontWeight: 600, color: "#64748B", cursor: "pointer" }}>
            <ArrowUpDown style={{ width: "14px", height: "14px" }} /> Sort by Date
          </button>
          <button style={{ display: "flex", alignItems: "center", gap: "6px", padding: "8px 14px", background: "#fff", border: "1px solid #E2E8F0", borderRadius: "8px", fontSize: "13px", fontWeight: 600, color: "#64748B", cursor: "pointer" }}>
            Get All Reports
          </button>
        </div>
      </div>

      {/* Upload Box */}
      <div style={{ background: "#fff", border: "2px dashed #BFDBFE", borderRadius: "14px", padding: "36px", textAlign: "center", cursor: "pointer", transition: "border-color 0.15s" }}
        onMouseEnter={e => (e.currentTarget as HTMLDivElement).style.borderColor = "#2563EB"}
        onMouseLeave={e => (e.currentTarget as HTMLDivElement).style.borderColor = "#BFDBFE"}
      >
        <div style={{ width: "52px", height: "52px", borderRadius: "14px", background: "#EFF6FF", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 12px" }}>
          <UploadCloud style={{ width: "28px", height: "28px", color: "#2563EB" }} />
        </div>
        <h3 style={{ fontSize: "15px", fontWeight: 700, color: "#1E293B", margin: "0 0 6px 0" }}>Upload New Medical Report</h3>
        <p style={{ fontSize: "13px", color: "#94A3B8", margin: 0 }}>Drag and drop files here or click to browse</p>
        <p style={{ fontSize: "12px", color: "#CBD5E1", margin: "4px 0 0 0" }}>PDF, JPG, DICOM supported</p>
      </div>

      {/* Urgent Section */}
      <div>
        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "14px" }}>
          <AlertTriangle style={{ width: "18px", height: "18px", color: "#EF4444" }} />
          <h2 style={{ fontSize: "16px", fontWeight: 700, color: "#1E293B", margin: 0 }}>Requires Urgent Review</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "16px" }}>
          {urgentReports.map(r => (
            <div key={r.id} style={{ borderLeft: "4px solid #EF4444", borderRadius: "14px", overflow: "hidden" }}>
              <ReportCard report={r} onDownload={handleDownload} />
            </div>
          ))}
        </div>
      </div>

      {/* Routine Section */}
      <div>
        <h2 style={{ fontSize: "16px", fontWeight: 700, color: "#1E293B", margin: "0 0 14px 0" }}>Routine Diagnostics</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "16px" }}>
          {routineReports.map(r => (
            <div key={r.id} style={{ borderLeft: "4px solid #10B981", borderRadius: "14px", overflow: "hidden" }}>
              <ReportCard report={r} onDownload={handleDownload} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
