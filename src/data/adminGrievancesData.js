export const initialAdminGrievances = [
  {
    id: "SGP-2149",
    title: "Library Wi-Fi unreachable on Level 2",
    category: "Facilities",
    studentName: "Asha Rao",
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
    description:
      "Scholarship amount has not been credited though approval was received.",
    submittedAt: "2026-02-05",
    status: "Resolved",
    adminComment: "Payment batch processed and confirmed.",
    expectedResolutionDate: "2026-02-07",
  },
];

export const adminStatusOptions = [
  "Under Review",
  "Assigned",
  "In Progress",
  "Resolved",
];

export const adminStatusColors = {
  Pending: "bg-amber-50 text-amber-700 ring-amber-200",
  "Under Review": "bg-blue-50 text-blue-700 ring-blue-200",
  Assigned: "bg-indigo-50 text-indigo-700 ring-indigo-200",
  "In Progress": "bg-purple-50 text-purple-700 ring-purple-200",
  Resolved: "bg-emerald-50 text-emerald-700 ring-emerald-200",
};
