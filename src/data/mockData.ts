export interface Patient {
  id: string;
  name: string;
  initials: string;
  age: number;
  gender: "Male" | "Female" | "Other";
  condition: string;
  lastVisit: string;
  nextAppointment: string;
  doctor: string;
  status: "Active" | "In Treatment" | "Critical" | "Discharged";
  bloodType: string;
  phone: string;
  email: string;
  avatar: string;
}

export interface ScheduleItem {
  id: string;
  time: string;
  patientName: string;
  patientInitials: string;
  avatarBg: string;
  condition: string;
  status: "Completed" | "In Progress" | "Upcoming" | "Delayed";
}

export interface Appointment {
  id: string;
  time: string;
  patientName: string;
  patientId: string;
  type: string;
  doctor: string;
  status: "Scheduled" | "Completed" | "In Progress";
  avatar: string;
}

export interface ActivityItem {
  id: string;
  time: string;
  title: string;
  description: string;
  attachment?: string;
  actionText?: string;
  type: "report" | "prescription" | "patient" | "missed";
}

export interface Prescription {
  id: string;
  medication: string;
  dosage: string;
  frequency: string;
  patientName: string;
  patientId: string;
  startDate: string;
  endDate: string;
  status: "Active" | "Pending Refill" | "Completed";
  refillsRemaining: number;
}

export interface MedicalReport {
  id: string;
  title: string;
  patientName: string;
  patientId: string;
  category: string;
  date: string;
  urgency: "Urgent" | "Normal" | "Routine";
  status: "Signed" | "Pending Review";
  fileSize: string;
}

export interface MedicalReportItem {
  id: string;
  title: string;
  tag: string;
  tagColor: string;
  description: string;
  patientName: string;
  doctorName: string;
  uploadDate: string;
  isUrgent?: boolean;
}

export interface PatientPrescriptionHistory {
  patientId: string;
  patientName: string;
  age: number;
  gender: "Male" | "Female" | "Other";
  bloodType: string;
  diagnosis: string;
  avatar: string;
  prescriptions: {
    id: string;
    date: string;
    medications: {
      medication: string;
      instructions: string;
      dosage: string;
      frequency: string;
      timeBadge: "MORNING" | "AFTERNOON" | "NIGHT";
      badgeColor: string;
      duration: string;
    }[];
  }[];
}

export const activeDoctor = {
  name: "Dr. Sharma",
  fullTitle: "Dr. Rajesh Sharma, MD",
  title: "Chief Surgeon",
  department: "Cardiology",
  hospital: "MediVault Health Center",
  licenseNo: "MED-98234-NY",
  avatar: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=250",
  email: "sharma.surgeon@medivault.com",
};

export const kpiMetrics = [
  {
    id: "total-patients",
    title: "Total Patients",
    value: "1,240",
    change: "+12% this month",
    icon: "Users",
    iconBg: "bg-blue-50 text-blue-600",
  },
  {
    id: "todays-appointments",
    title: "Today's Appointments",
    value: "12",
    subtitle: "Next at 10:30 AM",
    icon: "Calendar",
    iconBg: "bg-emerald-50 text-emerald-600",
  },
  {
    id: "medical-records",
    title: "Medical Records",
    value: "850",
    subtitle: "All verified",
    icon: "FileText",
    iconBg: "bg-blue-50 text-blue-600",
  },
  {
    id: "follow-ups",
    title: "Follow-ups",
    value: "5",
    badge: "2 High Priority",
    icon: "Bell",
    iconBg: "bg-red-50 text-red-600",
  },
];

