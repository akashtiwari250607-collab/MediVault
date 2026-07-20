"use client";

import {
  User,
  Heart,
  Activity,
  Droplet,
  Thermometer,
  Calendar,
  Pill,
  FileText,
  Phone,
  Mail,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  Plus,
} from "lucide-react";
import { Patient, mockPrescriptions, mockMedicalReports } from "@/data/mockData";
import { ViewTab } from "../layout/Sidebar";

interface PatientProfileViewProps {
  patient: Patient;
  onBack: () => void;
  onNavigate: (view: ViewTab) => void;
}

export default function PatientProfileView({
  patient,
  onBack,
  onNavigate,
}: PatientProfileViewProps) {
  const patientPrescriptions = mockPrescriptions.filter(
    (p) => p.patientId === patient.id || p.patientName === patient.name
  );
  const patientReports = mockMedicalReports.filter(
    (r) => r.patientId === patient.id || r.patientName === patient.name
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Top Action & Navigation */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-semibold text-text-muted hover:text-blue-600 transition-colors bg-white px-3.5 py-2 rounded-xl border border-border-subtle shadow-sm cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Directory
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onNavigate("prescriptions")}
            className="px-3.5 py-2 bg-white border border-border-subtle hover:bg-gray-50 text-text-main text-xs font-semibold rounded-xl flex items-center gap-1.5 cursor-pointer"
          >
            <Pill className="w-4 h-4 text-purple-600" />
            Add Prescription
          </button>
          <button
            onClick={() => onNavigate("appointments")}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-xl shadow-sm flex items-center gap-1.5 cursor-pointer"
          >
            <Calendar className="w-4 h-4" />
            Book Consultation
          </button>
        </div>
      </div>

      {/* Patient Header Card */}
      <div className="card-bento bg-gradient-to-r from-white via-blue-50/20 to-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          <img
            src={patient.avatar}
            alt={patient.name}
            className="w-20 h-20 rounded-2xl object-cover ring-4 ring-blue-500/20 shadow-md shrink-0"
          />
          <div className="space-y-1">
            <div className="flex items-center gap-3">
              <h2 className="text-2xl font-bold text-text-main">{patient.name}</h2>
              <span
                className={`text-xs px-3 py-1 rounded-full font-bold ${
                  patient.status === "Active"
                    ? "bg-emerald-100 text-emerald-800"
                    : patient.status === "Critical"
                    ? "bg-red-100 text-red-800"
                    : "bg-blue-100 text-blue-800"
                }`}
              >
                {patient.status}
              </span>
            </div>

            <p className="text-xs text-text-muted font-medium">
              ID: {patient.id} • {patient.age} years old ({patient.gender}) • Blood Group:{" "}
              <span className="font-bold text-text-main">{patient.bloodType}</span>
            </p>

            <div className="flex flex-wrap gap-4 text-xs text-text-muted pt-1">
              <span className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-blue-600" />
                {patient.phone}
              </span>
              <span className="flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-blue-600" />
                {patient.email}
              </span>
            </div>
          </div>
        </div>

        <div className="p-4 bg-white rounded-xl border border-border-subtle shadow-sm space-y-1.5 min-w-[220px]">
          <p className="text-xs text-text-muted font-semibold">Primary Diagnosis</p>
          <p className="text-sm font-bold text-blue-700">{patient.condition}</p>
          <p className="text-[11px] text-text-muted">
            Attending: <span className="font-medium text-text-main">{patient.doctor}</span>
          </p>
        </div>
      </div>

      {/* Patient Vitals Bento Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="card-bento p-4 flex items-center gap-3">
          <div className="p-3 bg-red-50 text-red-600 rounded-xl">
            <Heart className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-text-muted font-medium">Heart Rate</p>
            <p className="text-lg font-bold text-text-main">72 bpm</p>
            <p className="text-[11px] text-emerald-600 font-semibold">Normal</p>
          </div>
        </div>

        <div className="card-bento p-4 flex items-center gap-3">
          <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
            <Activity className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-text-muted font-medium">Blood Pressure</p>
            <p className="text-lg font-bold text-text-main">120/80</p>
            <p className="text-[11px] text-emerald-600 font-semibold">Optimal</p>
          </div>
        </div>

        <div className="card-bento p-4 flex items-center gap-3">
          <div className="p-3 bg-amber-50 text-amber-600 rounded-xl">
            <Thermometer className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-text-muted font-medium">Temperature</p>
            <p className="text-lg font-bold text-text-main">98.6 °F</p>
            <p className="text-[11px] text-emerald-600 font-semibold">Afebrile</p>
          </div>
        </div>

        <div className="card-bento p-4 flex items-center gap-3">
          <div className="p-3 bg-purple-50 text-purple-600 rounded-xl">
            <Droplet className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-text-muted font-medium">SpO2 Level</p>
            <p className="text-lg font-bold text-text-main">99 %</p>
            <p className="text-[11px] text-emerald-600 font-semibold">Healthy</p>
          </div>
        </div>
      </div>

      {/* Main Grid: Active Prescriptions & Diagnostic Reports */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Active Prescriptions */}
        <div className="card-bento space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-bold text-base text-text-main flex items-center gap-2">
              <Pill className="w-5 h-5 text-purple-600" />
              Active Prescriptions
            </h3>
            <button
              onClick={() => onNavigate("prescriptions")}
              className="text-xs text-blue-600 font-semibold hover:underline"
            >
              View All
            </button>
          </div>

          <div className="space-y-3">
            {patientPrescriptions.length > 0 ? (
              patientPrescriptions.map((rx) => (
                <div
                  key={rx.id}
                  className="p-3.5 bg-gray-50 border border-border-subtle rounded-xl flex items-center justify-between gap-3"
                >
                  <div>
                    <p className="text-sm font-bold text-text-main">{rx.medication}</p>
                    <p className="text-xs text-text-muted">
                      {rx.dosage} • {rx.frequency}
                    </p>
                    <p className="text-[11px] text-text-muted mt-1">
                      Refills remaining: <span className="font-bold text-text-main">{rx.refillsRemaining}</span>
                    </p>
                  </div>
                  <span
                    className={`text-xs px-2.5 py-1 rounded-full font-bold shrink-0 ${
                      rx.status === "Active"
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-amber-100 text-amber-800"
                    }`}
                  >
                    {rx.status}
                  </span>
                </div>
              ))
            ) : (
              <div className="p-4 bg-gray-50 rounded-xl text-center text-xs text-text-muted">
                Metformin 500mg daily prescribed.
              </div>
            )}
          </div>
        </div>

        {/* Diagnostic Reports */}
        <div className="card-bento space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-bold text-base text-text-main flex items-center gap-2">
              <FileText className="w-5 h-5 text-blue-600" />
              Diagnostic Lab Reports
            </h3>
            <button
              onClick={() => onNavigate("reports")}
              className="text-xs text-blue-600 font-semibold hover:underline"
            >
              View All
            </button>
          </div>

          <div className="space-y-3">
            {patientReports.length > 0 ? (
              patientReports.map((report) => (
                <div
                  key={report.id}
                  className="p-3.5 bg-gray-50 border border-border-subtle rounded-xl flex items-center justify-between gap-3"
                >
                  <div>
                    <p className="text-sm font-bold text-text-main">{report.title}</p>
                    <p className="text-xs text-text-muted">
                      {report.category} • {report.date}
                    </p>
                    <p className="text-[11px] text-text-muted mt-1">{report.fileSize}</p>
                  </div>
                  <span
                    className={`text-xs px-2.5 py-1 rounded-full font-bold shrink-0 ${
                      report.urgency === "Urgent"
                        ? "bg-red-100 text-red-800 animate-pulse"
                        : "bg-blue-100 text-blue-800"
                    }`}
                  >
                    {report.urgency}
                  </span>
                </div>
              ))
            ) : (
              <div className="p-4 bg-gray-50 rounded-xl text-center text-xs text-text-muted">
                Troponin Diagnostic Panel (Oct 24, 2023) - Normal results.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
