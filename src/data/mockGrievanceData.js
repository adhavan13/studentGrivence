// Tracking data for every grievance in the student dashboard.
export const grievanceTrackingById = {
  "SGP-2149": {
    description:
      "The Wi-Fi connectivity on the second floor of the library has been extremely poor for the past week. Students are unable to access online resources and submit assignments.",
    currentStatus: "In Progress",
    currentStageIndex: 3,
    priority: "high",
    assignedTo: "Dr. Rajesh Kumar",
    expectedResolution: "2026-03-12",
    progressPercentage: 60,
    timeline: [
      {
        name: "Submitted",
        description: "Grievance successfully submitted",
        timestamp: "Mar 03, 10:30 AM",
      },
      {
        name: "Under Review",
        description: "Initial review by grievance committee",
        timestamp: "Mar 03, 02:15 PM",
      },
      {
        name: "Assigned",
        description: "Assigned to facilities team",
        timestamp: "Mar 04, 09:00 AM",
      },
      {
        name: "In Progress",
        description: "Investigation and resolution underway",
        timestamp: "Mar 05, 11:45 AM",
      },
      {
        name: "Resolved",
        description: "Issue resolved and verified",
        timestamp: null,
      },
    ],
    comments: [
      {
        adminName: "Dr. Rajesh Kumar",
        timestamp: "2026-03-05T11:45:00Z",
        text: "Faulty access points were identified and replacement hardware is being installed.",
        action: "Status updated to In Progress",
      },
    ],
  },
  "SGP-2142": {
    description:
      "Lab systems are missing the required licensed compiler for current semester coursework, affecting practical lab sessions.",
    currentStatus: "Pending",
    currentStageIndex: 0,
    priority: "medium",
    assignedTo: "Pending Assignment",
    expectedResolution: "2026-03-18",
    progressPercentage: 12,
    timeline: [
      {
        name: "Submitted",
        description: "Grievance successfully submitted",
        timestamp: "Feb 28, 04:20 PM",
      },
      {
        name: "Under Review",
        description: "Initial review by grievance committee",
        timestamp: null,
      },
      {
        name: "Assigned",
        description: "Assigned to academic lab coordinator",
        timestamp: null,
      },
      {
        name: "In Progress",
        description: "License procurement in progress",
        timestamp: null,
      },
      {
        name: "Resolved",
        description: "Compiler installed and validated",
        timestamp: null,
      },
    ],
    comments: [
      {
        adminName: "System Admin",
        timestamp: "2026-02-28T16:30:00Z",
        text: "Your grievance has been recorded and queued for review.",
        action: "Waiting for review",
      },
    ],
  },
  "SGP-2131": {
    description:
      "Hostel water supply was disrupted nightly between 11 PM and 4 AM for several days in Block C.",
    currentStatus: "Resolved",
    currentStageIndex: 4,
    priority: "high",
    assignedTo: "Facilities Supervisor",
    expectedResolution: "2026-02-21",
    progressPercentage: 100,
    timeline: [
      {
        name: "Submitted",
        description: "Grievance successfully submitted",
        timestamp: "Feb 19, 08:10 AM",
      },
      {
        name: "Under Review",
        description: "Initial review by grievance committee",
        timestamp: "Feb 19, 11:00 AM",
      },
      {
        name: "Assigned",
        description: "Assigned to maintenance contractor",
        timestamp: "Feb 19, 04:45 PM",
      },
      {
        name: "In Progress",
        description: "Pipeline repair underway",
        timestamp: "Feb 20, 09:15 AM",
      },
      {
        name: "Resolved",
        description: "Supply stabilized and verified",
        timestamp: "Feb 21, 07:30 PM",
      },
    ],
    comments: [
      {
        adminName: "Priya Sharma",
        timestamp: "2026-02-21T19:40:00Z",
        text: "Pipeline valve replacement completed and regular supply resumed.",
        action: "Marked as Resolved",
      },
    ],
  },
  "SGP-2120": {
    description:
      "Elective exam timetable has overlap with a core paper, affecting registered students.",
    currentStatus: "In Review",
    currentStageIndex: 1,
    priority: "high",
    assignedTo: "Exam Cell",
    expectedResolution: "2026-03-15",
    progressPercentage: 30,
    timeline: [
      {
        name: "Submitted",
        description: "Grievance successfully submitted",
        timestamp: "Feb 12, 01:00 PM",
      },
      {
        name: "Under Review",
        description: "Review by examination committee",
        timestamp: "Feb 13, 10:10 AM",
      },
      {
        name: "Assigned",
        description: "Assigned to timetable coordinator",
        timestamp: null,
      },
      {
        name: "In Progress",
        description: "Revised schedule processing",
        timestamp: null,
      },
      {
        name: "Resolved",
        description: "Updated timetable published",
        timestamp: null,
      },
    ],
    comments: [
      {
        adminName: "Exam Office",
        timestamp: "2026-02-13T10:20:00Z",
        text: "Committee review started; impacted students list is being validated.",
        action: "Status moved to Under Review",
      },
    ],
  },
  "SGP-2108": {
    description:
      "Scholarship disbursement for eligible students appears delayed beyond the announced release window.",
    currentStatus: "Resolved",
    currentStageIndex: 4,
    priority: "medium",
    assignedTo: "Finance Office",
    expectedResolution: "2026-02-07",
    progressPercentage: 100,
    timeline: [
      {
        name: "Submitted",
        description: "Grievance successfully submitted",
        timestamp: "Feb 05, 09:35 AM",
      },
      {
        name: "Under Review",
        description: "Finance review initiated",
        timestamp: "Feb 05, 12:15 PM",
      },
      {
        name: "Assigned",
        description: "Assigned to scholarship desk",
        timestamp: "Feb 06, 09:05 AM",
      },
      {
        name: "In Progress",
        description: "Bank transfer batch processing",
        timestamp: "Feb 06, 04:40 PM",
      },
      {
        name: "Resolved",
        description: "Disbursement confirmed",
        timestamp: "Feb 07, 06:00 PM",
      },
    ],
    comments: [
      {
        adminName: "Finance Office",
        timestamp: "2026-02-07T18:10:00Z",
        text: "Disbursement batch completed. Please verify your registered bank account.",
        action: "Marked as Resolved",
      },
    ],
  },
};

// Status badge color mapping
export const statusColors = {
  Pending: {
    bg: "bg-amber-50",
    text: "text-amber-700",
    ring: "ring-amber-200",
  },
  "In Review": {
    bg: "bg-blue-50",
    text: "text-blue-700",
    ring: "ring-blue-200",
  },
  "Under Review": {
    bg: "bg-blue-50",
    text: "text-blue-700",
    ring: "ring-blue-200",
  },
  Assigned: {
    bg: "bg-purple-50",
    text: "text-purple-700",
    ring: "ring-purple-200",
  },
  "In Progress": {
    bg: "bg-indigo-50",
    text: "text-indigo-700",
    ring: "ring-indigo-200",
  },
  Resolved: {
    bg: "bg-emerald-50",
    text: "text-emerald-700",
    ring: "ring-emerald-200",
  },
};

// Priority badge colors
export const priorityColors = {
  low: { bg: "bg-slate-50", text: "text-slate-700", ring: "ring-slate-200" },
  medium: { bg: "bg-amber-50", text: "text-amber-700", ring: "ring-amber-200" },
  high: { bg: "bg-rose-50", text: "text-rose-700", ring: "ring-rose-200" },
};