export const todaysScheduleData: ScheduleItem[] = [
  {
    id: "SCH-1",
    time: "09:00 AM",
    patientName: "Aditi Joshi",
    patientInitials: "AJ",
    avatarBg: "bg-blue-200 text-blue-800",
    condition: "Post-Op Review",
    status: "Completed",
  },
  {
    id: "SCH-2",
    time: "10:30 AM",
    patientName: "Mohit Khanna",
    patientInitials: "MK",
    avatarBg: "bg-amber-200 text-amber-900",
    condition: "Cardiac Checkup",
    status: "In Progress",
  },
  {
    id: "SCH-3",
    time: "11:15 AM",
    patientName: "Sana Patel",
    patientInitials: "SP",
    avatarBg: "bg-purple-200 text-purple-900",
    condition: "Diabetes Follow-up",
    status: "Upcoming",
  },
  {
    id: "SCH-4",
    time: "12:30 PM",
    patientName: "Rohan Das",
    patientInitials: "RD",
    avatarBg: "bg-red-200 text-red-900",
    condition: "Urgent consultation",
    status: "Delayed",
  },
];

export const todaysSchedule: Appointment[] = [
  {
    id: "APT-101",
    time: "09:00 AM",
    patientName: "Aditi Joshi",
    patientId: "#PAT-8821",
    type: "Post-Op Review",
    doctor: "Dr. Sharma",
    status: "Completed",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150",
  },
  {
    id: "APT-102",
    time: "10:30 AM",
    patientName: "Mohit Khanna",
    patientId: "#PAT-9034",
    type: "Cardiac Checkup",
    doctor: "Dr. Sharma",
    status: "In Progress",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150",
  },
  {
    id: "APT-103",
    time: "11:15 AM",
    patientName: "Sana Patel",
    patientId: "#PAT-5567",
    type: "Diabetes Follow-up",
    doctor: "Dr. Sharma",
    status: "Scheduled",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150",
  },
];

export const mockNotifications = [
  {
    id: "NOTIF-1",
    title: "Urgent Report Uploaded",
    time: "10 min ago",
    unread: true,
  },
  {
    id: "NOTIF-2",
    title: "Prescription Refill Request",
    time: "45 min ago",
    unread: false,
  },
];

export const mockPrescriptions: Prescription[] = [
  {
    id: "RX-901",
    medication: "Telmisartan 40mg",
    dosage: "1 Tablet",
    frequency: "1 - 0 - 0 (Morning)",
    patientName: "Arjun Adhikari",
    patientId: "#PAT-8821",
    startDate: "Jul 05, 2026",
    endDate: "Aug 05, 2026",
    status: "Active",
    refillsRemaining: 3,
  },
  {
    id: "RX-902",
    medication: "Atenolol 25mg",
    dosage: "1 Tablet",
    frequency: "0 - 0 - 1 (Night)",
    patientName: "Arjun Adhikari",
    patientId: "#PAT-8821",
    startDate: "Jul 05, 2026",
    endDate: "Jul 20, 2026",
    status: "Completed",
    refillsRemaining: 0,
  },
];

export const mockMedicalReports: MedicalReport[] = [
  {
    id: "REP-4421",
    title: "Cardiology Report #4421",
    patientName: "Rahul Varma",
    patientId: "#PAT-4421",
    category: "ECG SCAN",
    date: "Jul 18, 2026",
    urgency: "Urgent",
    status: "Signed",
    fileSize: "2.4 MB",
  },
  {
    id: "REP-4422",
    title: "Complete Blood Count (CBC)",
    patientName: "Sunita Kapoor",
    patientId: "#PAT-9034",
    category: "BLOOD TEST",
    date: "Jul 15, 2026",
    urgency: "Normal",
    status: "Signed",
    fileSize: "1.1 MB",
  },
];

export const recentActivityFeed: ActivityItem[] = [
  {
    id: "ACT-1",
    time: "10:45 AM",
    title: "Report Uploaded",
    description: "Lab results uploaded for Rajiv Kumar",
    attachment: "Blood_Work_Jul20.pdf",
    type: "report",
  },
  {
    id: "ACT-2",
    time: "09:30 AM",
    title: "Prescription Renewed",
    description: "Refilled Metformin for Meera Deshmukh",
    type: "prescription",
  },
  {
    id: "ACT-3",
    time: "Yesterday",
    title: "New Patient Registered",
    description: "Vikram Singh added to 'General Ward'",
    type: "patient",
  },
  {
    id: "ACT-4",
    time: "Yesterday",
    title: "Missed Appointment",
    description: "Simran Gill missed follow-up session",
    actionText: "Call Patient",
    type: "missed",
  },
];

