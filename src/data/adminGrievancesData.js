export const initialAdminGrievances = [
  {
    id: "SGP-2149",
    title: "Library Wi-Fi unreachable on Level 2",
    category: "Facilities",
    studentName: "Asha Rao",
    priority: "High",
    description:
      "The Wi-Fi on level 2 in the library disconnects frequently and is unavailable during peak study hours.",
    submittedAt: "2026-03-03",
    status: "In Progress",
    adminComment: "Hardware replacement in progress for two access points.",
    expectedResolutionDate: "2026-03-12",
  },
  {
    id: "SGP-2142",
    title: "Lab systems missing licensed compiler",
    category: "Academic",
    studentName: "Karan Mehta",
    priority: "Medium",
    description:
      "Compiler licenses have expired in Lab 5 and students cannot run practical assignments.",
    submittedAt: "2026-02-28",
    status: "Pending",
    adminComment: "Awaiting procurement approval.",
    expectedResolutionDate: "2026-03-18",
  },
  {
    id: "SGP-2131",
    title: "Hostel water supply disrupted nightly",
    category: "Hostel",
    studentName: "Riya Sen",
    priority: "High",
    description:
      "Water supply stops nightly in Block C between 11 PM and 3 AM.",
    submittedAt: "2026-02-19",
    status: "Resolved",
    adminComment: "Valve replaced and pressure tested. Supply restored.",
    expectedResolutionDate: "2026-02-21",
  },
  {
    id: "SGP-2120",
    title: "Exam timetable overlap for elective",
    category: "Examination",
    studentName: "Vikram Nair",
    priority: "High",
    description:
      "Elective exam date conflicts with core subject paper for multiple students.",
    submittedAt: "2026-02-12",
    status: "Under Review",
    adminComment: "Exam cell validating impact and alternate slot.",
    expectedResolutionDate: "2026-03-15",
  },
  {
    id: "SGP-2108",
    title: "Scholarship disbursement delay inquiry",
    category: "Administration",
    studentName: "Nisha Verma",
    priority: "Medium",
    description:
      "Scholarship amount has not been credited though approval was received.",
    submittedAt: "2026-02-05",
    status: "Resolved",
    adminComment: "Payment batch processed and confirmed.",
    expectedResolutionDate: "2026-02-07",
  },
  {
    id: "SGP-2210",
    title: "Frequent power cuts in Block A classrooms",
    category: "Facilities",
    studentName: "Rahul Das",
    priority: "High",
    description:
      "Class interruptions due to recurring electrical outages in Block A.",
    submittedAt: "2026-03-09",
    status: "Pending",
    adminComment: "Awaiting electrical audit.",
    expectedResolutionDate: "2026-03-16",
  },
  {
    id: "SGP-2211",
    title: "Mess food quality complaints for dinner",
    category: "Hostel",
    studentName: "Meera Pillai",
    priority: "Medium",
    description:
      "Multiple complaints on hygiene and consistency in evening meals.",
    submittedAt: "2026-03-08",
    status: "Under Review",
    adminComment: "Food committee inspection in progress.",
    expectedResolutionDate: "2026-03-14",
  },
  {
    id: "SGP-2212",
    title: "Portal downtime during assignment submission",
    category: "Other",
    studentName: "Dev Malhotra",
    priority: "High",
    description:
      "Student portal failed repeatedly before deadline, preventing uploads.",
    submittedAt: "2026-03-07",
    status: "Assigned",
    adminComment: "Assigned to platform reliability team.",
    expectedResolutionDate: "2026-03-13",
  },
  {
    id: "SGP-2213",
    title: "Delay in hall ticket generation",
    category: "Examination",
    studentName: "Ishan Kapoor",
    priority: "Low",
    description:
      "Admit card not generated despite fee clearance and form submission.",
    submittedAt: "2026-03-04",
    status: "In Progress",
    adminComment: "Exam cell reconciling payment records.",
    expectedResolutionDate: "2026-03-11",
  },
  {
    id: "SGP-2214",
    title: "Attendance mismatch in internal portal",
    category: "Academic",
    studentName: "Sana Qureshi",
    priority: "Medium",
    description:
      "Attendance reflects absence on days student attended lab sessions.",
    submittedAt: "2026-03-02",
    status: "Resolved",
    adminComment: "Faculty uploaded corrected attendance register.",
    expectedResolutionDate: "2026-03-06",
  },
];

export const adminStatusOptions = [
  "Under Review",
  "Assigned",
  "In Progress",
  "Resolved",
];

export const adminStatusFilterOptions = [
  "Pending",
  "Under Review",
  "Assigned",
  "In Progress",
  "Resolved",
];

export const adminCategoryOptions = [
  "Academic",
  "Hostel",
  "Facilities",
  "Administration",
  "Examination",
  "Other",
];

export const adminPriorityOptions = ["Low", "Medium", "High"];

export const adminStatusColors = {
  Pending: "bg-amber-50 text-amber-700 ring-amber-200",
  "Under Review": "bg-blue-50 text-blue-700 ring-blue-200",
  Assigned: "bg-indigo-50 text-indigo-700 ring-indigo-200",
  "In Progress": "bg-purple-50 text-purple-700 ring-purple-200",
  Resolved: "bg-emerald-50 text-emerald-700 ring-emerald-200",
};

export const adminPriorityColors = {
  Low: "bg-slate-100 text-slate-700 ring-slate-200",
  Medium: "bg-amber-50 text-amber-700 ring-amber-200",
  High: "bg-rose-50 text-rose-700 ring-rose-200",
};
