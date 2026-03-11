// Sidebar navigation items with page IDs for routing
export const sidebarItems = [
  { id: "dashboard", label: "Dashboard" },
  { id: "submit", label: "Submit Grievance" },
  { id: "complaints", label: "My Complaints" },
  { id: "track", label: "Track Status" },
  { id: "notifications", label: "Notifications" },
  { id: "profile", label: "Profile" },
  { id: "logout", label: "Logout", tone: "danger" },
];

export const adminSidebarItems = [
  { id: "dashboard", label: "Dashboard" },
  { id: "all-grievances", label: "All Grievances" },
  { id: "ai-assistant", label: "AI Assistant" },
  { id: "notifications", label: "Notifications" },
  { id: "profile", label: "Profile" },
  { id: "logout", label: "Logout", tone: "danger" },
];

export const stats = [
  {
    key: "total",
    title: "Total Complaints Submitted",
    value: 27,
    trend: "+6 this month",
    color: "teal",
  },
  {
    key: "inProgress",
    title: "Complaints In Progress",
    value: 8,
    trend: "2 need follow-up",
    color: "amber",
  },
  {
    key: "resolved",
    title: "Resolved Complaints",
    value: 19,
    trend: "70% resolution rate",
    color: "emerald",
  },
];

export const recentComplaints = [
  {
    id: "SGP-2149",
    title: "Library Wi-Fi unreachable on Level 2",
    category: "Infrastructure",
    status: "In Review",
    submittedAt: "2026-03-03",
  },
  {
    id: "SGP-2142",
    title: "Lab systems missing licensed compiler",
    category: "Academic Resources",
    status: "Pending",
    submittedAt: "2026-02-28",
  },
  {
    id: "SGP-2131",
    title: "Hostel water supply disrupted nightly",
    category: "Hostel",
    status: "Resolved",
    submittedAt: "2026-02-19",
  },
  {
    id: "SGP-2120",
    title: "Exam timetable overlap for elective",
    category: "Examinations",
    status: "In Review",
    submittedAt: "2026-02-12",
  },
  {
    id: "SGP-2108",
    title: "Scholarship disbursement delay inquiry",
    category: "Finance",
    status: "Resolved",
    submittedAt: "2026-02-05",
  },
];