export const mockPatients: Patient[] = [
  {
    id: "#PAT-8821",
    name: "Arjun Adhikari",
    initials: "AA",
    age: 34,
    gender: "Male",
    condition: "Post-Op Review",
    lastVisit: "Jul 12, 2026",
    nextAppointment: "Jul 26, 2026",
    doctor: "Dr. Sharma",
    status: "Active",
    bloodType: "O+",
    phone: "+91 98765-43210",
    email: "arjun.adhikari@example.com",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150",
  },
  {
    id: "#PAT-9034",
    name: "Sunita Kapoor",
    initials: "SK",
    age: 29,
    gender: "Female",
    condition: "Acute Tachycardia",
    lastVisit: "Jul 15, 2026",
    nextAppointment: "Jul 22, 2026",
    doctor: "Dr. Sharma",
    status: "In Treatment",
    bloodType: "B-",
    phone: "+91 88221-99384",
    email: "sunita.kapoor@example.com",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150",
  },
  {
    id: "#PAT-1120",
    name: "Rajesh Nair",
    initials: "RN",
    age: 52,
    gender: "Male",
    condition: "Hypertension Stage 2",
    lastVisit: "Jul 10, 2026",
    nextAppointment: "Jul 24, 2026",
    doctor: "Dr. Sharma",
    status: "Discharged",
    bloodType: "A+",
    phone: "+91 70023-11234",
    email: "rajesh.nair@example.com",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150",
  },
  {
    id: "#PAT-5567",
    name: "Meera Deshmukh",
    initials: "MD",
    age: 41,
    gender: "Female",
    condition: "Type 2 Diabetes",
    lastVisit: "Jul 17, 2026",
    nextAppointment: "Jul 31, 2026",
    doctor: "Dr. Sharma",
    status: "Active",
    bloodType: "O-",
    phone: "+91 99334-88212",
    email: "meera.deshmukh@example.com",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150",
  },
  {
    id: "#PAT-0092",
    name: "Vikram Joshi",
    initials: "VJ",
    age: 65,
    gender: "Male",
    condition: "Coronary Artery Disease",
    lastVisit: "Jul 19, 2026",
    nextAppointment: "Jul 28, 2026",
    doctor: "Dr. Sharma",
    status: "Critical",
    bloodType: "AB+",
    phone: "+91 88112-55667",
    email: "vikram.joshi@example.com",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150",
  },
];

// Per-patient prescription histories shown in PrescriptionsView
export const patientPrescriptionHistories: PatientPrescriptionHistory[] = [
  {
    patientId: "#PAT-8821",
    patientName: "Arjun Adhikari",
    age: 34,
    gender: "Male",
    bloodType: "O+",
    diagnosis: "Post-Op Hypertension, Mild Arrhythmia",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150",
    prescriptions: [
      {
        id: "RX-901",
        date: "July 5, 2026",
        medications: [
          { medication: "Telmisartan 40mg", instructions: "Take with water, preferably in the morning", dosage: "1 Tablet", frequency: "1 - 0 - 0", timeBadge: "MORNING", badgeColor: "bg-emerald-200 text-emerald-900", duration: "30 Days" },
          { medication: "Atenolol 25mg", instructions: "Check pulse rate before administration", dosage: "1 Tablet", frequency: "0 - 0 - 1", timeBadge: "NIGHT", badgeColor: "bg-amber-200 text-amber-900", duration: "15 Days" },
        ],
      },
      {
        id: "RX-856",
        date: "June 10, 2026",
        medications: [
          { medication: "Aspirin 75mg", instructions: "Take after meals", dosage: "1 Tablet", frequency: "0 - 1 - 0", timeBadge: "AFTERNOON", badgeColor: "bg-blue-200 text-blue-900", duration: "60 Days" },
        ],
      },
    ],
  },
  {
    patientId: "#PAT-9034",
    patientName: "Sunita Kapoor",
    age: 29,
    gender: "Female",
    bloodType: "B-",
    diagnosis: "Acute Tachycardia, Anxiety Disorder",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150",
    prescriptions: [
      {
        id: "RX-910",
        date: "July 15, 2026",
        medications: [
          { medication: "Metoprolol 25mg", instructions: "Take with or without food", dosage: "1 Tablet", frequency: "1 - 0 - 1", timeBadge: "MORNING", badgeColor: "bg-emerald-200 text-emerald-900", duration: "30 Days" },
          { medication: "Alprazolam 0.25mg", instructions: "Use only when needed, avoid driving", dosage: "1 Tablet", frequency: "0 - 0 - 1", timeBadge: "NIGHT", badgeColor: "bg-amber-200 text-amber-900", duration: "10 Days" },
        ],
      },
    ],
  },
  {
    patientId: "#PAT-1120",
    patientName: "Rajesh Nair",
    age: 52,
    gender: "Male",
    bloodType: "A+",
    diagnosis: "Hypertension Stage 2, Dyslipidaemia",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150",
    prescriptions: [
      {
        id: "RX-878",
        date: "July 10, 2026",
        medications: [
          { medication: "Amlodipine 5mg", instructions: "Take at the same time each day", dosage: "1 Tablet", frequency: "1 - 0 - 0", timeBadge: "MORNING", badgeColor: "bg-emerald-200 text-emerald-900", duration: "30 Days" },
          { medication: "Rosuvastatin 10mg", instructions: "Avoid grapefruit juice", dosage: "1 Tablet", frequency: "0 - 0 - 1", timeBadge: "NIGHT", badgeColor: "bg-amber-200 text-amber-900", duration: "30 Days" },
          { medication: "Multi-Vitamin Supplement", instructions: "Take after lunch with full glass of water", dosage: "1 Capsule", frequency: "0 - 1 - 0", timeBadge: "AFTERNOON", badgeColor: "bg-blue-200 text-blue-900", duration: "30 Days" },
        ],
      },
    ],
  },
  {
    patientId: "#PAT-5567",
    patientName: "Meera Deshmukh",
    age: 41,
    gender: "Female",
    bloodType: "O-",
    diagnosis: "Type 2 Diabetes, Peripheral Neuropathy",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150",
    prescriptions: [
      {
        id: "RX-921",
        date: "July 17, 2026",
        medications: [
          { medication: "Metformin 500mg", instructions: "Take with meals to reduce GI side effects", dosage: "1 Tablet", frequency: "1 - 1 - 1", timeBadge: "MORNING", badgeColor: "bg-emerald-200 text-emerald-900", duration: "90 Days" },
          { medication: "Glimepiride 1mg", instructions: "Take 30 minutes before breakfast", dosage: "1 Tablet", frequency: "1 - 0 - 0", timeBadge: "MORNING", badgeColor: "bg-emerald-200 text-emerald-900", duration: "30 Days" },
        ],
      },
      {
        id: "RX-865",
        date: "June 5, 2026",
        medications: [
          { medication: "Methylcobalamin 500mcg", instructions: "Take after meals", dosage: "1 Tablet", frequency: "0 - 1 - 0", timeBadge: "AFTERNOON", badgeColor: "bg-blue-200 text-blue-900", duration: "60 Days" },
        ],
      },
    ],
  },
  {
    patientId: "#PAT-0092",
    patientName: "Vikram Joshi",
    age: 65,
    gender: "Male",
    bloodType: "AB+",
    diagnosis: "Coronary Artery Disease, Post-CABG",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150",
    prescriptions: [
      {
        id: "RX-933",
        date: "July 19, 2026",
        medications: [
          { medication: "Clopidogrel 75mg", instructions: "Do not crush or chew", dosage: "1 Tablet", frequency: "1 - 0 - 0", timeBadge: "MORNING", badgeColor: "bg-emerald-200 text-emerald-900", duration: "180 Days" },
          { medication: "Isosorbide Mononitrate 30mg", instructions: "Take on empty stomach", dosage: "1 Tablet", frequency: "1 - 0 - 0", timeBadge: "MORNING", badgeColor: "bg-emerald-200 text-emerald-900", duration: "30 Days" },
          { medication: "Pantoprazole 40mg", instructions: "Take 30 min before breakfast", dosage: "1 Tablet", frequency: "1 - 0 - 0", timeBadge: "MORNING", badgeColor: "bg-emerald-200 text-emerald-900", duration: "30 Days" },
        ],
      },
    ],
  },
];

export const prescriptionSheetData = {
  header: {
    clinicName: "MediVault Health",
    address: "452 Medical Parkway, Suite 200",
    cityStateZip: "New Delhi, DL 110001",
    phone: "+91 98765-43210",
    doctorName: "Dr. Rajesh Sharma, MD",
    doctorRole: "CHIEF SURGEON | CARDIOLOGY",
    licenseNo: "MED-98234-DL",
    isVerified: true,
  },
  patient: {
    name: "Arjun Adhikari",
    ageGender: "34Y / Male",
    patientId: "#PAT-8821",
    date: "July 20, 2026",
    diagnosis: "Post-Op Hypertension, Mild Arrhythmia",
  },
  medications: [
    {
      medication: "Telmisartan 40mg",
      instructions: "Take with water, preferably in the morning",
      dosage: "1 Tablet",
      frequency: "1 - 0 - 0",
      timeBadge: "MORNING" as const,
      badgeColor: "bg-emerald-200 text-emerald-900",
      duration: "30 Days",
    },
    {
      medication: "Atenolol 25mg",
      instructions: "Check pulse rate before administration",
      dosage: "1 Tablet",
      frequency: "0 - 0 - 1",
      timeBadge: "NIGHT" as const,
      badgeColor: "bg-amber-200 text-amber-900",
      duration: "15 Days",
    },
    {
      medication: "Multi-Vitamin Supplement",
      instructions: "Take after lunch with full glass of water",
      dosage: "1 Capsule",
      frequency: "0 - 1 - 0",
      timeBadge: "AFTERNOON" as const,
      badgeColor: "bg-blue-200 text-blue-900",
      duration: "30 Days",
    },
  ],
};

export const urgentReports: MedicalReportItem[] = [
  {
    id: "REP-4421",
    title: "Cardiology Report #4421",
    tag: "ECG SCAN",
    tagColor: "bg-red-100 text-red-700",
    description: "Complex Arrhythmia Detected",
    patientName: "Vikram Joshi",
    doctorName: "Dr. Sharma",
    uploadDate: "Jul 18, 2026",
    isUrgent: true,
  },
];

export const routineReports: MedicalReportItem[] = [
  {
    id: "REP-4422",
    title: "Complete Blood Count (CBC)",
    tag: "BLOOD TEST",
    tagColor: "bg-emerald-100 text-emerald-800",
    description: "Comprehensive Metabolic Panel",
    patientName: "Sunita Kapoor",
    doctorName: "Dr. Sharma",
    uploadDate: "Jul 15, 2026",
  },
  {
    id: "REP-4423",
    title: "Cranial MRI Scan",
    tag: "MRI",
    tagColor: "bg-blue-100 text-blue-800",
    description: "Neurological Assessment (T1/T2)",
    patientName: "Arjun Adhikari",
    doctorName: "Dr. Sharma",
    uploadDate: "Jul 12, 2026",
  },
];
